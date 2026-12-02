#!/usr/bin/env python3
# SPDX-License-Identifier: MPL-2.0
# Validates active planning metadata, Markdown parity, dependencies and query/inventory inputs.
# Reads only the selected planning directory, writes nothing and contacts no service.
# This optional planning helper does not define or execute financial behavior.
"""Run from any directory; optional argument selects a disposable planning fixture."""
from pathlib import Path
import collections
import json
import re
import sys

BASE = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else Path(__file__).resolve().parent
errors = []

def check(condition, message):
    if not condition:
        errors.append(message)

def read(name):
    try:
        return (BASE / name).read_text(encoding='utf-8')
    except (OSError, UnicodeError) as error:
        errors.append(f'{name}: {error}')
        return ''

def data(name):
    try:
        return json.loads(read(name))
    except json.JSONDecodeError as error:
        errors.append(f'{name}: invalid JSON: {error}')
        return {}

manifest = data('tasks.json')
tasks = manifest.get('tasks', [])
milestones = manifest.get('milestones', [])
check(manifest.get('schema_version') == '1.0.0', 'Unsupported planning schema version')
check(len(milestones) == 14, 'Expected 14 milestone execution contracts')
mid = {m.get('id'): m for m in milestones}
check(len(mid) == len(milestones), 'Duplicate milestone IDs')
tid = {t.get('id'): t for t in tasks}
check(len(tid) == len(tasks), 'Duplicate task IDs')
check(bool(tasks), 'No tasks present')
required_meta = {'id', 'milestone', 'title', 'tier', 'priority', 'complexity', 'owner', 'dependencies', 'status'}
enums = {
    'tier': {'Foundation', 'MVP', 'Extended', 'Future'},
    'priority': {'P0', 'P1', 'P2', 'P3'},
    'complexity': {'XS', 'S', 'M', 'L', 'XL'},
    'owner': {'CODEX', 'MAINTAINER', 'EXTERNAL_SPECIALIST', 'EXTERNAL_SERVICE', 'HYBRID'},
    'status': {'planned', 'in_progress', 'awaiting_human', 'blocked_external', 'optional', 'deferred', 'done', 'excluded'},
}
for task in tasks:
    ident = task.get('id', '<missing>')
    check(set(task) == required_meta, f'{ident}: scheduling fields differ from contract')
    check(bool(re.fullmatch(r'FK22-M\d{2}-T\d{3}', ident)), f'{ident}: invalid task ID')
    check(task.get('milestone') in mid, f'{ident}: unknown milestone')
    check(ident.startswith(task.get('milestone', '?') + '-'), f'{ident}: wrong owning milestone')
    check(bool(task.get('title', '').strip()), f'{ident}: missing action title')
    for key, allowed in enums.items():
        check(task.get(key) in allowed, f'{ident}: invalid {key}')
    deps = task.get('dependencies', [])
    check(isinstance(deps, list), f'{ident}: dependencies must be a list')
    check(len(deps) == len(set(deps)), f'{ident}: duplicate dependencies')
    for dep in deps:
        check(dep in tid, f'{ident}: unknown dependency {dep}')
        if dep in tid and task.get('tier') in {'Foundation', 'MVP'}:
            check(tid[dep].get('tier') in {'Foundation', 'MVP'}, f'{ident}: release task depends on optional/deferred {dep}')

visited, visiting = set(), set()
def walk(ident):
    if ident in visited or ident not in tid:
        return
    if ident in visiting:
        errors.append(f'Dependency cycle at {ident}')
        return
    visiting.add(ident)
    for dep in tid[ident].get('dependencies', []):
        walk(dep)
    visiting.remove(ident)
    visited.add(ident)
for ident in tid:
    walk(ident)

master = read('MASTER-TASK-LIST.md')
rows = {}
for line in master.splitlines():
    if not re.match(r'^\| \[[ x]\] \[FK22-M\d{2}-T\d{3}\]', line):
        continue
    cols = [col.strip() for col in line.strip('|').split('|')]
    match = re.match(r'\[([ x])\] \[(FK22-M\d{2}-T\d{3})\]\(([^)]+)\)', cols[0])
    if match:
        checked, ident, target = match.groups()
        check(ident not in rows, f'Master duplicate row {ident}')
        rows[ident] = (cols, checked, target)
check(set(rows) == set(tid), 'Master task set differs from manifest')

fields = ['Description', 'Motivation', 'Current implementation evidence', 'Expected implementation',
          'Affected files/directories', 'Acceptance criteria', 'Verification', 'Expected deliverables']
metadata_fields = {'Tier': 'tier', 'Priority': 'priority', 'Complexity': 'complexity', 'Owner': 'owner', 'Status': 'status'}
seen_documents = set()
for ident, milestone in mid.items():
    document = milestone.get('document', '')
    check(bool(re.fullmatch(r'milestones/M\d{2}-[a-z-]+\.md', document)), f'{ident}: invalid document path')
    text = read(document)
    check(bool(re.fullmatch(r'FK22-M\d{2}', ident)), f'{ident}: invalid milestone ID')
    check(text.startswith('# ' + ident + ' — ' + milestone.get('title', '')), f'{ident}: title mismatch')
    sections = re.findall(r'^## (\d+)\. (.+)$', text, re.M)
    check([int(n) for n, _ in sections] == list(range(1, 19)), f'{ident}: required 18 milestone sections missing/out of order')
    for title in ['Current-state evidence', 'Milestone acceptance criteria', 'Maintainer approval requirements', 'Definition of Done']:
        check(any(title == heading for _, heading in sections), f'{ident}: missing {title}')
    blocks = list(re.finditer(r'^### (FK22-M\d{2}-T\d{3})\s*\n', text, re.M))
    check(bool(blocks), f'{ident}: no detailed tasks')
    for index, block in enumerate(blocks):
        task_id = block.group(1)
        check(task_id not in seen_documents, f'Duplicate Markdown task {task_id}')
        seen_documents.add(task_id)
        check(task_id in tid, f'Unregistered Markdown task {task_id}')
        if task_id not in tid:
            continue
        task = tid[task_id]
        end = blocks[index + 1].start() if index + 1 < len(blocks) else text.find('\n## 11.', block.end())
        chunk = text[block.end():end if end >= 0 else len(text)]
        check(task['milestone'] == ident, f'{task_id}: in wrong document')
        checkbox = re.search(r'^- \[([ x])\] \*\*(.+)\*\*$', chunk, re.M)
        check(bool(checkbox), f'{task_id}: missing tracking checkbox/title')
        if checkbox:
            check(checkbox.group(2) == task['title'], f'{task_id}: action title differs from manifest')
            check((checkbox.group(1) == 'x') == (task['status'] == 'done'), f'{task_id}: checkbox/status mismatch')
        for label, key in metadata_fields.items():
            value = re.search(r'^\*\*' + re.escape(label) + r':\*\* (.+)$', chunk, re.M)
            check(value is not None and value.group(1).strip() == task[key], f'{task_id}: {label} differs from manifest')
        value = re.search(r'^\*\*Dependencies:\*\* (.+)$', chunk, re.M)
        check(value is not None and value.group(1).strip() == (', '.join(task['dependencies']) or 'none'), f'{task_id}: dependencies differ from manifest')
        for label in fields:
            check(bool(re.search(r'^\*\*' + re.escape(label) + r':\*\* \S', chunk, re.M)), f'{task_id}: missing required {label}')
        if task_id in rows:
            cols, checked, target = rows[task_id]
            check(len(cols) == 8, f'{task_id}: invalid master columns')
            if len(cols) == 8:
                expected = [task['title'], task['tier'], task['priority'], task['complexity'], task['owner'], task['status'], ', '.join(task['dependencies']) or '—']
                check(cols[1:] == expected, f'{task_id}: master metadata differs from manifest')
            check(target == document + '#' + task_id.lower(), f'{task_id}: wrong master target')
            check((checked == 'x') == (task['status'] == 'done'), f'{task_id}: master checkbox mismatch')
check(seen_documents == set(tid), 'Detailed task set differs from manifest')

for path in BASE.rglob('*.md'):
    text = path.read_text(encoding='utf-8')
    for ref in re.findall(r'FK22-M\d{2}(?:-T\d{3})?', text):
        check(ref in tid or ref in mid, f'{path.name}: unknown full reference {ref}')

queries = data('benchmark-queries.json').get('queries', [])
check(len({q.get('id') for q in queries}) == len(queries), 'Duplicate benchmark query IDs')
primary = [q for q in queries if q.get('kind') == 'primary']
diagnostic = [q for q in queries if q.get('kind') == 'diagnostic']
check(len(primary) == 9 and len(diagnostic) == 2, 'Expected nine primary queries and two separate diagnostics')
expected_topics = {'financial_auditability', 'financial_saas_architecture', 'financial_integrity',
                   'financial_software_specifications', 'financial_conformance_testing', 'monetary_integrity',
                   'financial_approval_integrity', 'financial_ai_agents', 'financial_legacy_modernization'}
check({q.get('category') for q in primary} == expected_topics, 'Primary benchmark category coverage differs')
for query in queries:
    check(bool(query.get('text', '').strip()), 'Empty query')
    check(query.get('kind') in {'primary', 'diagnostic'}, 'Invalid benchmark query kind')
    check(('finkore' not in query.get('text', '').lower()) if query.get('kind') == 'primary' else ('finkore' in query.get('text', '').lower()), f'{query.get("id")}: primary/diagnostic brand rule violated')

inventory = data('website-inventory.json')
routes = inventory.get('routes', [])
check(len(routes) == inventory.get('route_count'), 'Route inventory count mismatch')
check(len({r.get('path') for r in routes}) == len(routes), 'Duplicate route inventory entries')
check(dict(collections.Counter(r.get('family') for r in routes)) == inventory.get('families'), 'Route family totals differ')
for route in routes:
    for key in ['path', 'family', 'source', 'generator', 'title', 'description', 'canonical', 'language']:
        check(bool(route.get(key)), f'{route.get("path")}: missing inventoried {key}')
    check(len(route.get('canonical', [])) == 1, f'{route.get("path")}: inventoried canonical count differs')

if errors:
    for error in errors:
        print('ERROR:', error, file=sys.stderr)
    sys.exit(1)
print(f'Planning checks passed: {len(milestones)} milestones, {len(tasks)} tasks, valid acyclic dependencies, all detailed fields and metadata synchronized; {len(primary)} primary/{len(diagnostic)} diagnostic queries; {len(routes)} inventoried routes.')
for field in ['tier', 'priority', 'complexity', 'owner', 'status']:
    counts = collections.Counter(t[field] for t in tasks)
    keys = sorted(enums.get(field, counts.keys()))
    print(field + ': ' + ', '.join(f'{key}={counts[key]}' for key in keys))
print('This checker only reads planning artifacts; it executes no milestone, financial operation or external benchmark.')

// SPDX-License-Identifier: MPL-2.0
/**
 * Renders optional, curated Learn source links beside unchanged contract text.
 * This developer tool reads publication inputs without changing them and detects
 * stale comparisons. It writes nothing and does not define or execute financial
 * behavior, assess quality or grant approval.
 */
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, realpathSync } from 'node:fs'
import { resolve, relative, isAbsolute } from 'node:path'
import { compactCodePublication, compactConformanceCurrent, validateConformanceReport } from './code-evidence-publication.js'

const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;')
const normal = value => value.trim().replace(/\s+/gu, ' ')
const sha = value => createHash('sha256').update(value).digest('hex')
const hash = value => sha(JSON.stringify(typeof value === 'object' ? Object.fromEntries(Object.entries(value).sort(([a], [b]) => a.localeCompare(b))) : value, null, 2) + '\n')
const roles = new Map([
  ['supports_rationale', 'Supports the rationale'], ['illustrates_risk', 'Illustrates a risk'],
  ['limits_claim', 'Clarifies a boundary'], ['counterpoint', 'Offers a counterpoint'], ['context_only', 'Provides context'],
])
const relationships = new Set(['already_addressed', 'possible_gap', 'possible_conflict', 'application_policy', 'deferred_scope', 'outside_scope'])
const projectBase = 'https://github.com/willgittens/FinKore/blob/main/'
const codeRelationships = new Map([
  ['same_approach', 'Same approach in the inspected path'],
  ['partial_match', 'Partial match with stated limits'],
  ['different_policy', 'Different policy'],
  ['related_control', 'Related control or open question'],
])
const text = value => typeof value === 'string' && value.trim().length > 0

function validateCodeSource(source) {
  const compact = source.publication_format === 'code-evidence-v2'
  const compactPath = /^experts\/code-evidence\/rules\/CE-RULE-\d{4}\.json$/
  const path = /^experts\/code-evidence\/analyses\/(CE-REPO-\d{4})\/(CE-EDITION-\d{4})\.md$/
  if (!/^CE-FINDING-\d{4}$/.test(source.id) || !(compact ? compactPath : path).test(source.publication_path) ||
      source.href !== `${projectBase}${source.publication_path}${compact ? '' : '#' + source.id.toLowerCase()}` ||
      !/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(source.repository) ||
      source.repository.split('/').some(part => part === '.' || part === '..') ||
      !text(source.project) || !text(source.version) || !/^[a-f0-9]{40}$/.test(source.commit_sha) ||
      source.owner !== source.repository.split('/')[0] || source.reading_extent !== 'selected_code_and_tests' ||
      source.execution_status !== 'not_executed' || !Array.isArray(source.functions) || !source.functions.length) {
    throw new Error('Invalid Code Evidence source or destination')
  }
  const urls = new Set()
  for (const fn of source.functions) {
    const prefix = `https://github.com/${source.repository}/blob/${source.commit_sha}/`
    const suffix = typeof fn.href === 'string' && fn.href.startsWith(prefix) ? fn.href.slice(prefix.length) : ''
    const match = suffix.match(/^([A-Za-z0-9_./-]+)#L([1-9]\d*)-L([1-9]\d*)$/)
    if (!text(fn.name) || !match || match[1].split('/').some(part => !part || part === '.' || part === '..') ||
        Number(match[2]) > Number(match[3]) || urls.has(fn.href)) throw new Error('Invalid or duplicate pinned Code Evidence function')
    urls.add(fn.href)
  }
}

export function requirementClauses(markdown, path) {
  const clauses = new Map()
  const core = path === 'docs/coreDoc/core-doc.md'
  const pattern = core ? /^### (CORE-\d{3}\.\d+) [—-] (.+)$/gm : /^\s*- \*\*([A-Z][A-Z0-9-]+-\d{3})\*\*\s*[—-]\s*(.+)$/gm
  const matches = [...markdown.matchAll(pattern)]
  for (const [index, match] of matches.entries()) {
    let fingerprint, statement
    if (core) {
      const block = markdown.slice(match.index + match[0].length, matches[index + 1]?.index).split(/^## /m)[0]
      statement = normal(block.match(/\*\*Rule\*\*\s*([\s\S]*?)(?=\n\*\*|$)/)?.[1] ?? '')
      if (!statement) throw new Error(`Missing CoreDoc rule: ${match[1]}`)
      fingerprint = hash({ title: match[2], context: normal(block) })
    } else {
      let continuation = markdown.slice(match.index + match[0].length).split('\n\n')[0]
      if (/^(?:- |#)/.test(continuation.trimStart())) continuation = ''
      statement = normal(match[2] + ' ' + continuation)
      if (!/\b(?:MUST|SHOULD|MAY)\b/.test(statement)) continue
      fingerprint = hash(statement)
    }
    if (clauses.has(match[1])) throw new Error(`Duplicate requirement definition: ${match[1]}`)
    clauses.set(match[1], { path, sha256: fingerprint, statement })
  }
  return clauses
}

function contained(root, path) {
  const relation = relative(realpathSync(root), realpathSync(resolve(root, path)))
  if (isAbsolute(relation) || relation === '..' || relation.startsWith('../')) throw new Error(`Evidence publication escapes repository: ${path}`)
  return resolve(root, path)
}

export function loadLearnEvidence(root, suppliedData) {
  const path = resolve(root, 'learn/related-evidence.json')
  const index = { sources: new Map(), byTarget: new Map(), conformanceResults: new Map(), conformanceByTarget: new Map() }
  if (suppliedData === undefined && !existsSync(path)) return index // Contract readers also work without research.
  const data = suppliedData === undefined
    ? JSON.parse(readFileSync(contained(root, 'learn/related-evidence.json'), 'utf8'))
    : suppliedData
  if (!data || !['1.0.0', '1.1.0', '1.2.0', '1.3.0', '1.4.0'].includes(data.schema_version) || !Array.isArray(data.sources) || !Array.isArray(data.bindings)) throw new Error('Unsupported Learn evidence format')
  for (const source of data.sources) {
    if (index.sources.has(source.id) || !['research', 'legacy', 'code', 'review'].includes(source.kind) ||
        !text(source.title) || !text(source.limits) || source.status !== 'pending_validation' ||
        !/^[a-f0-9]{64}$/.test(source.publication_sha256)) throw new Error('Invalid or duplicate Learn evidence source')
    if (source.kind === 'code') {
      if (!['1.1.0', '1.2.0', '1.3.0', '1.4.0'].includes(data.schema_version)) throw new Error('Code Evidence requires Learn evidence format 1.1.0 or later')
      if (source.publication_format === 'code-evidence-v2' && !['1.3.0', '1.4.0'].includes(data.schema_version)) throw new Error('Compact Code Evidence requires Learn evidence format 1.3.0')
      validateCodeSource(source)
    } else {
      if (!Array.isArray(source.authors) || !source.authors.length || source.authors.some(author => !text(author))) throw new Error('Invalid Learn evidence attribution')
      if (source.kind === 'review') {
        const filename = source.publication_path?.match(/^experts\/reviews\/reports\/(\d{3}-[a-z0-9-]+)\.md$/)?.[1]
        if (!['1.2.0', '1.3.0', '1.4.0'].includes(data.schema_version) || !/^ER-\d{4}-F\d{2}$/.test(source.id) || !/^ER-\d{4}$/.test(source.report_id) ||
            !source.id.startsWith(source.report_id + '-F') || !filename || source.href !== `review-${filename}.html#${source.id.toLowerCase()}` ||
            source.authors.length !== 1 || !/^[a-z]{2}$/.test(source.original_language) || !/^[a-z]{2}$/.test(source.interview_language) ||
            !['original', 'editorial_translation'].includes(source.translation_status) || !['authorized', 'not_recorded'].includes(source.publication_authorization) ||
            (source.translation_status === 'original' && source.original_language !== source.interview_language)) throw new Error('Invalid Review source or destination')
      } else {
        if (!/^(?:MAP|LGC)-\d{4}$/.test(source.id)) throw new Error('Invalid Learn evidence attribution')
        const allowed = source.kind === 'research' ? /^research\.html#rev-\d{4}$/ : /^legacy-\d{3}-[a-z0-9-]+\.html#[a-z0-9-]+$/
        const publication = source.kind === 'research' ? /^learn\/research\.md$/ : /^experts\/legacy\/interviews\/\d{3}-[a-z0-9-]+\.md$/
        if (!allowed.test(source.href) || !publication.test(source.publication_path) || !source.id.startsWith(source.kind === 'research' ? 'MAP-' : 'LGC-')) throw new Error('Unsupported Learn evidence destination')
      }
    }
    let current = false
    try {
      const bytes = readFileSync(contained(root, source.publication_path))
      current = sha(bytes) === source.publication_sha256
      if (source.kind === 'code' && source.publication_format === 'code-evidence-v2') {
        try {
          const compact = compactCodePublication(bytes, source)
          current = compact.fingerprint === source.publication_sha256
        } catch { current = false } // Malformed or inconsistent publication text is stale, never approved.
      } else if (source.kind === 'code') {
        const body = bytes.toString('utf8')
        current &&= body.includes(source.id) && body.includes(source.commit_sha) &&
          source.functions.every(fn => body.includes(fn.name) && body.includes(fn.href))
      }
      if (source.kind === 'legacy') {
        const text = bytes.toString('utf8')
        const speaker = text.match(/^\*\*Interviewee:\*\*\s*(.+)$/m)?.[1].trim()
        const approved = /^\*\*Status:\*\* (?:Approved by Interviewee on .+|Approved for publication — confirmed by the project maintainer on \d{2}\.\d{2}\.\d{4})\s*$/m.test(text)
        const reader = 'legacy-' + source.publication_path.split('/').at(-1).replace(/\.md$/, '.html')
        current &&= approved && source.authors.length === 1 && source.authors[0] === speaker && source.href.startsWith(reader + '#')
      }
      if (source.kind === 'review') {
        const body = bytes.toString('utf8')
        const specialist = body.match(/^\*\*Specialist:\*\*\s*([^·\n]+)/m)?.[1].trim()
        current &&= specialist === source.authors[0] && body.includes(`<a id="${source.id.toLowerCase()}"></a>`) &&
          body.startsWith(`# ${source.report_id} — `)
      }
    }
    catch (error) { if (error.code !== 'ENOENT') throw error }
    index.sources.set(source.id, { ...source, current })
  }
  if (data.conformance_results !== undefined && (data.schema_version !== '1.4.0' || !Array.isArray(data.conformance_results))) throw new Error('Unsupported Learn execution results')
  for (const report of data.conformance_results ?? []) {
    validateConformanceReport(report)
    if (index.conformanceResults.has(report.id)) throw new Error('Duplicate Learn execution result')
    let current = false
    try {
      const bytes = readFileSync(contained(root, report.publication_path))
      try { current = compactConformanceCurrent(bytes, report) } catch { current = false }
    } catch (error) { if (error.code !== 'ENOENT') throw error }
    const resolved = { ...report, current }
    index.conformanceResults.set(report.id, resolved)
    for (const target of report.targets) {
      if (!index.conformanceByTarget.has(target.target_id)) index.conformanceByTarget.set(target.target_id, [])
      index.conformanceByTarget.get(target.target_id).push(resolved)
    }
  }
  const seen = new Set()
  for (const binding of data.bindings) {
    const key = `${binding.source_id}/${binding.target_id}`
    if (seen.has(key) || !index.sources.has(binding.source_id) || !/^(?:CORE-\d{3}\.\d+|[A-Z][A-Z0-9-]+-\d{3})$/.test(binding.target_id) ||
        !roles.has(binding.evidence_role) || !relationships.has(binding.relationship) || !binding.explanation?.trim() ||
        !/^[a-f0-9]{64}$/.test(binding.clause_sha256) || !/^(?:docs\/coreDoc\/core-doc\.md|spec\/[A-Za-z0-9/-]+\.md)$/.test(binding.target_path)) throw new Error('Invalid or duplicate Learn evidence binding')
    seen.add(key)
    if (index.sources.get(binding.source_id).kind === 'code' &&
        (binding.target_path !== 'docs/coreDoc/core-doc.md' || !/^CORE-\d{3}\.\d+$/.test(binding.target_id) ||
         !codeRelationships.has(binding.implementation_relationship) ||
         (binding.implementation_relationship === 'same_approach' &&
          (binding.evidence_role !== 'supports_rationale' || binding.relationship !== 'already_addressed')))) {
      throw new Error('Invalid Code Evidence CoreDoc comparison')
    }
    if (index.sources.get(binding.source_id).kind === 'review' &&
        (binding.target_path !== 'docs/coreDoc/core-doc.md' || !/^CORE-\d{3}\.\d+$/.test(binding.target_id))) throw new Error('Review comparisons target CoreDoc rules only')
    if (!index.byTarget.has(binding.target_id)) index.byTarget.set(binding.target_id, [])
    index.byTarget.get(binding.target_id).push(binding)
  }
  return index
}

export function renderRelatedEvidence(id, clause, index) {
  const bindings = index?.byTarget.get(id) ?? []
  const reports = index?.conformanceByTarget?.get(id) ?? []
  const current = bindings.filter(binding => binding.target_path === clause.path && binding.clause_sha256 === clause.sha256 && index.sources.get(binding.source_id).current)
  const stale = bindings.length - current.length
  const code = current.filter(binding => index.sources.get(binding.source_id).kind === 'code')
  const findingIds = new Set(code.map(binding => binding.source_id))
  const relevantReports = reports.filter(report => findingIds.has(report.finding_id))
  const matchingResults = relevantReports.filter(report => report.current && resultMatchesSource(report, index.sources.get(report.finding_id)) && report.targets.some(target => target.target_id === id && target.target_path === clause.path && target.clause_sha256 === clause.sha256))
  const results = [...new Map(matchingResults.map(report => [report.finding_id, report])).values()]
  const staleResults = relevantReports.length - matchingResults.length
  const readings = current.filter(binding => index.sources.get(binding.source_id).kind !== 'code')
  const kinds = readings.reduce((counts, binding) => { const kind = index.sources.get(binding.source_id).kind; counts[kind] = (counts[kind] ?? 0) + 1; return counts }, {})
  const reviewCount = new Set(readings.filter(binding => index.sources.get(binding.source_id).kind === 'review').map(binding => index.sources.get(binding.source_id).report_id)).size
  const label = [kinds.research ? `${kinds.research} research ${kinds.research === 1 ? 'note' : 'notes'}` : '', kinds.legacy ? `${kinds.legacy} practitioner ${kinds.legacy === 1 ? 'account' : 'accounts'}` : '', reviewCount ? `${reviewCount} specialist ${reviewCount === 1 ? 'report' : 'reports'}` : ''].filter(Boolean).join(' · ')
  const editorial = readings.length ? `<details class="rule-readings">
    <summary><span><span class="rule-evidence-kicker">The thinking behind the rule</span>Evidence &amp; context<span class="rule-evidence-count">${label}</span></span><span class="rule-evidence-toggle" aria-hidden="true">+</span></summary>
    ${renderEvidenceMetrics([[readings.length, 'selected interpretations'], [Object.keys(kinds).length, 'perspectives']])}
    <p class="rule-evidence-intro">Research, experience and expert perspectives. Follow the reasoning back to its source.</p>
    <div class="rule-evidence-grid">${readings.map(binding => {
      const source = index.sources.get(binding.source_id)
      return `<article class="rule-evidence-card"><p class="rule-evidence-kind"><span class="rule-evidence-badge">${({ research: 'Research', legacy: 'Legacy', review: 'Specialist review' })[source.kind]}</span><span>${roles.get(binding.evidence_role)}</span></p><p class="rule-evidence-authors">${escape(source.authors.join('; '))}</p><p class="rule-evidence-title"><a href="${escape(source.href)}">${escape(source.title)} <span aria-hidden="true">↗</span></a></p><p>${escape(binding.explanation)}</p><details class="rule-evidence-limits"><summary>Scope and limitations</summary><p>${escape(source.limits)}</p></details></article>`
    }).join('')}</div>${stale ? '<p class="rule-evidence-stale">Some other related readings need review after a source or rule changed.</p>' : ''}
    <p class="rule-evidence-note">A citation is not certification or specialist sign-off. Passages from the same study or consultation are not independent confirmation.</p>
  </details>` : ''
  const staleReading = bindings.length && !current.length ? `<aside class="rule-evidence-stale"><p>Related reading for ${escape(id)} needs review after a source or rule changed.</p></aside>` : ''
  if (!current.length) return staleReading
  const sections = [renderRuleEvidenceOverview(current.length, results), editorial, code.length ? renderCodeEvidence(id, code, index, stale, results, staleResults) : ''].filter(Boolean)
  return `<aside class="rule-evidence" aria-label="Selected evidence for ${escape(id)}">
    ${sections.join('\n    ')}
  </aside>`
}

function renderRuleEvidenceOverview(count, reports) {
  const passed = reports.reduce((sum, report) => sum + report.conformance.passed, 0)
  const total = reports.reduce((sum, report) => sum + report.conformance.total, 0)
  return `<div class="rule-evidence-overview" data-evidence-count="${count}"${total ? ` data-assessment-passed="${passed}" data-assessment-total="${total}"` : ''}>
    <dl class="evidence-metrics"><div><dt>Selected evidence ${count === 1 ? 'item' : 'items'}</dt><dd>${count}</dd></div><div><dt>Conformance assessment</dt><dd>${total ? `${passed}/${total}` : '—'}</dd></div></dl>
    <p class="rule-evidence-aggregate-note">${total ? `${passed} of ${total} case applications matched across ${reports.length} selected finding ${reports.length === 1 ? 'assessment' : 'assessments'}. Cases count once per finding; all other outcomes remain in the total.` : 'No selected conformance assessment for this rule.'}</p>
  </div>`
}

function renderEvidenceMetrics(metrics) {
  return `<dl class="evidence-metrics" aria-label="Selected evidence for this rule">${metrics.map(([value, label]) => `<div><dt>${escape(label)}</dt><dd>${value}</dd></div>`).join('')}</dl>`
}

function resultMatchesSource(report, source) {
  return source && report.finding_id === source.id &&
    ['repository', 'version', 'commit_sha', 'publication_path'].every(key => report[key] === source[key]) &&
    Array.isArray(report.functions) && source.functions.every(fn => report.functions.some(other => other.name === fn.name && other.href === fn.href))
}

function renderCodeEvidence(id, bindings, index, stale, results, staleResults) {
  const byFinding = new Map(results.map(report => [report.finding_id, report]))
  const count = bindings.length
  const groups = [...codeRelationships].map(([kind, label]) => {
    const matches = bindings.filter(binding => binding.implementation_relationship === kind)
    if (!matches.length) return ''
    return `<section class="code-evidence-group" aria-label="${escape(label)}"><h4>${escape(label)}</h4>
      <div class="rule-evidence-grid">${matches.map(binding => {
        const source = index.sources.get(binding.source_id)
        const report = byFinding.get(source.id)
        const recorded = [...(index.conformanceResults?.values() ?? [])].filter(result => result.finding_id === source.id)
        const needsReview = !report && (recorded.some(result => !result.current || !resultMatchesSource(result, source)) ||
          recorded.some(result => result.targets.some(target => target.target_id === id)))
        const resultElsewhere = !report && !needsReview && recorded.some(result => result.current && resultMatchesSource(result, source))
        const status = needsReview ? 'Recorded conformance result needs review' : resultElsewhere ? 'No conformance result linked to this rule' : 'No selected conformance result'
        return `<article class="rule-evidence-card" data-finding="${escape(source.id)}"${report ? ` data-conformance="${escape(report.id)}"` : ''}>
          <p class="rule-evidence-kind"><span class="rule-evidence-badge">Code Evidence</span><span>${escape(source.id)}</span></p>
          <div class="code-evidence-identity"><span class="code-evidence-mark" aria-hidden="true">${escape(Array.from(source.project)[0])}</span><div><h5 class="rule-evidence-title">${escape(source.project)} <span>${escape(source.version)}</span></h5><p class="code-evidence-repository">${escape(source.repository)}</p></div></div>
          <p class="code-evidence-lead">${escape(source.title)}</p>
${report ? '' : `          <p class="code-evidence-status">${status}</p>\n`}
${report ? renderConformanceDetails(report) + '\n' : ''}          <details class="rule-evidence-limits"><summary>Functions, source &amp; scope</summary>
            <p>${escape(binding.explanation)}</p><ul class="code-evidence-functions">${source.functions.map(fn => `<li><a href="${escape(fn.href)}" target="_blank" rel="noopener noreferrer"><code>${escape(fn.name)}</code></a></li>`).join('')}</ul>
            <p>${escape(source.limits)}</p>
            <p>GitHub owner: ${escape(source.owner)} · Commit: <code>${escape(source.commit_sha)}</code></p>
            <p>Historical source reading · Pending specialist validation</p>
            <p><a href="${escape(source.href)}" target="_blank" rel="noopener noreferrer">${source.publication_format === 'code-evidence-v2' ? 'Read the evidence record' : 'Read the full analysis'}</a></p>
          </details><p class="code-evidence-trace">${source.functions.length} source ${source.functions.length === 1 ? 'location' : 'locations'} <span aria-hidden="true">·</span> Commit pinned <span aria-hidden="true">·</span> ${escape(source.commit_sha.slice(0, 7))}</p></article>`
      }).join('')}</div></section>`
  }).join('')
  const libraries = new Set(bindings.map(binding => index.sources.get(binding.source_id).repository.toLowerCase())).size
  return `<details class="rule-implementations">
    <summary><span><span class="rule-evidence-kicker">See the rule in real code</span>Who does it this way?<span class="rule-evidence-count">Compare approaches, inspect the trade-offs.</span></span><span class="rule-evidence-toggle" aria-hidden="true">+</span></summary>
    ${renderEvidenceMetrics([[libraries, libraries === 1 ? 'library' : 'libraries'], [count, count === 1 ? 'finding' : 'findings'], [results.length, 'selected assessments']])}
    <p class="rule-evidence-intro">Real implementations. Explicit comparisons. Results you can trace.</p>
    ${groups}${staleResults ? '<p class="rule-evidence-stale">Conformance results need review after a source or rule changed.</p>' : ''}${stale ? '<p class="rule-evidence-stale">Some other implementation comparisons need review after a source or rule changed.</p>' : ''}
    <p class="rule-evidence-note">Comparisons concern the inspected paths. A selected-case score belongs to a finding, not to an entire rule or library. Source readings remain pending validation; shared ancestry is not independent confirmation.</p>
  </details>`
}

function renderConformanceDetails(report) {
  const {passed, total} = report.conformance
  return `<div class="finding-assessment"><p class="finding-assessment-label">Conformance assessment</p>
    <p class="finding-assessment-score"><strong>${passed}/${total}</strong> <span>selected cases matched</span></p>
    <meter class="finding-assessment-meter" min="0" max="${total}" value="${passed}" aria-label="${passed} of ${total} selected cases matched">${passed} of ${total}</meter>
    <p class="finding-assessment-breakdown"><span>${passed} matched</span><span>${total - passed} other ${total - passed === 1 ? 'outcome' : 'outcomes'}</span></p>
    <p class="finding-assessment-caption">This finding's selected profile. Other outcomes may include differences, limits or conditional observations.</p>
    <details class="rule-evidence-limits finding-conformance"><summary>How this assessment was made</summary>
    ${report.conformance.description.map(p => `<p>${escape(p)}</p>`).join('')}
    <p class="finding-conformance-scope">Finding-level selection; see the observed outcomes and limits above. Unsupported, unmapped, resource-bound and conditional cases remain in the denominator, along with infrastructure errors. This is not a rule or library certificate. Pending specialist validation.</p>
  </details></div>`
}

export function codeEvidenceDestinations(index) {
  return new Set([
    ...[...index.sources.values()].filter(source => source.kind === 'code' && source.current).flatMap(source => source.functions.map(fn => fn.href)),
    ...[...(index.conformanceResults?.values() ?? [])].filter(report => report.current).flatMap(report => report.functions.map(fn => fn.href)),
  ])
}

export function decorateSpecification(html, markdown, source, index) {
  const clauses = requirementClauses(markdown, source)
  const seen = new Set()
  return html.replace(/<li><strong>([A-Z][A-Z0-9-]+-\d{3})<\/strong>([\s\S]*?)<\/li>/g, (original, id) => {
    const clause = clauses.get(id)
    if (!clause) return original
    if (seen.has(id)) throw new Error(`Repeated specification requirement: ${id}`)
    seen.add(id)
    return `<li class="spec-requirement" id="${id.toLowerCase()}">${original.slice(4, -5)}${renderRelatedEvidence(id, clause, index)}</li>`
  })
}

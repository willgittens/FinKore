// SPDX-License-Identifier: MPL-2.0
// Exercises the Actions eligibility gate against independent local Git trees.
import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { fileURLToPath, pathToFileURL } from 'node:url'

const checker = fileURLToPath(new URL('../check-public-learn-candidate.sh', import.meta.url))

function fixture(t, changesLearn = false) {
  const temporary = mkdtempSync(join(tmpdir(), 'finkore-pr-learn-'))
  t.after(() => rmSync(temporary, { recursive: true, force: true }))
  const source = join(temporary, 'source')
  mkdirSync(source)
  const git = (...args) => execFileSync('git', [
    '-c', 'user.name=Learn fixture', '-c', 'user.email=fixture@example.invalid',
    '-c', 'commit.gpgsign=false', '-c', 'core.hooksPath=/dev/null', ...args,
  ], { cwd: source, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim()
  git('init', '--template=', '--initial-branch=main')
  mkdirSync(join(source, 'learn'))
  writeFileSync(join(source, 'learn/index.html'), 'Common base')
  git('add', 'learn')
  git('commit', '-m', 'Common base')

  git('switch', '-c', 'topic')
  writeFileSync(join(source, 'README.md'), 'Verifier or documentation change')
  if (changesLearn) writeFileSync(join(source, 'learn/other.html'), 'Unpublished page')
  git('add', '.')
  git('commit', '-m', 'Candidate changes')
  const head = git('rev-parse', 'HEAD')
  git('switch', 'main')
  writeFileSync(join(source, 'learn/index.html'), 'New base Learn page')
  git('commit', '-am', 'Base Learn advances')
  const base = git('rev-parse', 'HEAD')
  git('switch', '-c', 'pr-merge')
  git('merge', '--no-ff', '--no-edit', 'topic')
  const merge = git('rev-parse', 'HEAD')
  const checkout = join(temporary, 'checkout')
  git('clone', '--no-tags', '--depth=2', '--branch=pr-merge', pathToFileURL(source).href, checkout)
  git('-C', checkout, 'switch', '--detach', merge)
  assert.equal(git('-C', checkout, 'rev-parse', '--is-shallow-repository'), 'true')

  function run(overrides = {}, cwd = checkout) {
    const execution = mkdtempSync(join(temporary, 'execution-'))
    const summary = join(execution, 'summary')
    const output = join(execution, 'output')
    const result = spawnSync('bash', [checker], {
      cwd,
      encoding: 'utf8',
      timeout: 5000,
      env: { ...process.env, GITHUB_SHA: merge, LEARN_BASE_SHA: base, LEARN_HEAD_SHA: head,
        GITHUB_STEP_SUMMARY: summary, GITHUB_OUTPUT: output, ...overrides },
    })
    if (result.error) throw result.error
    return {
      status: result.status,
      diagnostic: result.stdout + result.stderr,
      summary: readFileSync(summary, 'utf8'),
      output: existsSync(output) ? readFileSync(output, 'utf8') : '',
    }
  }
  return { temporary, checkout, git, head, base, merge, run }
}

test('pre-merge Learn eligibility uses the checked-out merge result and its exact base', t => {
  const { git, head, base, merge, run } = fixture(t)
  assert.notEqual(git('rev-parse', head + ':learn'), git('rev-parse', base + ':learn'))
  const tree = git('rev-parse', merge + ':learn')
  assert.equal(tree, git('rev-parse', base + ':learn'))
  const result = run()
  assert.equal(result.status, 0)
  assert.equal(result.output, 'eligible=true\n')
  assert.match(result.summary, /Eligibility: ELIGIBLE\./)
  assert.match(result.summary, new RegExp('PR head SHA: ' + head))
  assert.match(result.summary, new RegExp('Base SHA: ' + base))
  assert.match(result.summary, new RegExp('Candidate and checked-out merge SHA: ' + merge))
  assert.match(result.summary, new RegExp('Candidate Learn tree: ' + tree))
  assert.match(result.summary, new RegExp('Base Learn tree: ' + tree))
  assert.doesNotMatch(result.summary, /Public verification: PASSED/)
})

test('unpublished merged Learn changes are explicitly inapplicable before deployment', t => {
  const { git, base, merge, run } = fixture(t, true)
  assert.notEqual(git('rev-parse', base + ':learn'), git('rev-parse', merge + ':learn'))
  const result = run()
  assert.equal(result.status, 0)
  assert.equal(result.output, 'eligible=false\n')
  assert.match(result.summary, /NOT_APPLICABLE_BEFORE_DEPLOYMENT.*Public verification did not run/)
})

test('the eligibility gate fails closed on missing, inconsistent, or hostile checkout metadata', t => {
  const { temporary, checkout, head, base, run } = fixture(t)
  for (const [result, message] of [
    [run({ LEARN_BASE_SHA: '0'.repeat(40) }), /base or PR head commit is unavailable/],
    [run({ GITHUB_SHA: head }), /checked-out commit differs/],
    [run({ LEARN_BASE_SHA: head, LEARN_HEAD_SHA: base }), /merge parents differ/],
    [run({}, temporary), /Git checkout metadata is unavailable/],
    [run({ LEARN_BASE_SHA: 'PRIVATE_FIXTURE_SECRET\n::warning::forged' }), /full merge, base and PR head commit SHAs/],
  ]) {
    assert.equal(result.status, 1)
    assert.equal(result.output, '')
    assert.match(result.diagnostic, /^::error .*EXPECTED_TREE:/)
    assert.match(result.diagnostic, message)
    assert.match(result.summary, /Eligibility: ERROR/)
    assert.doesNotMatch(result.diagnostic + result.summary, /PRIVATE_FIXTURE_SECRET|::warning::|forged/)
  }
  writeFileSync(join(checkout, 'learn', 'untracked.txt'), 'Unexpected checkout content')
  const dirty = run()
  assert.equal(dirty.status, 1)
  assert.equal(dirty.output, '')
  assert.match(dirty.diagnostic, /Learn working files differ/)
})

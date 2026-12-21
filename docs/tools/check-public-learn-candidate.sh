#!/usr/bin/env bash
# SPDX-License-Identifier: MPL-2.0
# Developer tool that checks the PR merge checkout and its Learn tree against
# immutable event SHAs.
# Reads local Git metadata, writes optional Actions output and summary files, and
# does not define or execute financial behavior or contact the public site.
set -euo pipefail

fail() {
  printf '::error title=Learn candidate eligibility::EXPECTED_TREE: %s\n' "$1"
  if [[ -n ${GITHUB_STEP_SUMMARY:-} ]]; then
    printf '## Learn candidate eligibility\n\n- Eligibility: ERROR\n- Detail: %s\n- Public verification: NOT RUN\n' "$1" >> "$GITHUB_STEP_SUMMARY"
  fi
  exit 1
}

for sha in "${GITHUB_SHA:-}" "${LEARN_BASE_SHA:-}" "${LEARN_HEAD_SHA:-}"; do
  [[ $sha =~ ^[0-9a-f]{40}$ ]] || fail 'The event must provide full merge, base and PR head commit SHAs.'
done

checkout=$(git rev-parse --verify HEAD 2>/dev/null) || fail 'Git checkout metadata is unavailable.'
[[ $checkout == "$GITHUB_SHA" ]] || fail 'The checked-out commit differs from the event merge SHA.'
for sha in "$LEARN_BASE_SHA" "$LEARN_HEAD_SHA"; do
  git cat-file -e "${sha}^{commit}" 2>/dev/null || fail 'The event base or PR head commit is unavailable.'
done
parents=$(git show --no-patch --format=%P "$checkout" 2>/dev/null) || fail 'The PR merge parents could not be read.'
[[ $parents == "$LEARN_BASE_SHA $LEARN_HEAD_SHA" ]] || fail 'The checked-out merge parents differ from the event base and PR head.'

learn_tree() {
  local tree
  tree=$(git rev-parse --verify "$1:learn") && [[ $(git cat-file -t "$tree") == tree ]] && printf '%s\n' "$tree"
}
candidate_tree=$(learn_tree "$checkout" 2>/dev/null) || fail 'The checked-out candidate Learn tree is unavailable.'
base_tree=$(learn_tree "$LEARN_BASE_SHA" 2>/dev/null) || fail 'The event base Learn tree is unavailable.'
dirty=$(git status --porcelain --untracked-files=all -- learn/ 2>/dev/null) || fail 'The Learn working tree could not be inspected.'
[[ -z $dirty ]] || fail 'The Learn working files differ from the candidate checkout.'

eligible=true
decision='ELIGIBLE. Public verification must still establish delivery identity.'
if [[ $candidate_tree != "$base_tree" ]]; then
  eligible=false
  decision='NOT_APPLICABLE_BEFORE_DEPLOYMENT. The Learn trees differ. Public verification did not run.'
fi

report=$(printf '## Learn candidate eligibility\n\n- PR head SHA: %s\n- Base SHA: %s\n- Candidate and checked-out merge SHA: %s\n- Candidate Learn tree: %s\n- Base Learn tree: %s\n- Eligibility: %s\n' \
  "$LEARN_HEAD_SHA" "$LEARN_BASE_SHA" "$checkout" "$candidate_tree" "$base_tree" "$decision")
printf '%s\n' "$report"
if [[ -n ${GITHUB_STEP_SUMMARY:-} ]]; then
  printf '%s\n' "$report" >> "$GITHUB_STEP_SUMMARY"
fi
if [[ -n ${GITHUB_OUTPUT:-} ]]; then
  printf 'eligible=%s\n' "$eligible" >> "$GITHUB_OUTPUT"
fi

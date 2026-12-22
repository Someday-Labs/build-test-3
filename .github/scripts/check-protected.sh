#!/usr/bin/env bash
# Fails a PR that changes a protected file (phase 4c D4). Runs in check.yml from the PR's base
# commit, never from the PR's tree. An org admin can still merge past it (the ruleset's bypass).
#
#   check-protected.sh <base> <head> <max lockfile lines>
#
# Protected: anything under .github/, CLAUDE.md, TASK.md, LICENSE (any case), and a lockfile
# changed by more than <max lockfile lines> added plus deleted lines.
set -euo pipefail
base=$1 head=$2 max_lock=$3
G() { git -c core.hooksPath=/dev/null -c core.quotePath=false "$@"; }

# --no-renames: a rename shows as a delete and an add, so both names are checked.
bad=$(G diff --no-renames --name-only "$base...$head" | grep -Ei '^(\.github/|claude\.md$|task\.md$|license$)' || true)
status=0
if [ -n "$bad" ]; then
  echo "::error::Protected files changed. Merging needs an org admin to bypass the check."
  while IFS= read -r p; do echo "  $p"; done <<< "$bad"
  status=1
fi

lock='(^|/)(package-lock\.json|npm-shrinkwrap\.json|yarn\.lock|pnpm-lock\.yaml|poetry\.lock|uv\.lock|Pipfile\.lock)$'
while IFS=$'\t' read -r a d path; do
  [ -n "$path" ] || continue
  echo "$path" | grep -Eq "$lock" || continue
  [ "$a" = "-" ] && a=1 d=0
  n=$((a + d))
  if [ "$n" -gt "$max_lock" ]; then
    echo "::error::Lockfile $path changed by $n lines (max $max_lock). Merging needs an org admin to bypass the check."
    status=1
  fi
done < <(G diff --no-renames --numstat "$base...$head")

[ "$status" -eq 0 ] && echo "No protected files changed."
exit $status

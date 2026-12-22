#!/usr/bin/env bash
# Names the project's stacks from marker files at the repo root (phase 4c D8), one per line.
# Runs in check.yml from the PR's base commit, never from the PR's tree.
#
#   detect-stack.sh <repo dir>
#
# Fails when no stack is known: a project the check can't test is never a pass.
# A new stack is one more block here and one more branch in check.yml's tests job.
set -euo pipefail
dir=$1
found=0
f() { [ -f "$dir/$1" ] && [ ! -L "$dir/$1" ]; }

if f package.json; then echo node; found=1; fi
if f requirements.txt || f pyproject.toml || f manage.py; then echo python; found=1; fi

if [ "$found" -eq 0 ]; then
  echo "::error::No test command for this stack: expected package.json (Node) or requirements.txt, pyproject.toml or manage.py (Python) at the repo root" >&2
  exit 1
fi

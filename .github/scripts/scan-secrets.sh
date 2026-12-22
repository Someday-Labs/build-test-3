#!/usr/bin/env bash
# Scans for secrets with our gitleaks config (phase 4a D16, 4b D5, 4c D7). Run from the repo's
# root, from a trusted copy: publish copies it before any patch is applied, check.yml reads it from
# the PR's base commit.
#
#   scan-secrets.sh <gitleaks binary> <commit range> <messages dir>
#
# Scans <messages dir> (the commits' messages as files: gitleaks git skips messages, 4b P3), every
# commit in <commit range>, then the work tree. A finding exits non-zero.
set -euo pipefail
gl=$1 range=$2 msgs=$3

# Config and ignore path are ours: a .gitleaks.toml or "gitleaks:allow" comment in the repo is ignored.
unset GITLEAKS_CONFIG GITLEAKS_CONFIG_TOML
c=$(mktemp -d)
mkdir -p "$c/noignore"
printf '[extend]\nuseDefault = true\n' > "$c/config.toml"
opts=(--config "$c/config.toml" --gitleaks-ignore-path "$c/noignore" --ignore-gitleaks-allow --max-decode-depth 2 --redact --no-banner)

# gitleaks also reads .gitleaksignore from the folder it scans, whatever --gitleaks-ignore-path says,
# for both scans (4c P2). It leaves the work tree first; the commits themselves don't change.
rm -rf -- .gitleaksignore

"$gl" dir "$msgs" "${opts[@]}"
"$gl" git . "${opts[@]}" --log-opts="$range"
"$gl" dir . "${opts[@]}"

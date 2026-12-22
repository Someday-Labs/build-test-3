#!/usr/bin/env bash
# Fails unless README.md has "What works", "What's faked" and "Next steps", each with text that
# isn't the template's placeholder (phase 4c D6). Runs in check.yml from the PR's base commit.
#
#   check-readme.sh <README.md>
#
# A heading is "## <name>" outside a code fence, case ignored, ’ read as '. A section ends at the
# next level 1 or 2 heading.
set -euo pipefail
file=$1
[ -f "$file" ] && [ ! -L "$file" ] || { echo "::error::README.md is missing"; exit 1; }

status=0
for name in "what works" "what's faked" "next steps"; do
  n=$(awk -v want="$name" '
    function norm(s) { gsub(/’/, "'\''", s); gsub(/[ \t\r]+$/, "", s); return tolower(s) }
    /^[ \t]*(```|~~~)/ { fence = !fence; if (inside) body++; next }
    fence { if (inside) body++; next }
    /^##?[ \t]/ {
      if (inside) exit
      h = norm($0); sub(/^##[ \t]+/, "", h)
      if ($0 ~ /^##[ \t]/ && h == want) { inside = 1; seen = 1 }
      next
    }
    inside {
      l = $0; gsub(/^[ \t]+|[ \t\r]+$/, "", l)
      if (l == "" || l == "_Nothing yet._" || l == "_To be filled in by the first build._") next
      body++
    }
    END { print seen ? body + 0 : -1 }
  ' "$file")
  if [ "$n" -lt 0 ]; then echo "::error::README.md has no \"## $name\" section"; status=1
  elif [ "$n" -eq 0 ]; then echo "::error::README.md's \"## $name\" section is empty or still the placeholder"; status=1
  else echo "README.md: \"$name\" ok"; fi
done
exit $status

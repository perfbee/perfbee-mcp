#!/usr/bin/env bash
# Copies the Claude plugin's skills to the repository root, where Gemini CLI and `npx skills` read them.
# plugins/perfbee/skills is the source: edit a skill there, then run this script.
# --check changes nothing and exits 1 when the two copies differ (the CI check).
set -euo pipefail
cd "$(dirname "$0")/.."

SRC="plugins/perfbee/skills"
DST="skills"
CHECK=false
if [[ "${1:-}" == "--check" ]]; then CHECK=true; fi

status=0
for dir in "$SRC"/*/; do
  name="$(basename "$dir")"
  if $CHECK; then
    if ! diff -r -x .DS_Store "$SRC/$name" "$DST/$name" >/dev/null 2>&1; then
      echo "Out of sync: $DST/$name differs from $SRC/$name"
      status=1
    fi
  else
    rm -rf "${DST:?}/$name"
    cp -R "$SRC/$name" "$DST/$name"
  fi
done

for dir in "$DST"/*/; do
  name="$(basename "$dir")"
  if [[ -d "$SRC/$name" ]]; then continue; fi
  if $CHECK; then
    echo "Out of sync: $DST/$name is not in $SRC"
    status=1
  else
    rm -rf "${DST:?}/$name"
  fi
done

if $CHECK && [[ $status -eq 0 ]]; then echo "Skills in sync."; fi
exit $status

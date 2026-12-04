#!/usr/bin/env bash
# Rebuilds dashboard/data.js from the Content HQ folder, so dashboard/index.html and dashboard/storyboard.html
# open straight from the folder (no server). Each file goes in as text and is read on its own by the page, so one
# broken file only affects its own card.
# Usage: bash refresh-dashboard.sh "<full path to Content HQ>"
# Works on Mac (bash 3.2) and Windows Git Bash. Needs no extra software.

HQ="${1:-.}"
OUT="$HQ/dashboard/data.js"
TMP="$OUT.tmp"

emit_file() {  # the file as a JS text string, or null if missing/blank
  if [ -f "$1" ] && grep -q '[^[:space:]]' "$1"; then
    printf '`'
    sed -e 's/\\/\\\\/g' -e 's/`/\\`/g' -e 's/\$/\\$/g' "$1"
    printf '`'
  else
    printf 'null'
  fi
}

emit_dir() {  # every *.json in a folder, keyed by file name (without .json)
  printf '{'
  local first=1 f
  for f in "$1"/*.json; do
    [ -e "$f" ] || continue
    [ $first -eq 1 ] || printf ','
    first=0
    printf '\n"%s": ' "$(basename "$f" .json)"
    emit_file "$f"
  done
  printf '\n}'
}

mkdir -p "$HQ/dashboard"
{
  printf 'window.CONTENT_HQ_RAW = {\n'
  printf '"generated": "%s",\n' "$(date '+%Y-%m-%d %H:%M')"
  for pair in "brand:brand/brand.json" "products:brand/products.json" "references:research/references.json" "angles:research/angle-bank.json" \
              "calendar:calendar/calendar.json" "ideas:calendar/ideas.json" "schedule:posts/schedule.json" \
              "posted:posts/posted.json" "automations:automations.json" "approvals:approvals.json" \
              "alerts:alerts.json" "runs:runs.json" "progress:progress.json"; do
    key="${pair%%:*}"; file="${pair#*:}"
    printf '"%s": ' "$key"; emit_file "$HQ/$file"; printf ',\n'
  done
  printf '"analytics": '; emit_dir "$HQ/analytics"; printf ',\n'

  printf '"videos": {'
  vfirst=1
  for d in "$HQ"/videos/*/; do
    [ -f "$d/video.json" ] || continue
    [ $vfirst -eq 1 ] || printf ','
    vfirst=0
    printf '\n"%s": ' "$(basename "$d")"
    emit_file "$d/video.json"
  done
  printf '\n},\n'

  # footage waiting in the drop folder (names only)
  printf '"drop": ['
  dfirst=1
  for f in "$HQ/DROP FOOTAGE HERE"/*; do
    [ -f "$f" ] || continue
    case "$(basename "$f")" in .keep|.DS_Store) continue;; esac
    [ $dfirst -eq 1 ] || printf ','
    dfirst=0
    printf '"%s"' "$(basename "$f" | sed 's/"/\\"/g')"
  done
  printf ']\n};\n'
} > "$TMP" && mv "$TMP" "$OUT"

echo "Dashboard refreshed ($(date '+%H:%M'))."

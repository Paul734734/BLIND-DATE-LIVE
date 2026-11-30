#!/usr/bin/env bash
set -euo pipefail

src="${1:-design/logo-bdl.png}"
out="apps/web/src/assets"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

mkdir -p "$out"

convert "$src" -colorspace Gray -level 18%,90% -negate "$tmp/mask.png"

convert "$src" -alpha set "$tmp/mask.png" -compose CopyOpacity -composite \
  -trim +repage -resize 640x -strip -define png:color-type=6 "$out/logo.png"

convert "$out/logo.png" -alpha extract "$tmp/alpha.png"

convert -size "$(identify -format '%wx%h' "$out/logo.png")" xc:white "$tmp/alpha.png" \
  -alpha off -compose CopyOpacity -composite -strip -define png:color-type=6 \
  "$out/logo-blanc.png"

identify "$out/logo.png" "$out/logo-blanc.png"

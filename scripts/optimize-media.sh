#!/usr/bin/env bash
# Generates web-ready media from the untouched originals in the project root.
# Originals are never modified. Selection is by each file's unique Instagram ID.
# Requires ffmpeg with libsvtav1 (AVIF) and Python with Pillow (WebP).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$ROOT"
OUT_IMG="$ROOT/public/media/stills"
OUT_VID="$ROOT/public/media/video"
mkdir -p "$OUT_IMG" "$OUT_VID"

find_src() { # $1 = unique id substring
  local f
  f=$(find "$SRC" -maxdepth 1 -name "*$1*" \( -name '*.jpg' -o -name '*.webp' -o -name '*.mp4' \) | head -n1)
  [ -n "$f" ] || { echo "missing source for $1" >&2; exit 1; }
  printf '%s' "$f"
}

# still <slug> <source-id> [extra ffmpeg filter prefix]
still() {
  local slug="$1" id="$2" pre="${3:-}" src
  src="$(find_src "$id")"
  local base="$pre"
  for w in 800 1600; do
    local vf="${base:+$base,}scale='min($w,iw)':-2"
    ffmpeg -v error -y -i "$src" -vf "$vf" -frames:v 1 -c:v libsvtav1 -crf 34 -preset 8 "$OUT_IMG/$slug-$w.avif"
    ffmpeg -v error -y -i "$src" -vf "$vf" -frames:v 1 -q:v 3 "$OUT_IMG/$slug-$w.jpg"
  done
}

# Hero: the doorway photograph is the right-hand part of the brand poster.
# The crop removes the poster text on the left.
still hero-doorway 3959743544352985364 "crop=824:1254:430:0"

still table-glasses 4001014913015109264
still plating-meat 4001014913107314441
still team-kitchen 4003462670946487478
still gold-sign 4003462677279806485
still smoke-glass 4006089469891340397
still flame-glass 4006089475511701166
still amber-ice 4006089487868151023
still magnifier-table 4017909474316397309
still pasta-club-poster 4035102123636850079
still bw-plating 4037296538258340036
still skewers 4037296546647065761
still pasta-greens 4037296557124368483
still courtyard 4038939188261536990
still red-cocktail 3979563897237515593

# Logo: wordmark cropped from the black-background ALT post and keyed to transparency.
LOGO_SRC="$(find_src 3990906107086028124)"
ffmpeg -v error -y -i "$LOGO_SRC" \
  -vf "crop=520:300:15:165,colorkey=0x000000:0.12:0.04,format=rgba" \
  -frames:v 1 "$OUT_IMG/logo-alt.png"
"${PYTHON:-python3}" "$ROOT/scripts/make_webp.py" "$OUT_IMG/logo-alt.png"
rm "$OUT_IMG/logo-alt.png"

# Video: short muted loops, H.264, no audio, plus a poster frame.
# clip <slug> <source-id> <start-seconds> <duration-seconds> <scale-filter>
clip() {
  local slug="$1" id="$2" start="$3" dur="$4" vf="$5" src
  src="$(find_src "$id")"
  ffmpeg -v error -y -ss "$start" -t "$dur" -i "$src" -an -vf "$vf" \
    -c:v libx264 -preset slow -crf 27 -pix_fmt yuv420p -movflags +faststart "$OUT_VID/$slug.mp4"
  ffmpeg -v error -y -ss "$((start))" -i "$src" -frames:v 1 -vf "$vf" -q:v 4 "$OUT_VID/$slug-poster.jpg"
}

# Fire: the reel opens with a printed menu. The gas-flame frying shot is at about 3-7s,
# so the detail loop is trimmed to that 4s window (brief: 2-4s detail loops).
clip fire-loop 3988871529244688107 3 4 "scale=1280:720"

# WebP copies of the JPEG fallbacks (needs Pillow: set PYTHON to a Python that has it).
"${PYTHON:-python3}" "$ROOT/scripts/make_webp.py" "$OUT_IMG"/*-800.jpg "$OUT_IMG"/*-1600.jpg

echo "media written to $OUT_IMG and $OUT_VID"

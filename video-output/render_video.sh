#!/bin/zsh
set -euo pipefail

SCRIPT_DIR="${0:A:h}"
FRAMES="$SCRIPT_DIR/frames"
NARRATION="$SCRIPT_DIR/narration.aiff"
OUTPUT="$SCRIPT_DIR/wispr-flow-future-concept.mp4"

say -v Samantha -r 200 -f "$SCRIPT_DIR/narration.txt" -o "$NARRATION"

durations=(8 7 7 10 8 10 8 11 10)
frames=(
  "$FRAMES/01-notetaker.png"
  "$FRAMES/02-context-permission.png"
  "$FRAMES/03-screen-source.png"
  "$FRAMES/04-live-context.png"
  "$FRAMES/05-work-ready.png"
  "$FRAMES/06-implementation-doc.png"
  "$FRAMES/07-visual-recap.png"
  "$FRAMES/08-agent-package.png"
  "$FRAMES/09-automation-layer.png"
)

inputs=()
filters=()
labels=()
elapsed=0

for index in {1..9}; do
  zero_index=$((index - 1))
  duration="${durations[$index]}"
  frame="${frames[$index]}"
  fade_out="$(awk -v duration="$duration" 'BEGIN { printf "%.2f", duration - 0.45 }')"
  inputs+=( -loop 1 -t "$duration" -i "$frame" )
  filters+=(
    "[$zero_index:v]scale=1440:900:force_original_aspect_ratio=decrease,pad=1440:900:(ow-iw)/2:(oh-ih)/2:color=0x141411,fps=30,fade=t=in:st=0:d=0.4,fade=t=out:st=$fade_out:d=0.45[v$zero_index]"
  )
  labels+=( "[v$zero_index]" )
  elapsed=$((elapsed + duration))
done

filter_graph="${(j:;:)filters};${(j::)labels}concat=n=9:v=1:a=0,format=yuv420p[video]"

ffmpeg -y -hide_banner -loglevel error \
  "${inputs[@]}" \
  -i "$NARRATION" \
  -filter_complex "$filter_graph" \
  -map "[video]" -map 9:a \
  -af "apad=pad_dur=8,volume=1.05" \
  -t "$elapsed" \
  -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p \
  -c:a aac -b:a 192k -movflags +faststart \
  "$OUTPUT"

ffprobe -v error -show_entries format=duration,size -of default=noprint_wrappers=1 "$OUTPUT"

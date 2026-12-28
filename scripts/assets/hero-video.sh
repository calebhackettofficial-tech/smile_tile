#!/usr/bin/env bash
# Builds the home hero loops (wide and phone) from the client's vertical reel "The Reveal"
# (1080x1920, not in the repo; Drive folder "Final Shots"). Needs ffmpeg.
# The loop opens and ends on the hero still, so the swap from still to video does not show.
# The reel shots get the site grade (scripts/assets/grade.mjs) minus the grain, which costs file size.
#
# Usage: scripts/assets/hero-video.sh <The-Reveal-reel.mp4>
set -euo pipefail
REEL=$1
SITE="$(cd "$(dirname "$0")/../../apps/website_marketing" && pwd)"
STILL="$SITE/public/images/site/services/pair-01-wide.webp"
mkdir -p "$SITE/public/videos"

build() { # width height out crf maxrate crop1..crop4
  W=$1;H=$2;OUT=$3;CRF=$4;MAX=$5;shift 5
  D=2.9;X=0.6
  GR="scale=in_color_matrix=bt709,format=gbrp,lutrgb=r='val*0.92+8':g='val*0.93+10':b='val*0.92+10',scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,eq=saturation=0.85"
  SQ="scale=$((W*3)):$((H*3)):force_original_aspect_ratio=increase:flags=lanczos:out_color_matrix=bt709:out_range=tv,format=yuv444p,crop=$((W*3)):$((H*3))"
  F="[0:v]$SQ,zoompan=z='1+0.05*(1-cos(PI*on/86))/2':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=84:s=${W}x${H}:fps=24,trim=duration=3.5,format=yuv420p,settb=1/24,setpts=N[s0];"
  i=1
  for c in "$1" "$2" "$3" "$4"; do F="$F[$i:v]fps=24,$c,scale=$W:$H:flags=lanczos:in_color_matrix=bt709:out_color_matrix=bt709,$GR,setsar=1,format=yuv420p,settb=1/24,setpts=N[s$i];"; i=$((i+1)); done
  F="$F[0:v]$SQ,scale=$W:$H:flags=lanczos,loop=loop=-1:size=1,fps=24,trim=duration=0.8,format=yuv420p,settb=1/24,setpts=N[s5];"
  F="$F[s0][s1]xfade=duration=$X:offset=2.9[a];[a][s2]xfade=duration=$X:offset=5.2[b];[b][s3]xfade=duration=$X:offset=7.5[c];[c][s4]xfade=duration=$X:offset=9.8[d];[d][s5]xfade=duration=$X:offset=12.1,trim=duration=12.7[v]"
  ffmpeg -v error -y -i "$STILL" -ss 5.34 -t $D -i "$REEL" -ss 18.13 -t $D -i "$REEL" -ss 29.42 -t $D -i "$REEL" -ss 12.88 -t $D -i "$REEL" -filter_complex "$F" -map "[v]" -an -c:v libx264 -preset slow -profile:v high -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -crf $CRF -maxrate $MAX -bufsize 3000k -g 48 -movflags +faststart "$SITE/public/videos/$OUT"
}

build 1280 720 home-hero.mp4 25 1300k crop=1080:608:0:150 crop=1080:608:0:480 crop=1080:608:0:640 crop=1080:608:0:450
build 720 1280 home-hero-phone.mp4 27 1100k null null null null

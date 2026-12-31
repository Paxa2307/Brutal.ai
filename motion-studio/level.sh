#!/bin/bash
# level.sh файл — выровнять громкость до -14 LUFS (видео без пересжатия)
f=$1; l(){ ffmpeg -hide_banner -i $1 -vn -af ebur128=peak=sample -f null - 2>&1 | grep -E "^\s+(I|Peak):" | tail -2 | grep -oE "\-?[0-9.]+ (LUFS|dBFS)" | tr '\n' ' '; }
i=$(l $f | grep -oE "^-?[0-9.]+"); g=$(python3 -c "print(round(-14-($i),2))"); ffmpeg -y -v error -i $f -c:v copy -af "volume=${g}dB,alimiter=limit=0.82:level=false" -c:a aac -b:a 192k -movflags +faststart ${f%.mp4}.tmp.mp4 && mv ${f%.mp4}.tmp.mp4 $f; echo "$(basename $f) усиление $g дБ -> $(l $f)"

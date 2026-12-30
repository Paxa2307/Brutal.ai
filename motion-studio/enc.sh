#!/bin/bash
# enc.sh name fps [vf]
n=$1; f=$2; ext=jpg; ls frames/$n/*.png >/dev/null 2>&1 && ext=png
A=(); [ -f audio/$n.wav ] && A=(-i audio/$n.wav -c:a aac -b:a 192k -map 0:v -map 1:a)
ffmpeg -y -v error -framerate $f -i frames/$n/%05d.$ext "${A[@]}" -vf "${3:+$3,}scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset medium -crf ${CRF:-17} -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart out/$n.mp4
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,nb_frames,duration:format=duration,size -of compact out/$n.mp4

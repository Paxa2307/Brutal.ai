#!/bin/bash
# sheet.sh имя шаг колонки — контактный лист из готового MP4
ffmpeg -y -v error -i out/$1.mp4 -vf "fps=1/$2,scale=480:-1,tile=$3" -frames:v 1 -q:v 3 prev/$1_final.jpg

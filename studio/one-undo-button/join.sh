for k in 0 1 2 3; do echo "file seg$k.mp4"; done > l.txt
ffmpeg -v error -y -f concat -i l.txt -i mix.wav -map 0:v -map 1:a -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11" -ar 48000 -c:a aac -b:a 192k -movflags +faststart -shortest out.mp4
ffprobe -v error -show_entries stream=codec_name,duration,nb_frames -show_entries format=size,duration -of compact out.mp4

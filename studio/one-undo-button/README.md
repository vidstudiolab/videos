# everyone-gets-one-undo-button : 3D blocky engine (three.js)
Setup: `npm i`, `pip install kokoro-onnx soundfile praat-parselmouth playwright pillow`, then put kokoro-v1.0.onnx and voices-v1.0.bin here.
1. `python3 tts.py . 1.16` (am_adam, faster and higher) gives voice.wav and timing.json
2. `python3 prev.py x.jpg 1@.2 5@.8` previews line@progress
3. `python3 audio.py` gives mix.wav
4. `bash go.sh` renders seg0..3.mp4 (about 15 min on 4 cores), then join them and add mix.wav
Files: eng.js (characters, faces, buttons, particles, light), world.js (snow village, chalets, bridge, interiors, props), shots.js (cast, scenes, captions).

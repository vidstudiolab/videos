#!/bin/bash
# Prépare une machine neuve. À lancer une fois, depuis studiovidlab/
set -e
cd "$(dirname "$0")"
[ -d node_modules/three ] || npm i --no-save --no-package-lock --no-audit --no-fund three@0.188.0 >/dev/null
[ -d venv ] || python3 -m venv --system-site-packages venv
venv/bin/pip install -q kokoro-onnx soundfile praat-parselmouth numpy
for f in kokoro-v1.0.onnx voices-v1.0.bin; do [ -s $f ] || curl -sSfL -o $f https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f; done
echo SETUP OK

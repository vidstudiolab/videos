#!/bin/bash
# prepares a fresh machine; run once from the gus/ folder
set -e
pip install --break-system-packages -q kokoro-onnx soundfile praat-parselmouth pillow numpy
python3 -c "import playwright" 2>/dev/null || pip install --break-system-packages -q playwright
[ -d node_modules/three ] || npm i --no-save three@0.188.0 >/dev/null 2>&1
for f in kokoro-v1.0.onnx voices-v1.0.bin; do [ -s $f ] || curl -sSL -o $f https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f; done
fc-list | grep -qi montserrat || echo "WARNING: Montserrat font missing, captions will use another font"
ls -la kokoro-v1.0.onnx voices-v1.0.bin node_modules/three/build/three.module.js && echo SETUP OK

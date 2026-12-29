pip install -q --break-system-packages kokoro-onnx soundfile numpy playwright
[ -d /opt/pw-browsers ] || python3 -m playwright install --with-deps chromium

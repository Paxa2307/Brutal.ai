# Серия 1 — «Клон»

Как пересобрать:

1. Голоса Piper (ru_RU dmitri, ruslan) для sherpa-onnx 1.12.x:
   `https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/vits-piper-ru_RU-<voice>-medium.tar.bz2`
   распаковать в одну папку.
2. `pip install "sherpa-onnx==1.12.40" soundfile numpy`
3. `python3 audio.py <папка_с_голосами>` — озвучка, музыка, SFX, `build/timeline.json`
4. `node render.js preview 5,20,40` — стоп-кадры; `node render.js video 4` — итоговый `ep01_klon.mp4`

Сценарий — `script.json`, сцена и вставки — `scene.js`, персонажи — `../../characters/lib.js`.

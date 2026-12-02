# Серия 1 — «Клон»

Как пересобрать:

1. Голоса — ElevenLabs (eleven_v3), ID голосов в `audio.py` (CAST). Ключ подставляет прокси среды; локально можно задать `ELEVENLABS_API_KEY`.
2. `pip install soundfile numpy`
3. `python3 audio.py` — озвучка, музыка, SFX, `build/timeline.json`
4. `node render.js preview 5,20,40` — стоп-кадры; `node render.js video 4` — итоговый `ep01_klon.mp4`

Сценарий — `script.json`, сцена и вставки — `scene.js`, персонажи — `../../characters/lib.js`.
   Готовая озвучка кэшируется в `voice_cache/` — пересборка без изменений текста не тратит символы.

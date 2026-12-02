# Движок серий

Серия = папка `episodes/epXX/` с двумя файлами:
- `script.json` — реплики (`who`, `text`, `tts` с пометками ElevenLabs v3, эмоции `sm`/`hm`,
  `card`, `cam`, `sfx`, `interrupt` — перебивание, `stamp` — печать сомнения на вставке), `badge`, `file`.
- `cards.js` — объект `CARDS`: имя вставки -> `(lt, t) => SVG 900x620`.

Сборка:
```
python3 engine/audio.py episodes/epXX          # озвучка (кэш в voice_cache/), музыка, SFX, таймлайн
node engine/render.js episodes/epXX preview 5,30  # стоп-кадры в build/
node engine/render.js episodes/epXX video 4       # итоговый mp4 в папке серии
```

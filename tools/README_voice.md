# Озвучка через ElevenLabs (автоматически)

- Модель: **eleven_v4** (голос Egor Gadzhiyev `6A9D8WSMm4rFsg2DWFeE` дообучен под v4).
- voice_settings: `{"stability": 0.4, "similarity_boost": 0.75}` (у v4 нет speed/style).
- Эмоции — аудиотеги в квадратных скобках перед фразой: `[dramatic] [intrigued] [awed] [quietly] [ominous] [slowly] [hopeful] [excited] [softly] [proudly] [powerful]`. Голос их не зачитывает.
- Ударения: знак ударения (U+0301) в рискованных словах — `Ма́монт`, `кенгуру́`, `бронено́сец`, `мо́а`, `саблезу́бые`, `хи́щник`, `Брази́лии`. Проверка — `stress.py` (длительность/громкость гласных по слогам).
- Избегать слов со спорным ударением (жи́ло/жило́) — перефразировать.
- v4 читает медленнее: после генерации — rubberband tempo ≈1.12 (formant preserved) + чистка пауз (`cut_voice.py`).
- Формат вывода на тарифе Starter: `mp3_44100_128`.
- Перестройка монтажа под новую озвучку: `engine/timemap.js` + `retime()` в shots.js, `RT()` в music3.py.

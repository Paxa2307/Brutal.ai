# Публикация: эпизод 03 «So You Were Born Poor in 1700s London (and Became a Pirate)»

## Файлы
| Что | Где |
|---|---|
| Видео (1080p, 60 fps, рисованная бумажная анимация) | `render/UPLOAD_So-You-Were-Born-Poor-in-1700s-London.mp4` (файл не в git, слишком большой; присылается отдельно) |
| Название и надписи для превью | `publish/title.txt` |
| Описание с таймкодами глав | `publish/description.txt` |
| Теги | `publish/tags.txt` |
| Субтитры (английские) | `publish/subtitles.en.srt` |
| Промпты превью для ChatGPT (стиль референса) | `publish/thumbnail-prompts.md` |
| Закреплённый комментарий | `publish/pinned-comment.txt` |

## Загрузка в YouTube Studio: по шагам
1. **Create → Upload video**, загрузите mp4.
2. **Title:** первая строка из `title.txt`.
3. **Description:** весь `description.txt` как есть. Таймкоды начинаются с 0:00, поэтому главы появятся автоматически.
4. **Thumbnail:** загрузите превью A (мем-дуэль). Если доступно «Test & compare», добавьте B (линейка рангов) и C (помилование).
5. **Audience:** «No, it's not made for kids».
6. **Show more:**
   - **Altered content:** «Yes». Голос и музыка синтезированы.
   - **Tags:** вставьте строку из `tags.txt`.
   - **Language:** English. **Caption certification:** «None of these».
   - **Category:** Education.
   - **License:** Standard YouTube License. Галочки «Allow embedding» и «Publish to subscriptions feed» оставьте.
   - **Allow automatic chapters:** выключите, у нас свои главы.
7. **Subtitles:** Add → Upload file → With timing → `subtitles.en.srt`.
8. **End screen:** шаблон «1 video + subscribe», длительность 7 секунд (последние 7 секунд, когда на экране карточки Viking / Roman / Wild West). Карточки занимают центр кадра, поэтому элементы ставьте в нижние углы. Видео в заставке: эпизод 02 (Нью-Йорк).
9. **Visibility:** «Schedule». Удобные окна для США: пятница, суббота или воскресенье, 14:00–16:00 по нью-йоркскому времени.
10. После публикации закрепите комментарий из `pinned-comment.txt`.

## Как собрано (чтобы повторить)
- Голос: ElevenLabs, Morgan, eleven_v4 (`tools/tts_sections.py`).
- Картинка: всё нарисовано кодом в стиле бумажной аппликации, `scripts/03-pirates/motion` (раскадровки по главам в `motion/sb/`). Рендер главы: `cd tools/motion && node render_section.js scripts/03-pirates <глава> 60 3`.
- Музыка: морские песни и оркестровые темы, написанные кодом, сыграны записанными живыми инструментами (сэмплы MuseScore General, лицензия MIT, через fluidsynth): `tools/score_shanty_live.py` по плану `music/spec.json` (`python3 tools/motion/music_plan.py scripts/03-pirates score_shanty_live <главы>`). Нужно: `apt-get install fluidsynth musescore-general-soundfont` и `pip install mido`. Сведение главы: `python3 tools/motion/mix_section.py scripts/03-pirates <глава>`.
- Склейка, громкость −14 LUFS и субтитры: `python3 tools/motion/final_ep.py scripts/03-pirates <имя файла>`.

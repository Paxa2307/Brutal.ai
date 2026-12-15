# Публикация: эпизод 01 «So You Were Born a Peasant in Feudal Japan»

## Файлы
| Что | Где |
|---|---|
| Видео (вариант B, оркестровая музыка, 1080p, 24:27) | `render/UPLOAD_So-You-Were-Born-a-Peasant-in-Feudal-Japan.small.mp4` (файл не в git: 360 МБ, сжатая копия для отправки; полная: UPLOAD_….mp4, 424 МБ; кадры перерисованы FLUX.2 klein, 15.12.2026) |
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
4. **Thumbnail:** загрузите превью A (мем-дуэль). Если доступно «Test & compare», добавьте B (линейка рангов) и C.
5. **Audience:** «No, it's not made for kids».
6. **Show more:**
   - **Altered content:** «Yes». Голос, картинки и музыка сгенерированы. Ролик от этого не теряет ни показов, ни монетизации, а отметка страхует канал.
   - **Tags:** вставьте строку из `tags.txt`.
   - **Language:** English. **Caption certification:** «None of these».
   - **Category:** Education.
   - **License:** Standard YouTube License. Галочки «Allow embedding» и «Publish to subscriptions feed» оставьте.
   - **Allow automatic chapters:** выключите, у нас свои главы.
7. **Subtitles:** Add → Upload file → With timing → `subtitles.en.srt`.
8. **End screen:** шаблон «1 video + subscribe», с 24:07 до конца (последние 20 с, где звучит вопрос к зрителям). Пока на канале одно видео, поставьте только кнопку подписки.
9. **Visibility:** лучше «Schedule». Удобные окна для англоязычной аудитории (США): пятница, суббота или воскресенье, 14:00–16:00 по нью-йоркскому времени (по Москве 22:00–00:00).
10. После публикации закрепите комментарий из `pinned-comment.txt`.

## Как собран звук (чтобы повторить)
- Голос: ElevenLabs, Morgan, eleven_v4 (`tools/tts_sections.py`).
- Музыка: вариант B, `tools/score_japan_b.py music/plan.json music/score-b.wav`. План по главам: `tools/plan_japan.py`.
- Сведение: музыка × 0.5, автоматическое приглушение под голосом (sidechain), громкость −14 LUFS. Команда ffmpeg записана в `tools/MUSIC_HOWTO.md` (на ветке TikTok).

# motion-studio

12 коротких роликов в разных стилях. Всё нарисовано и озвучено кодом, без генераторов картинок и видео.

| Ролик | Стиль | Чем сделан |
|---|---|---|
| `blackhole` | Космос, кино | трассировщик лучей на C++ (`cpp/bh.cpp`) + титры на Canvas |
| `typo` | Кинетическая типографика, брутализм | Canvas |
| `rings` | Залипательная физика под музыку | симуляция + Canvas |
| `fourier` | Математика | ряд Фурье + Canvas |
| `ocean` | Бумажная аппликация | Canvas |
| `pixel` | Пиксельная игра | Canvas 270×480, увеличение ×4 |
| `magellan` | История на карте | d3-geo + Canvas |
| `lofi` | Лоу-фай, бесшовная петля 16 с | Canvas |
| `stick` | Рисунок от руки | Canvas, скелетная анимация |
| `cloud` | Объясняющий ролик с диктором | Canvas + синтез речи RHVoice |
| `horror` | Хоррор на VHS | Blender Cycles (`bl/backrooms.py`) + Canvas |
| `robot` | 3D-мультфильм | Blender Cycles (`bl/robot.py`) + Canvas |

## Запуск

Нужны Node, Playwright с Chromium, ffmpeg, Python 3.13 с `numpy scipy bpy`, а для речи `rhvoice rhvoice-russian`.

    npm i three d3-geo topojson-client world-atlas @fontsource/{unbounded,rubik,rubik-mono-one,press-start-2p,caveat,marck-script,cormorant,playfair-display,oswald,old-standard-tt,nunito,pt-mono,dela-gothic-one}
    python3 fonts.py                              # собрать fonts.css
    python3 audio/typo.py                         # звук -> audio/typo.wav
    node render.mjs typo --at auto --n 12         # раскадровка -> prev/typo.jpg
    node render.mjs typo                          # ролик -> out/typo.mp4

Для `blackhole`, `horror` и `robot` сначала считаются кадры:

    mkdir -p frames/bh frames/bh_raw
    g++ -O3 -march=native -ffast-math -fopenmp cpp/bh.cpp -o cpp/bh && bash bh.sh   # нужен AVX-512
    python3 bl/backrooms.py
    python3 bl/robot.py

Новый ролик — это файл `scenes/имя.js` с `dur`, `fps`, `fonts` и функцией `draw(ctx, t)`.

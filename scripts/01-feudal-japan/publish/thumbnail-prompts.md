# Превью (обложка) для ChatGPT

## Как пользоваться
1. Откройте ChatGPT (генерация картинок) и прикрепите `thumbnail-style-reference.png`. Это кадр из нашего видео, чтобы стиль превью совпал со стилем ролика.
2. Вставьте промпт A целиком. Если надпись получилась кривой, напишите: «Same image, fix the text: exactly "MUD → LORD", nothing else».
3. ChatGPT выдаёт картинку 3:2 (1536×1024). YouTube нужно 16:9 (1280×720): обрежьте сверху и снизу. Поэтому в промптах важное держится в центральной полосе.
4. Сделайте 2–3 варианта (A, B, C). В YouTube Studio есть «Test & compare»: загрузите до трёх обложек, и YouTube сам выберет лучшую.

Проверка перед загрузкой: уменьшите картинку до размера ногтя (примерно 160×90). Если всё ещё понятно, что там мальчик в грязи и князь, и читается надпись, превью годится.

---

## Промпт A (основной): «MUD → LORD»

```
YouTube thumbnail, 16:9 composition (keep all important content inside the central 16:9 band, top and bottom 10% are safe to crop).

Style: match the attached reference image exactly: graphic novel illustration, bold black ink outlines, muted earthy palette, cinematic lighting, feudal Japan, 16th century. Not photorealistic, not anime, not 3D.

Composition: a split image divided by a sharp diagonal line of golden light running from top-right to bottom-left.

LEFT HALF (cold, blue-grey, misty dawn): a thin 7-year-old Japanese peasant boy with messy black hair and a ragged brown kimono, standing knee-deep in a flooded rice paddy, mud on his arms, a tiny cloth charm on a string around his neck. He looks up and to the right, toward the other half, with a hungry, determined stare. Large in frame, from the waist up, face clearly visible and well lit.

RIGHT HALF (warm, gold and deep red, candlelight): the same person forty years later, a Japanese daimyo lord in his mid-forties, grey temples, traditional chonmage topknot, black silk kataginu and hakama with a small family crest (mon), two swords at his side, seated on a raised tatami dais in a Japanese castle hall. In the background, rows of samurai retainers bow with foreheads to the floor. He looks straight at the viewer, cold and calm. Strictly Japanese clothing and architecture: no chairs, no thrones, no Chinese-style robes, no long beards.

TEXT: in the upper middle, across the diagonal, huge bold condensed white letters with a thick black outline and a soft dark shadow: "MUD → LORD". Exactly this text, spelled correctly, nothing else written anywhere in the image.

High contrast, faces readable at very small size, simple uncluttered background, strong rim light on both figures, no watermark, no signature, no frame, no extra text.
```

## Промпт B: «KNEEL TO ME»

```
YouTube thumbnail, 16:9 composition, important content in the central 16:9 band.

Style: match the attached reference image: graphic novel illustration, bold ink outlines, muted earthy palette, cinematic lighting, feudal Japan, 16th century. Not photorealistic, not anime.

Scene: a small, thin 7-year-old Japanese peasant boy in a ragged brown kimono stands alone, knee-deep in a grey flooded rice paddy at dawn, seen from behind and slightly to the side, in the lower left third. Above and behind him, filling the misty sky like a giant ghostly vision, is the faint, enormous silhouette of a Japanese daimyo lord seated on a dais, with rows of tiny samurai bowing before him, painted in warm gold light inside the fog. Huge scale difference: tiny boy, gigantic vision of his future.

TEXT: on the right side, big bold white letters with a thick black outline: "KNEEL TO ME". Exactly this text, spelled correctly, nothing else written.

Strong contrast between the cold grey paddy and the warm gold vision, simple background, readable at small size, no watermark, no extra text.
```

## Промпт C: «AGAIN.» (эмоциональный, про Кичи)

```
YouTube thumbnail, 16:9 composition, important content in the central 16:9 band.

Style: match the attached reference image: graphic novel illustration, bold ink outlines, muted earthy palette, soft golden spring light, feudal Japan, around 1600. Not photorealistic, not anime.

Scene: two old Japanese men standing knee-deep in a flooded rice paddy, planting rice seedlings side by side, shot from a low angle close to the water. On the left, a lord in his forties in expensive black silk robes, rolled up to the knees, with a chonmage topknot, his sandals left on the bank. On the right, a bent peasant of the same age in a straw hat and a patched kimono, with a long old scar across his cheek, smiling for the first time, holding out a bundle of green seedlings to the lord. In the foreground, on the earthen dyke, a flat stone with two simple marks scratched into it.

TEXT: in the upper left, big bold white letters with a thick black outline: "AGAIN." Exactly this one word with a period, nothing else written.

Warm, emotional, high contrast faces, simple background, readable at small size, no watermark, no extra text.
```

## Если ChatGPT искажает надпись
Сгенерируйте без текста (уберите блок TEXT и допишите `no text at all`), а надпись добавьте в Canva: шрифт Bebas Neue или Anton, белый цвет, чёрная обводка 8–10 px, примерно треть высоты кадра.

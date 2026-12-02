"""Build caption chunks from recognised word timings.

Each line = one on-screen chunk. Tokens consume one recognised word each;
`TOKEN|n` consumes n words. `*` prefix = green highlight.
"""
import json
import sys

SPEC = """
ЭТО НЕ ВЫ
ПРИРУЧИЛИ *КОШКУ.
ЭТО КОШКА ПРИРУЧИЛА
!ВАС.
НЕ ВЕРИТЕ?
*СОБАКУ ЧЕЛОВЕК
ВЫВОДИЛ *ТЫСЯЧИ ЛЕТ.
ОТБИРАЛ,
СКРЕЩИВАЛ.
ИЗ *ВОЛКА ПОЛУЧИЛИСЬ
И *ЧИХУАХУА,
И *ДОГ.
А КОШКУ
НЕ ВЫВОДИЛ !НИКТО.
*10 ТЫСЯЧ ЛЕТ НАЗАД
ПЕРВЫЕ ФЕРМЕРЫ
НАЧАЛИ ХРАНИТЬ *ЗЕРНО.
К ЗЕРНУ ПРИШЛИ *МЫШИ.
А ЗА МЫШАМИ~—|2
*ДИКИЕ КОШКИ.
*САМИ.
*9~500|4 ЛЕТ НАЗАД
НА *КИПРЕ
ЧЕЛОВЕКА ПОХОРОНИЛИ
ВМЕСТЕ С *КОШКОЙ.
ПОСМОТРИТЕ НА *ГЕНЫ.
ДОМАШНЯЯ КОШКА
ПОЧТИ НЕ ОТЛИЧАЕТСЯ
ОТ *ДИКОЙ.
ОНА И СЕЙЧАС МОЖЕТ
УЙТИ В *ЛЕС~—
И *ВЫЖИТЬ.
ЕЙ НЕ НУЖНЫ *ВЫ.
НО КОЕ-ЧТО|2 ОНА
ДЛЯ ВАС ВСЁ-ТАКИ|2
*ИЗМЕНИЛА.
*КОТЯТА МЯУКАЮТ *МАМЕ.
А ВЗРОСЛЫЕ КОШКИ
ДРУГ ДРУГУ
ПОЧТИ *НЕ МЯУКАЮТ.
МЯУКАЮТ ОНИ~—
!ВАМ.
*2009-Й.|3
УЧЁНЫЕ ЗАПИСЫВАЮТ
*МУРЛЫКАНЬЕ,
КОТОРЫМ КОШКА
*ВЫПРАШИВАЕТ ЕДУ.
И НАХОДЯТ ВНУТРИ
*СПРЯТАННЫЙ ЗВУК~—
НА ЧАСТОТЕ, ПОХОЖЕЙ
НА *ПЛАЧ МЛАДЕНЦА.
ТАКОЕ МУРЛЫКАНЬЕ
КАЖЕТСЯ ЛЮДЯМ *СРОЧНЫМ.
ОНИ *ВСТАЮТ~—
И ИДУТ К *МИСКЕ.
ДАЖЕ НЕ ПОНИМАЯ
ПОЧЕМУ.
НА БУМАГЕ
ХОЗЯИН~—|2 *ВЫ.
ВЫ *КОРМИТЕ,
ВЫ *РЕШАЕТЕ.
НО…
КОШКЕ НИКОГДА
НЕ БЫЛ НУЖЕН *ХОЗЯИН.
ОНА МОГЛА УЙТИ
В *ЛЮБОЙ МОМЕНТ.
И *10~000|2 ЛЕТ ПОДРЯД
!ОСТАВАЛАСЬ.
*СОБАКУ ВЫВЕЛИ ВЫ.
А КОШКА ПРОСТО *ПРИШЛА~—
И ВЫБРАЛА !ВАС.
"""

words = json.load(open(sys.argv[1]))
total_end = float(sys.argv[3])
chunks = []
i = 0
for line in SPEC.strip().splitlines():
    toks = []
    for tok in line.split():
        n = 1
        if '|' in tok:
            tok, n = tok.split('|')
            n = int(n)
        acc = tok.startswith('!')
        hl = tok.startswith('*') or acc
        tok = tok.lstrip('*!').replace('~', ' ')
        start = words[i][0]
        end = words[i + n - 1][1]
        toks.append({'t': tok, 's': round(start, 3), 'e': round(end, 3), 'hl': hl, 'acc': acc})
        i += n
    chunks.append({'s': toks[0]['s'], 'w': toks})
assert i == len(words), (i, len(words))
for k, c in enumerate(chunks):
    nxt = chunks[k + 1]['s'] if k + 1 < len(chunks) else total_end
    c['e'] = round(nxt, 3)
json.dump(chunks, open(sys.argv[2], 'w'), ensure_ascii=False)
print(len(chunks), 'chunks')

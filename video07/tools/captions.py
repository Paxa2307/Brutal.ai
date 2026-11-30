"""Build caption chunks from recognised word timings.

Each line = one on-screen chunk. Tokens consume one recognised word each;
`TOKEN|n` consumes n words. `*` prefix = green highlight.
"""
import json
import sys

SPEC = """
ВАС НЕ ДОЛЖНО БЫЛО
!СУЩЕСТВОВАТЬ.
ВАШИ ПРЕДКИ ОДНАЖДЫ
ПОЧТИ *ВЫМЕРЛИ.
ИХ ОСТАЛОСЬ
*1~280|3
НА ВСЮ *ПЛАНЕТУ.
ВСЕ ОНИ ПОМЕСТИЛИСЬ БЫ
В ОДИН *ЗРИТЕЛЬНЫЙ ЗАЛ.
НЕ ВЕРИТЕ?
*2023-Й.|4
ЖУРНАЛ *SCIENCE.
УЧЁНЫЕ ИЗУЧИЛИ *ДНК|2
ТРЁХ ТЫСЯЧ СОВРЕМЕННЫХ ЛЮДЕЙ~—
И НАШЛИ *СЛЕД
ЭТОЙ *КАТАСТРОФЫ.
*900 ТЫСЯЧ ЛЕТ НАЗАД.
СЕГОДНЯ ПРИМЕРНО СТОЛЬКО ЖЕ
ОСТАЛОСЬ ГОРНЫХ *ГОРИЛЛ.
И ВЕСЬ МИР *СПАСАЕТ ИХ
ОТ *ИСЧЕЗНОВЕНИЯ.
ВАШИХ ПРЕДКОВ
НЕ СПАСАЛ !НИКТО.
ЧТО *СЛУЧИЛОСЬ?
ЗЕМЛЯ *ОСТЫВАЛА.
*ЛЕДНИКИ НАСТУПАЛИ.
АФРИКА *ВЫСЫХАЛА.
ИСЧЕЗАЛИ *ЛЕСА И *СТАДА.
ИЗ КАЖДОЙ *СОТНИ ПРЕДКОВ
ВЫЖИЛ ПРИМЕРНО *ОДИН.
И ЭТО ДЛИЛОСЬ
НЕ *ГОД.
НЕ *ТЫСЯЧУ ЛЕТ.
*117~000|2 ЛЕТ.
В *ДВАДЦАТЬ РАЗ ДОЛЬШЕ,
ЧЕМ СУЩЕСТВУЕТ *ПИСЬМЕННОСТЬ.
НА БУМАГЕ
У ЭТОГО ВИДА
НЕ БЫЛО НИ *ШАНСА.
НО…
ОНИ НЕ !СДАЛИСЬ.
КАК ОНИ *ВЫБРАЛИСЬ?
УЧЁНЫЕ ПРЕДПОЛАГАЮТ:
!ОГОНЬ.
ПРИМЕРНО ТОГДА ПОЯВЛЯЮТСЯ
ПЕРВЫЕ НАДЁЖНЫЕ
СЛЕДЫ *ОЧАГОВ.|2
И ЛЮДЕЙ СНОВА
СТАНОВИТСЯ *БОЛЬШЕ.
ПОДУМАЙТЕ:
КАЖДЫЙ ВАШ ПРЕДОК
В ЭТОЙ ЦЕПОЧКЕ *ВЫЖИЛ.
ДОЖИЛ ДО *ДЕТЕЙ.
НИ ОДНО *ЗВЕНО
НЕ *ПОРВАЛОСЬ.
НИ *РАЗУ.
СЕГОДНЯ ВАС
*8 *МИЛЛИАРДОВ.
И ВСЕ~— *ПОТОМКИ
*1~280 ЛЮДЕЙ,
КОТОРЫЕ НЕ *СДАЛИСЬ.
ТАК ЧТО,
КОГДА КАЖЕТСЯ,
ЧТО ШАНСОВ *НЕТ,
ВСПОМНИТЕ:
ВЫ ИЗ ТЕХ,
У КОГО ИХ
НЕ БЫЛО !НИКОГДА.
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

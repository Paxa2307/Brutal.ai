"""Build caption chunks from recognised word timings.

Each line = one on-screen chunk. Tokens consume one recognised word each;
`TOKEN|n` consumes n words. `*` prefix = green highlight.
"""
import json
import sys

SPEC = """
ВЫ ЖИВЁТЕ
В !ПРОШЛОМ.
ВСЁ, ЧТО ВЫ СЕЙЧАС *ВИДИТЕ,
УЖЕ *СЛУЧИЛОСЬ.
НЕ ВЕРИТЕ?
*СВЕТ ОТ ЭКРАНА
ДОЛЕТАЕТ ДО ГЛАЗА
*МГНОВЕННО.
НО МОЗГУ НУЖНА
ПРИМЕРНО *ДЕСЯТАЯ ДОЛЯ СЕКУНДЫ,
ЧТОБЫ СОБРАТЬ *КАРТИНКУ.
ВЫ ВИДИТЕ МИР
С *ОПОЗДАНИЕМ.
!ВСЕГДА.
А *МУХА~—
НЕТ.
ВЫ РАЗЛИЧАЕТЕ
ОКОЛО *60
ВСПЫШЕК В СЕКУНДУ.
МУХА~—
ОКОЛО *250.|2
ДЛЯ НЕЁ ВАША РУКА
С *ТАПКОМ ЛЕТИТ
КАК В *ЗАМЕДЛЕННОЙ СЪЁМКЕ.
ОНА УСПЕВАЕТ ПОНЯТЬ,
ОТКУДА *УДАР~—
И *ПРЫГНУТЬ
В ДРУГУЮ СТОРОНУ.
ПОЧЕМУ ВЫ
ТАКОЙ *МЕДЛЕННЫЙ?
ВАШ МОЗГ *ЖДЁТ.
СИГНАЛ ОТ ПАЛЬЦА *НОГИ
ИДЁТ ДО МОЗГА
*ДОЛЬШЕ,
ЧЕМ ОТ *НОСА.
НО КОСНИТЕСЬ ИХ
*ОДНОВРЕМЕННО~—
И ПОЧУВСТВУЕТЕ
*ОДНОВРЕМЕННО.
МОЗГ *ДОЖИДАЕТСЯ
САМОГО *МЕДЛЕННОГО СИГНАЛА
И ТОЛЬКО ПОТОМ
*СКЛЕИВАЕТ КАРТИНКУ.
ЦЕНА|2 ЭТОЙ СКЛЕЙКИ~—
!ОПОЗДАНИЕ.
НА БУМАГЕ
ВЫ *ПРОИГРЫВАЕТЕ
МУХЕ.
НО…
ВАШ МОЗГ НАШЁЛ
*ОБХОДНОЙ ПУТЬ.
ОН НЕ ВИДИТ *НАСТОЯЩЕЕ.
ОН ЕГО
!ПРЕДСКАЗЫВАЕТ.
ПОСМОТРИТЕ НА *ЭКРАН:|2
ТОЧКА *ЛЕТИТ.
И В ТОТ ЖЕ МИГ
ПОД НЕЙ *ВСПЫХИВАЕТ
ВТОРАЯ.
РОВНО НА *ОДНОЙ ЛИНИИ.
НО ЛЕТЯЩАЯ
КАЖЕТСЯ *ВПЕРЕДИ.
МОЗГ РИСУЕТ ЕЁ
ТАМ, ГДЕ ОНА *БУДЕТ.
УЧЁНЫЕ СЛЕДИЛИ
ЗА *ГЛАЗАМИ
ИГРОКОВ В *КРИКЕТ.
ЗА ДОЛЮ СЕКУНДЫ
ДО *ОТСКОКА
ВЗГЛЯД *ПРЫГАЕТ ТУДА,
ГДЕ МЯЧ
ЕЩЁ ТОЛЬКО *БУДЕТ.
ТАК ВЫ *ЛОВИТЕ МЯЧ,
КОТОРОГО
ЕЩЁ *НЕ ВИДИТЕ.
МУХА ВИДИТ
*БЫСТРЕЕ.
А ВЫ
ВИДИТЕ !НАПЕРЁД.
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

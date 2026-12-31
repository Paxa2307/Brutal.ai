"""Build the tagged narration text (one section per chapter) from script.md."""
import json, re, sys

src, tags_file, out = sys.argv[1], sys.argv[2], sys.argv[3]
text = open(src).read().split('\n---\n', 1)[1]
NUM = ['One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve']
sections = []
for block in re.split(r'\n(?=## )', text):
    lines = block.strip().splitlines()
    if not lines or not lines[0].startswith('## '):
        continue
    head = lines[0][3:].strip()
    body = [l.strip() for l in lines[1:] if l.strip() and l.strip() != '---' and not l.startswith('*Age')]
    spoken = '\n'.join(re.sub(r'[*_]', '', l) for l in body)
    m = re.match(r'CHAPTER ([IVX]+) — (.+)', head)
    if m:
        n = ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'].index(m.group(1))
        sid = f'ch{n+1:02d}'
        spoken = f'Chapter {NUM[n]}. [pause] {m.group(2).title()}. [long pause]\n' + spoken
    else:
        sid = head.lower().replace(' ', '_')
    sections.append({'id': sid, 'title': head, 'text': spoken})

for old, new in json.load(open(tags_file)):
    hits = [s for s in sections if old in s['text']]
    if len(hits) != 1:
        sys.exit(f'tag anchor not unique/found ({len(hits)}): {old!r}')
    hits[0]['text'] = hits[0]['text'].replace(old, new, 1)

json.dump(sections, open(out, 'w'), ensure_ascii=False, indent=1)
total = sum(len(s['text']) for s in sections)
for s in sections:
    print(s['id'], len(s['text']))
print('total chars', total)

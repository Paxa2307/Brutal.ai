# собирает fonts.css из пакетов @fontsource (кириллица + латиница)
import os,re,glob
out=[]
for fam in sorted(os.listdir('node_modules/@fontsource')):
    for f in sorted(glob.glob(f'node_modules/@fontsource/{fam}/files/*-normal.woff2')):
        m=re.match(rf'{fam}-(cyrillic|latin)-(\d+)-normal',os.path.basename(f))
        if not m: continue
        ur='U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116' if m[1]=='cyrillic' else 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD'
        out.append(f"@font-face{{font-family:'{fam}';font-weight:{m[2]};src:url('/{f}') format('woff2');unicode-range:{ur};}}")
open('fonts.css','w').write('\n'.join(out))

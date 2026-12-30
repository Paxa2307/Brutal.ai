import sys,json; sys.path.insert(0,'.'); from synth import *
J=json.load(open('audio/rings.json')); D=17; m=Mix(D); w=Mix(D)
A='B3 C#4 D4 E4 F#4 D4 F#4 F4 C#4 F4 E4 C4 E4 B3 C#4 D4 E4 F#4 D4 F#4 B4 A4 F#4 D4 F#4 A4'.split()
i=0
for e in J['ev']:
    pan=max(-1,min(1,e['x']/500))
    if e['type']=='hit':
        o=12*min(1,i//len(A)); q=n(A[i%len(A)])+12+o; i+=1
        m.add(bell(q,1.3,(1,3,6.1),(1,.35,.10)),e['t'],.30,pan*.7); m.add(pluck(q-12,1.0,.8),e['t'],.32,pan*.5); m.add(kick(.13,220,90,.2),e['t'],.28)
    else:
        g=hp(noise(.7),3000)*np.exp(-T(.7)*8); m.add(g,e['t'],.22); m.add(boom(1.0,52),e['t'],.45)
        for k in range(9): m.add(bell(R.integers(88,108),.5),e['t']+k*.028+R.random()*.02,.07,R.uniform(-.8,.8))
E_=J['end']
for k,q in enumerate(['B3','D4','F#4','B4','D5','F#5','B5']): m.add(bell(n(q)+12,2.6),E_+.02+k*.05,.24,(k-3)/4); m.add(pluck(n(q),2.4,.9),E_+k*.05,.3)
m.add(boom(3,40),E_,1.0); w.add(pad([n('B1'),n('F#2')],E_,420,2,.6),0,.32); w.add(pad([n('B2'),n('F#3'),n('B3'),n('D#4')],1.9,2400,.05,1.5),E_,.5)
x=rev(m.b,2.4,.28,7000)+w.b; master(x,'audio/rings.wav',fout=.9)

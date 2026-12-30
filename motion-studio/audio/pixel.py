import sys; sys.path.insert(0,'.'); from synth import *
D=19; m=Mix(D); f=Mix(D)
def ch(q,d,w=.5,v=0,sl=0):
    t=T(d); fr=hz(q)*(1+v*np.sin(2*np.pi*6*t))*2**(sl*t/12); x=np.where((np.cumsum(fr)/SR)%1<w,1.,-1.); return x*np.interp(t,[0,.002,d*.6,d],[0,1,.7,0])*.5
def tr(q,d): t=T(d); return np.round(tri(hz(q),t)*8)/8*np.interp(t,[0,.002,d-.01,d],[0,1,1,0])
def nz(d,r=8,dc=10): x=np.repeat(noise(d/r+.01),r)[:int(d*SR)]; return x*np.exp(-T(d)*dc)
def play(s,t0,st,w=.5,g=.2,o=0,end=99):
    t=t0
    for tok in s.split():
        q,_,l=tok.partition(':'); l=float(l or 1)
        if q!='-' and t<end: m.add(ch(n(q)+o,min(st*l*.92,end-t),w,.004),t,g)
        t+=st*l
def drums(t0,t1,st):
    i=0;t=t0
    while t<t1-.01:
        if i%4==0: f.add(kick(.14,200,50,.3),t,.5)
        if i%4==2: f.add(nz(.1,5,28),t,.28)
        f.add(nz(.03,1,90),t+st/2,.12); f.add(nz(.02,1,120),t,.08); i+=1;t+=st
def bass(l,t0,t1,st):
    i=0;t=t0
    while t<t1-.01: q=n(l[(i//4)%len(l)])+(12 if i%2 else 0); m.add(tr(q,st*.9),t,.36); i+=1;t+=st
# титул
play('C5 E5 G5 C6:2 G5 C6 E6:3',.15,.13,.25,.24); play('E4 G4 C5 E5:2 C5 E5 G5:3',.15,.13,.5,.14); bass(['C3'],.15,1.9,.13); f.add(boom(.5,60),.17,.5)
# комната: тик-так, звонок
for k in range(3): f.add(nz(.02,3,150),2.2+k*.25,.4)
for k in range(26): 
    t=2.85+k*.06
    if t<4.42: m.add(ch(n('B6') if k%2 else n('G6'),.055,.5),t,.22)
bass(['E2','F2'],2.85,4.4,.11); f.add(ch(n('C4'),.35,.5,0,24*2),3.66,.25); f.add(nz(.7,10,6),4.45,.8); f.add(boom(.8,60),4.45,.6); play('G5 C6 E6 G6:3',4.5,.07,.25,.22)
# улица: мажорный бег, 180 bpm
st=60/180/2; mel='E5 - E5 G5 - A5 G5 E5 C5 - D5 E5 - D5 C5 A4 | C5 - C5 E5 - F5 E5 C5 D5 - B4 D5 G5:2 - - | E5 - E5 G5 - C6 B5 G5 A5 - F5 A5 C6 - A5 F5 | G5 E5 C5 E5 F5 D5 B4 D5 C5:4'.replace('|','')
play(mel,5.2,st,.25,.20,0,10.45); play(mel,5.2,st,.5,.09,-12,10.45); bass(['C3','A2','F2','G2'],5.2,10.4,st); drums(5.2,10.4,st*2)
for a in(6.0,7.1,8.15,9.2): f.add(ch(n('A4'),.2,.5,0,90),a,.24)
for a in(6.71,7.75,8.85): f.add(ch(n('B5'),.07,.5),a,.32); f.add(ch(n('E6'),.28,.5),a+.07,.32)
# босс
bs=60/160/2; bass(['E2','E2','F2','D#2'],11.6,14.7,bs/1); drums(11.6,14.7,bs*2); play(' '.join(['E4 F4 E4 A#4 E4 F4 B4 A#4']*4),11.6,bs,.125,.20,0,14.65); f.add(boom(.9,48),11.35,.9); f.add(nz(.5,14,7),11.4,.6); play('E3:2 D#3:2 E3:4',10.75,.1,.5,.25)
for i,a in enumerate((12.35,12.75,13.15,13.5,13.8,14.05,14.25,14.45)): f.add(ch(n('E6'),.12,.25,0,-160),a,.26); f.add(nz(.14,6,22),a+.22,.42); f.add(ch(n('E5')+i,.06,.5),a+.22,.2)
f.add(ch(n('A4'),.2,.5,0,90),11.9,.24)
for k in range(5): f.add(nz(.5,9+k*3,7),14.7+k*.16,.6)
f.add(boom(1.4,44),14.7,.9); play('G4 C5 E5 G5:2 E5 G5:4',15.55,.11,.25,.26)
# финал
play('C5 D5 E5 G5 E5 G5 C6:3',16.5,.11,.25,.22); play('E4 F4 G4 C5 G4 C5 E5:3',16.5,.11,.5,.14)
for k in range(12): f.add(ch(n('C6')+k%3*2,.03,.5),16.45+k*.065,.09)
f.add(ch(n('D#4'),.22,.5),17.72,.3); f.add(ch(n('D4'),.22,.5),17.96,.3); f.add(ch(n('C#4'),.7,.5,.03),18.2,.32)
x=m.b+f.b; x=lp(x,9000,1); x=rev(x,.6,.08); master(x,'audio/pixel.wav',drive=1.3,fout=.3)

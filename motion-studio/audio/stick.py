import sys; sys.path.insert(0,'.'); from synth import *
D=19; m=Mix(D); f=Mix(D)
def scr(t,d,g=.3): # карандаш по бумаге
    x=bp(noise(d),1800,7500)*(.55+.45*np.sin(2*np.pi*11*T(d)+1))*np.interp(T(d),[0,.02,d-.03,d],[0,1,1,0]); f.add(x,t,g)
def pop(t,f0=500,f1=1100,g=.3,d=.12): tt=T(d); f.add(np.sin(2*np.pi*np.cumsum(np.linspace(f0,f1,len(tt)))/SR)*np.exp(-tt*18),t,g)
scr(.05,.5); scr(.6,.35); scr(.96,.24); scr(1.2,.2); scr(1.4,.2); scr(1.62,.23); scr(1.87,.23)
f.add(whoosh(.4,500,3000),2.25,.15); pop(2.32,300,900); pop(2.7,700,900,.15); pop(3.02,900,700,.15)
P=lambda q,t,g=.36,d=.5,p=0: m.add(pluck(n(q),d,.55,.992),t,g,p)
# пиццикато: любопытство
for k,(q,t) in enumerate([('C4',2.45),('E4',2.65),('G4',2.85),('E4',3.05)]): P(q,t)
for a in(3.35,3.9): f.add(np.sin(2*np.pi*np.cumsum(np.interp(T(.5),[0,.25,.5],[330,880,420]))/SR)*np.hanning(int(.5*SR)),a,.13); f.add(kick(.12,180,90,.2),a+.55,.35)
for q,t in(('C5',3.4),('E5',3.55),('G5',3.7),('C6',3.95),('G5',4.1),('C6',4.25)): m.add(bell(n(q),.6),t,.2)
f.add(boom(1.1,55),4.5,1.0); f.add(bp(noise(.3),200,1800)*np.exp(-T(.3)*14),4.5,.7)
for q in('C3','Eb3','F#3','A3'): m.add(lp(ssaw(hz(n(q)),T(.9),5)*np.exp(-T(.9)*3),2500),4.55,.22)
pop(5.05,900,1500,.3,.2)
# погоня: галоп 200 bpm
b=60/200; t=5.7; i=0; ln='A3 A4 E4 A4 A3 A4 F4 A4 G3 G4 D4 G4 E3 G#4 E4 B4'.split(); md='A5 - C6 B5 A5 - E5 - F5 - A5 G5 E5 - C5 - D5 - F5 E5 D5 - B4 - C5 E5 A5 C6 B5 G#5 E5 -'.split()
while t<9.75: 
    P(ln[i%16],t,.42,.3,-.2); q=md[i%32]
    if q!='-': m.add(pluck(n(q),.35,.9,.99),t,.34,.25); m.add(ep(n(q),.2),t,.10,.25)
    f.add(kick(.12,150,70,.2),t,.45 if i%2==0 else 0); f.add(hat(.03,7000),t+b/2,.13); f.add(snare(.09,240),t,.22 if i%2 else 0); t+=b/1; i+=1
f.add(whoosh(.5,300,2500,.6),5.75,.3); f.add(boom(.8,60),6.36,.7)
k=6.4
while k<9.6: scr(k,.10,.2); k+=.12
for a in(7.0,7.95): f.add(np.sin(2*np.pi*np.cumsum(np.interp(T(.35),[0,.35],[400,950]))/SR)*np.exp(-T(.35)*5),a,.15)
f.add(bp(noise(.35),600,3000)*np.interp(T(.35),[0,.35],[1,0]),9.72,.3)
# тупик
for q in('E3','B3','D4','G#4'): P(q,10.0,.4,1.1)
pop(10.35,600,1300,.3); 
for q,t in(('E4',10.45),('G#4',10.6),('B4',10.75)): P(q,t,.35)
scr(10.75,.27,.4); scr(11.02,.26,.4); scr(11.28,.27,.4)
for k,a in enumerate(np.arange(10.6,12.2,.4)): f.add(kick(.2,90,50,.1),a,.35+.1*k)
ff=np.interp(T(.3),[0,.3],[240,420]); f.add(bp(saw(1,np.cumsum(ff)/SR),300,2500)*np.hanning(int(.3*SR)),11.7,.2)
for q,t in(('E5',12.0),('A5',12.1),('C#6',12.2)): m.add(bell(n(q),.6),t,.22)
f.add(kick(.2,160,80,.8),12.42,.8); f.add(boom(.9,58),12.62,1.); 
k=12.95
while k<13.95: scr(k,.12,.36); k+=.13
# тишина, недоумение
for q,t in(('C4',14.15),('B3',14.45),('Bb3',14.75),('A3',15.05)): P(q,t,.34,.5)
pop(14.7,300,800,.25,.15)
f.add(whoosh(.18,400,3000,.8),15.36,.4); f.add(boom(1.0,60),15.5,1.0); f.add(clap(.3),15.5,.8); f.add(bell(n('C6'),1.2,(1,1.5,2.7,4.1),(1,.7,.5,.3)),15.5,.3)
ff=np.interp(T(.75),[0,.75],[1300,240]); f.add(np.sin(2*np.pi*np.cumsum(ff)/SR)*np.interp(T(.75),[0,.05,.75],[0,1,0]),15.6,.18)
for q,t,d in(('C4',16.35,.4),('E4',16.5,.4),('G4',16.65,.4),('C5',16.8,1.),('G4',17.1,.4),('C5',17.25,.5),('E5',17.4,1.4)): P(q,t,.42,d); m.add(bell(n(q)+12,.7),t,.12)
scr(16.9,.8,.3)
for q in('C3','G3','E4','C5','G5'): m.add(pluck(n(q),1.4,.8,.996),18.0+.02*(n(q)%5),.32)
x=rev(m.b,1.0,.16)+rev(f.b,.6,.07); master(x,'audio/stick.wav',fout=.3)

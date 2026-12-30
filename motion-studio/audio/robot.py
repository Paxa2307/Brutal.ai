import sys; sys.path.insert(0,'.'); from synth import *
D=13; m=Mix(D); f=Mix(D); s=Mix(D); t=T(D)
# сверчки и ночь
for k in range(60):
    a=R.uniform(0,D-.4); tt=T(.22); x=np.sin(2*np.pi*R.choice([4300,4650,5100])*tt)*(np.sin(2*np.pi*28*tt)>0)*np.hanning(len(tt)); f.add(x,a,.018,R.uniform(-.9,.9))
f.add(lp(noise(D),500),0,.05)
def beep(t0,ns,d=.09,g=.16,sl=0,p=0):
    for i,q in enumerate(ns): tt=T(d); fr=hz(q)*2**(sl*tt/d/12); x=np.sin(2*np.pi*np.cumsum(fr)/SR+.8*np.sin(2*np.pi*np.cumsum(fr)*2/SR))*np.interp(tt,[0,.008,d*.7,d],[0,1,.7,0]); m.add(x,t0+i*d*1.05,g,p)
beep(1.05,[60,67],.09,.12); beep(1.6,[74,79],.11,.15,3); beep(3.35,[76,74],.10,.12,-1); beep(4.9,[72,76,79],.07,.12); beep(5.75,[81],.28,.13,4); beep(6.65,[79,84,88,91],.075,.17); beep(7.75,[76,83],.12,.16,5)
beep(8.72,[84,88],.06,.13); beep(9.37,[86,91],.06,.13); beep(10.02,[88,93],.06,.13); beep(10.67,[91,96],.07,.13)
# сервоприводы
def servo(a,d,f0,f1,g=.05): ff=np.linspace(f0,f1,int(d*SR)); f.add(lp(saw(1,np.cumsum(ff)/SR),1800)*np.hanning(len(ff)),a,g)
servo(1.1,.5,130,210); servo(3.3,.35,190,150); servo(5.4,.4,150,230); servo(7.6,.5,160,240); servo(8.3,.35,200,330)
# мерцание светлячка
sh=np.zeros(len(t))
for q in(88,91,95,100): sh+=np.sin(2*np.pi*hz(q)*t+2*np.sin(2*np.pi*.3*t+q))*(.5+.5*np.sin(2*np.pi*(5+q%4)*t+q))
f.add(sh*np.interp(t,[0,1.2,2.5,7.3,8.2,13],[.2,.6,.8,.7,.3,.0]),0,.014)
m.add(bell(n('E7'),1.4),6.05,.12); m.add(bell(n('B6'),1.4),6.12,.09)
# музыкальная шкатулка
bt=.36
mel=[('E5',.3),('G5',1.02),('B5',1.38),('A5',2.1),('G5',2.46),('E5',3.0),('D5',3.72),('E5',4.08),('G5',4.8),('B5',5.16),('D6',5.52),('C6',6.05),('B5',6.6),('G5',6.96)]
for q,a in mel: m.add(bell(n(q),1.8,(1,3,5.4),(1,.22,.08)),a,.20); m.add(piano(n(q)-12,2),a,.16)
for a,c in((.3,['E3','B3','G4']),(2.1,['C3','G3','E4']),(3.9,['A2','E3','C4']),(5.7,['C3','G3','D4'])):
    s.add(pad([n(q) for q in c],1.8,900,.7,.9),a,.20)
    for k,q in enumerate(c): m.add(piano(n(q),2.2),a+k*.18,.14)
# раскрытие: струнные и рой
f.add(whoosh(1.8,300,5000,.8),6.3,.16)
for a,d,c in((7.7,1.3,['G2','D3','B3','D4','G4']),(9.0,1.3,['D3','A3','D4','F#4','A4']),(10.3,1.2,['E2','B2','G3','B3','E4']),(11.5,1.3,['C3','G3','C4','E4','G4'])): s.add(pad([n(q) for q in c],d,2600,.25,.9,.01),a,.55); m.add(piano(n(c[0]),2.5),a,.35); m.add(boom(1,50)*.6,a,.22)
for i in range(34):
    a=7.75+i*.13; q=[79,83,86,91,86,83,90,86][i%8] if a<9 else [78,81,86,90,86,81,93,90][i%8] if a<10.3 else [79,83,88,91,88,83,95,91][i%8] if a<11.5 else [76,79,84,88,91,88,84,79][i%8]
    m.add(bell(q,1.1,(1,3),(1,.15)),a,.12,np.sin(i*1.9)*.7)
for q,a in(('D6',7.75),('B5',8.4),('D6',8.72),('A5',9.05),('F#6',9.37),('E6',10.35),('G6',11.0),('E6',11.55),('C6',12.0)): m.add(bell(n(q),2,(1,2),(1,.3)),a,.18); m.add(piano(n(q)-12,2.2),a,.22)
for a in(8.7,9.35,10.0,10.65): f.add(lp(noise(.12),600)*np.exp(-T(.12)*30),a+.46,.35); f.add(kick(.14,130,70,.1),a+.46,.22)
x=rev(m.b,2.6,.34,6500)+rev(s.b,2.2,.25)+f.b; master(x,'audio/robot.wav',drive=1.1,fin=.1,fout=1.1)

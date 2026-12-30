import sys; sys.path.insert(0,'.'); from synth import *
D=20; m=Mix(D); w=Mix(D); t=T(D)
# прибой в начале, гул в конце
surf=bp(noise(5),300,3500)*np.interp(T(5),[0,.6,1.8,3,5],[.5,1,.6,.15,0]); w.add(surf,0,.28)
rum=lp(noise(D),120)*np.interp(t,[0,4,12,20],[0,.4,1.6,3.0]); w.add(rum,0,1.0)
prog=[('D3',['D3','A3','F#4','A4','D5']),('B2',['B2','F#3','D4','F#4','B4']),('G2',['G2','D3','B3','D4','G4']),('E2',['E2','B2','G3','B3','E4']),('C2',['C2','G2','E3','G3','B3']),('A1',['A1','E2','C3','E3','G3']),('F1',['F1','C2','A2','C3','E3'])]
ts=[0,2.6,5.1,7.6,10.2,13.0,16.4,20]
for i,(r,c) in enumerate(prog):
    d=ts[i+1]-ts[i]; cut=[2600,2000,1500,1000,800,650,700][i]
    w.add(pad([n(q) for q in c[:4]],d,cut,.7,1.3),ts[i],.42); k=0; tt=ts[i]+.05
    while tt<ts[i+1]-.05:
        q=n(c[[0,2,3,4,3,2,1,3][k%8]])+12; m.add(bell(q,1.1,(1,3.9,9.2),(1,.22,.05)),tt,.20-.012*i,np.sin(k*1.3)*.6); 
        if k%4==0: m.add(pluck(q-12,1.6,.4),tt,.22)
        k+=1; tt+=.25 if i<3 else .34 if i<5 else .5
for a in(3,5.5,8,10.6,13.4,16.9):
    f=780 if a<16 else 620; ping=np.sin(2*np.pi*f*T(1.8))*np.exp(-T(1.8)*3.2); m.add(ping,a,.26); m.add(ping*.5,a+.45,.18,.6); m.add(boom(1.4,46),a-.02,.30)
for a in(1.7,4.4,6.9,9.5,12.3,15.2): w.add(whoosh(1.5 if a<15 else 2,180,1500,.5),a,.30)
for i in range(46):
    a=R.uniform(1.6,8.5); f=R.uniform(400,1000); d=R.uniform(.05,.11); b=np.sin(2*np.pi*np.cumsum(np.linspace(f,f*1.9,int(d*SR)))/SR)*np.hanning(int(d*SR)); m.add(b,a,.10,R.uniform(-.7,.7))
# песня кита
for a,f in((10.7,[210,330,300,180]),(11.7,[260,240,380,330])):
    d=1.1; ff=np.interp(T(d),np.linspace(0,d,4),f)*(1+.01*np.sin(2*np.pi*5*T(d))); ph=np.cumsum(ff)/SR; m.add((np.sin(2*np.pi*ph)+.4*np.sin(4*np.pi*ph)+.15*np.sin(6*np.pi*ph))*np.hanning(len(ph)),a,.22,-.3)
# скрип корабля
for a in(13.7,14.5): d=.9; ff=np.interp(T(d),[0,.4,d],[95,130,80]); m.add(bp(saw(1,np.cumsum(ff)/SR),200,1500)*np.hanning(int(d*SR)),a,.14,.3)
for k,q in enumerate(['F3','C4','E4','A4','C5']): m.add(bell(n(q)+12,3),17+k*.09,.2)
m.add(whoosh(.35,800,4000),1.3,.1)
x=rev(m.b,3.6,.5,4500)+rev(w.b,2.5,.2); master(x,'audio/ocean.wav',fout=1.2)

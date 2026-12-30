import sys; sys.path.insert(0,'.'); from synth import *
D=16; m=Mix(D); t=T(D)
# орган + дрон, акценты на склейках 0,4,8,11.5
ch=[(0,4.2,['A2','E3','A3','C4','E4']),(4,4.2,['F2','C3','A3','C4','F4']),(8,3.7,['D2','A2','F3','A3','D4']),(11.5,2.7,['E2','B2','E3','G#3','B3'])]
def organ(nn,d):
    t=T(d+1); e=np.interp(t,[0,.5,d,d+1],[0,1,1,0]); x=0
    for q in nn:
        f=hz(n(q)); 
        for k,a in((1,1),(2,.55),(3,.28),(4,.3),(6,.1),(8,.12)): x=x+a*np.sin(2*np.pi*f*k*t+R.random()*6+.5*np.sin(2*np.pi*5.2*t+k))
    return x*e*.05
for a,d,nn in ch: m.add(organ(nn,d),a,1.1); m.add(pad([n(nn[0])-12,n(nn[0])],d,500,.4,1.2),a,.5)
arp=['A4','E5','C5','E5','B4','E5','C5','E5'];ar2=['A4','F5','C5','F5','B4','F5','C5','F5'];ar3=['A4','D5','F5','D5','B4','D5','F5','D5'];ar4=['B4','E5','G#5','E5','B4','E5','G#5','E5']
st=.25
for i in range(int(13.8/st)):
    tt=i*st; A=arp if tt<4 else ar2 if tt<8 else ar3 if tt<11.5 else ar4; q=n(A[i%8]); d=.9; x=organ([A[i%8]],.12)[:int(.6*SR)]
    m.add(bell(q,.8,(1,2,3),(1,.3,.1)),tt,.10*min(1,.3+tt/6),np.sin(i*1.7)*.6)
for a in(0,4,8,11.5): m.add(boom(3,38),a,.8); 
for a in(4,8,11.5): m.add(whoosh(1.4,120,2600,.8),a-1.1,.35)
m.add(riser(2.3,110,900),11.6,.35); 
sub=np.sin(2*np.pi*np.cumsum(np.interp(t,[0,11.5,14],[33,33,24]))/SR)*np.interp(t,[0,2,13.9,14.0],[0,.35,.5,0]); m.add(sub,0,.7)
x=rev(m.b,4.5,.45,5000); g=np.interp(t,[0,13.95,14.02,15,16],[1,1,.02,.02,0]); x*=g[:,None]
e=Mix(D); e.add(boom(2,32),14.45,.55); x+=rev(e.b,3,.5); master(x,'audio/blackhole.wav',fin=.05,fout=.4)

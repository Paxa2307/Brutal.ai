import sys; sys.path.insert(0,'.'); from synth import *
D=16.5; m=Mix(D); b=Mix(D)
bt=60/104/2
ch=[['C4','E4','G4','B4','D5','B4','G4','E4'],['A3','C4','E4','G4','B4','G4','E4','C4'],['F3','A3','C4','E4','G4','E4','C4','A3'],['G3','B3','D4','F4','A4','F4','D4','B3']]
i=0;t=.3
while t<12.4:
    c=ch[(i//8)%4]; g=.20+.10*min(1,t/6)+(.05 if i%8==0 else 0)
    m.add(piano(n(c[i%8])+12*(t>7),1.6),t,g,np.sin(i*.8)*.5)
    if i%8==0: m.add(piano(n(c[0])-12,2.4),t,.30); b.add(pad([n(c[0]),n(c[2]),n(c[3])],8*bt,1500,.5,.8),t,.10+.12*min(1,max(0,(t-6.5)/3)))
    if t>7.5 and i%2==0: b.add(kick(.22,110,50,.15),t,.32*(i%4==0)); b.add(hat(.04,8000),t+bt,.06)
    i+=1;t+=bt
for k,(tt,q) in enumerate([(3.35,'E5'),(4.2,'G5'),(4.95,'B5'),(5.7,'D6')]): m.add(bell(n(q),1.6),tt,.22); m.add(whoosh(.5,500,4000),tt,.09)
for tt in np.linspace(5.7,6.5,14): m.add(bell(n('E6')+R.integers(-5,8),.35),tt,.06)
m.add(whoosh(1.2,200,3000,.75),6.7,.28); m.add(riser(1.9,220,880),10.5,.10)
for q in('C3','G3','C4','E4','G4','B4','D5'): m.add(piano(n(q),4),12.42+.02*n(q)%.08,.30)
b.add(pad([n('C3'),n('G3'),n('E4'),n('B4')],3,1800,.1,1.2),12.4,.34); m.add(whoosh(.8,400,5000,.3),12.4,.22)
# «мяу»: формантный синтез
d=.62;tt=T(d);f0=np.interp(tt,[0,.12,.35,d],[520,760,700,430])*(1+.012*np.sin(2*np.pi*6*tt));ph=np.cumsum(f0)/SR;src=saw(1,ph)*.6+.03*noise(d)[:len(ph)]
import scipy.signal as ss
def form(x,fs,bw):
    out=np.zeros(len(x));B=480
    from scipy.signal import stft,istft
    F,TT,Z=stft(x,SR,nperseg=1024,noverlap=768);G=0
    for f,w,a in fs: c=np.interp(TT,np.linspace(0,d,len(f)),f); G=G+a*np.exp(-((F[:,None]-c[None])/w)**2)
    _,y=istft(Z*G,SR,nperseg=1024,noverlap=768); return y[:len(x)]
me=form(src,[([420,900,1050,700,450],260,1),([2300,2000,1500,1000,800],330,.7),([3300,3200,2900,2700,2600],450,.35)],0)*np.interp(tt,[0,.06,.4,d],[0,1,.9,0]); me/=abs(me).max(); m.add(me,13.25,.42)
# мурчание
pu=lp(noise(2.4),420)*(.5+.5*np.sign(np.sin(2*np.pi*24*T(2.4))))*np.interp(T(2.4),[0,.4,2,2.4],[0,1,1,0]); m.add(lp(pu,600),14.0,.55)
x=rev(m.b,2.2,.26,6500)+rev(b.b,1.5,.15); master(x,'audio/fourier.wav',fout=1)

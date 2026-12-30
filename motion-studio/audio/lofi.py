import sys; sys.path.insert(0,'.'); from synth import *
D=16; X=22; m=Mix(X); d=Mix(X); b=60/90
ch=[['D3','F3','A3','C4','E4'],['G2','F3','B3','E4','A4'],['C3','E3','G3','B3','D4'],['A2','G3','C4','E4','B4'],['F2','E3','A3','C4','G4'],['E2','D3','G3','B3','D4']]
mel=[(0,1.5,'A4'),(0,2.5,'C5'),(0,3.5,'E5'),(1,1,'D5'),(1,2.67,'B4'),(2,1.5,'G4'),(2,2.5,'B4'),(2,3.0,'D5'),(3,1,'C5'),(3,2.5,'E5'),(3,3.5,'B4'),(4,1.5,'A4'),(4,2.67,'C5'),(4,3.5,'G4'),(5,1.0,'F#4'),(5,2,'G4'),(5,3,'B4')]
wow=lambda x:np.interp(np.arange(len(x))+70*np.sin(2*np.pi*.7*np.arange(len(x))/SR),np.arange(len(x)),x)
ks=[]
for i,c in enumerate(ch):
    t=i*4*b
    for k,q in enumerate(c): 
        for off,g,l in((0,.20,2.2),(2.5,.13,1.4)): m.add(wow(ep(n(q),l*b*1.3)),t+off*b+k*.016,g*(1 if k else .9),(k-2)*.15)
    r=n(c[0])-12*(n(c[0])>45); r=r if r>30 else r+12
    for off,l,q in((0,1.3,r),(1.5,.4,r),(2.5,1.0,r+7),(3.67,.3,r+5)): tt=T(l*b); d.add(np.tanh(1.5*(np.sin(2*np.pi*hz(q)*tt)+.25*np.sin(4*np.pi*hz(q)*tt)))*np.interp(tt,[0,.01,l*b*.8,l*b],[0,1,.6,0]),t+off*b,.34)
    for off in(0,1.67,2.5): d.add(lp(kick(.3,120,48,.15,1.5),2500),t+off*b,.62); ks.append(t+off*b)
    for off in(1,3): d.add(lp(snare(.2,200),4200),t+off*b+.012,.38); d.add(lp(clap(.2),3500),t+off*b+.012,.15)
    for k in range(8): d.add(lp(hat(.05 if k%2==0 else .035,6500),9500),t+(k*.5+(.085 if k%2 else 0))*b,.13 if k%2==0 else .09,.25)
    d.add(hat(.2,6000),t+3.585*b,.06,.25)
for bar,o,q in mel: m.add(wow(bell(n(q),1.6,(1,2,4),(1,.25,.06))),(bar*4+o)*b,.15,.25); m.add(wow(ep(n(q),1.3)),(bar*4+o)*b,.13,-.1)
m.duck(ks,.35,.25)
x=rev(m.b,1.8,.26,4500)+rev(d.b,.8,.07); x=lp(x,7000,1); N=D*SR; y=x[:N].copy(); y[:len(x)-N]+=x[N:]
# дождь, треск пластинки: бесшовно через кроссфейд
g=noise(D+1); r=bp(g,700,7000)*.6+lp(g,500)*.8; k=SR; r2=r[:N].copy(); w=np.linspace(0,1,k); r2[:k]=r[:k]*w**.5+r[N:N+k]*(1-w)**.5
y+=np.stack([r2,np.roll(r2,9000)],1)*.045
cr=np.zeros(N); idx=R.integers(0,N-300,170); 
for i in idx: cr[i:i+60]+=R.uniform(-1,1)*np.exp(-np.arange(60)/9)
y+=hp(cr,900)[:,None]*.06
th=lp(noise(3.2),140)*np.interp(T(3.2),[0,.3,1,3.2],[0,1,.7,0]); s=int(11.6*SR); y[s:s+len(th)]+=th[:N-s,None]*1.0
master(y,'audio/lofi.wav',drive=1.2,fout=0)

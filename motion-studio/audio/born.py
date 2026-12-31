import sys,numpy as np; sys.path.insert(0,'.')
from synth import *
D=35.6; q=np.pi/8.2*2; b0=(26.4+np.pi/2/8.2)-34*q; S=[0,5.4,11.4,15.2,19.8,26.4]
mu=Mix(D); fx=Mix(D); G=np.random.default_rng(7)
# музыка: ре минор, контрабас, фортепиано, мандолина тремоло, щётки
CH=[(38,[62,65,69,72]),(34,[62,65,69,70]),(31,[62,65,67,70]),(33,[61,64,67,69])]
MEL=[(74,1.5),(72,.5),(69,2),(70,1.5),(69,.5),(65,2),(67,1),(70,1),(74,2),(73,1.5),(76,.5),(69,2)]
def mand(m,d):
    out=np.zeros(int((d+.5)*SR)); k=0; dt=.082
    while k*dt<d: 
        p=pluck(m+(0 if k%2 else .03),.45,.62,.992); i=int(k*dt*SR); p=p[:len(out)-i]; out[i:i+len(p)]+=p*(.55+.45*np.sin(np.pi*min(1,(k*dt+.05)/d))); k+=1
    return out*.5
nb=int((D-b0)/q)
for k in range(nb):
    t=b0+k*q; r,c=CH[(k//4)%4]; life=t>26.3; end=t>33.4
    if end: break
    lvl=.55 if t<5 else .8 if t<26.3 else .8
    if 15.1<t<17.6: lvl*=.8
    mu.add(lp(pluck(r+(0 if k%2==0 else 7),1.1,.35,.997),900),t,.95*lvl)
    if life: mu.add(lp(pluck(r+12-(k%4==3)*1,.5,.35,.996),900),t+q/2,.5)
    if k%4 in(0,2) and t>5: 
        for j,m in enumerate(c): mu.add(piano(m,1.6),t+j*.012+(q/2 if k%4==2 else 0),.15*lvl,-.25+.15*j)
    if t>11: mu.add(bp(noise(.22),2500,8000)*np.exp(-T(.22)*16)*np.minimum(1,T(.22)/.02),t+q/2,.10*lvl,.3)
    if life: mu.add(hat(.05),t,.10,.3); mu.add(kick(.28,110,48,.2),t,.45); mu.add(snare(.16)*.6,t+q,.16) if k%2==0 else None
for t0,tr,g in((b0+7*q,0,.30),(b0+26*q-q*2,0,.26),(b0+34*q,0,.36)):
    t=t0
    for m,d in MEL:
        if t>33.2 or (t0<20 and t>18): break
        mu.add(mand(m+tr,d*q*.92),t,g,-.35); t+=d*q
mu.add(pad([50,57,62,65],6,900),0,.10)
for m in(38,50,62,65,69,74): mu.add(piano(m,2.6),34.0,.32,(m-56)/60)
mu.add(mand(74,1.1),34.0,.3,-.3)
# эффекты
hum=np.sin(2*np.pi*60*T(5.4))*.05+hp(noise(5.4),6000)*.012; fx.add(hum,0,1); fx.add(hp(noise(.12),1500)*np.exp(-T(.12)*30),.05,.5)
for a in(.9,2.3,2.55,3.9,4.6): fx.add(hp(noise(.35),1200)*np.exp(-T(.35)*22),a,.42,.2); fx.add(bell(96,.5)*.3,a+.02,.06)
for k in range(8): 
    t=.18+k*.698
    if t<5.2 and np.sin(t*1.3)>-.2: fx.add(lp(noise(.05),900)*np.exp(-T(.05)*70),t,.6)
fx.add(whoosh(.8,200,3000,.8),4.65,.5)
w=lp(noise(9.8),700)*(.5+.5*np.sin(T(9.8)*1.1)); w*=np.minimum(1,np.minimum(T(9.8)/.3,(9.8-T(9.8))/.2)); fx.add(w,5.4,.75)
for k in range(15): fx.add(bp(noise(.13),700,3500)*np.exp(-T(.13)*24)*np.minimum(1,T(.13)/.008)*1.6,5.55+k*.365,.85,.7-k*.09)
for t in(6.4,):
    fx.add(pluck(79,.2,.8),t,.25); fx.add(pluck(86,.25,.8),t+.07,.25)
for k in range(5): fx.add(lp(hp(noise(.10),1800),7000)*np.exp(-T(.10)*30),6.6+k*1.21,.6,.3)
fx.add(pluck(74,.25,.7),12.3,.35)
for k in range(12): fx.add(hp(noise(.03),2500)*np.exp(-T(.03)*110),12.5+.9*(1-(1-k/12)**.45),.30,.4)
fx.add(boom(1.6,46),13.4,.35)
for k in range(10): fx.add(pluck([62,65,69,72,74,77,81,84,86,89][k],.35,.6),15.32+k*.1,.30,-.7+k*.155)
for j in range(4):
    t=17.95+j*.27; fx.add(lp(hp(noise(.16),900),6000)*np.hanning(int(.16*SR)),t,.5,.1); fx.add(boom(.9,50-j*3),t+.12,.40)
fire=lp(noise(6.6),500)*.12; 
for k in range(70): i=int(G.uniform(0,6.4)*SR); c=hp(noise(.02),1500)*np.exp(-T(.02)*200)*G.uniform(.1,.6); fire[i:i+len(c)]+=c
fx.add(fire*np.minimum(1,(6.6-T(6.6))/.2),19.8,.5,-.4)
fx.add(lp(hp(noise(.3),1500),8000)*np.hanning(int(.3*SR)),22.5,.45)
for i in range(5):
    t=22.5+.35+i*.3+.2; fx.add(bell(100-(i%2)*4,.5,(1,1.52,2.41,3.7),(1,.7,.5,.3)),t,.30,.35); fx.add(bell(100-(i%2)*4,.3,(1,1.52,2.41,3.7),(1,.7,.5,.3)),t+.17,.12,.35)
fx.add(boom(1.8,40),24.8,.35)
for k in range(19): fx.add(lp(hp(noise(.09),300),2600)*np.exp(-T(.09)*40)+np.sin(2*np.pi*95*T(.09))*np.exp(-T(.09)*45)*.7,26.4+np.pi/2/8.2+k*q/2,.40,.12*(-1)**k)
for k in range(1,5): fx.add(whoosh(.55,250,3800,.5),26.4+k*1.42-.27,.60)
rn=hp(noise(1.5),2500)*np.hanning(int(1.5*SR)); fx.add(rn,26.4+2.84,.10)
for k in range(5): fx.add(pluck([62,65,69,72,74][k],.35,.6),33.78+k*.1,.26,-.5+k*.25)
fx.add(boom(2.0,44),34.0,.6)
out=rev(mu.b,1.6,.18)[:int(D*SR)]+rev(fx.b,1.1,.14)[:int(D*SR)]*.9
master(out,'audio/born.wav',fout=.45)

m=rev(mu.b,1.6,.18)[:int(D*SR)]; f=rev(fx.b,1.1,.14)[:int(D*SR)]*.9
db=lambda v:20*np.log10(np.sqrt((v**2).mean())+1e-9)
for i in range(6):
    a,b=int(S[i]*SR),int((S+[D])[i+1]*SR); print('scene',i+1,'music %.1f fx %.1f mix %.1f'%(db(m[a:b]),db(f[a:b]),db(out[a:b])))
print('master peak',np.abs(wavfile.read('audio/born.wav')[1]).max()/32767)

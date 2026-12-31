# звук для шести проб стиля: python3 audio/styles.py epoch|paper|sil|sketch|board|puppet
import sys,numpy as np; sys.path.insert(0,'.')
from synth import *
N=sys.argv[1]; D=dict(epoch=13.2,paper=13.2,sil=13.2,sketch=14.4,board=13.6,puppet=10.6)[N]
mu=Mix(D); fx=Mix(D); G=np.random.default_rng(11); W=dict(m=(1.5,.18),f=(1.0,.14)); LU=-14.5
ex=lambda d,k: np.exp(-T(d)*k)
# общие эффекты
def paper(d=.16,g=1.): return lp(hp(noise(d),1100),7000)*np.hanning(int(d*SR))*g
def click(f=2500,d=.03,k=110): return hp(noise(d),f)*ex(d,k)
def thud(f=80,d=.22,k=22): return np.sin(2*np.pi*(f*T(d)+6*(1-np.exp(-T(d)*30))/10))*ex(d,k)+lp(noise(d),500)*ex(d,40)*.5
def coin(d=.45): return bell(100+G.integers(-2,3),d,(1,1.52,2.41,3.7),(1,.7,.5,.3))
def step(d=.14): return bp(noise(d),700,3500)*ex(d,24)*np.minimum(1,T(d)/.008)*1.6
def fire(d):
    f=lp(noise(d),500)*.14
    for _ in range(int(d*13)): i=int(G.uniform(0,max(.05,d-.1))*SR); c=hp(noise(.02),1500)*ex(.02,200)*G.uniform(.15,.7); f[i:i+len(c)]+=c[:len(f)-i]
    return f*np.minimum(1,np.minimum(T(d)/.25,(d-T(d))/.3))
def wind(d,c=700,s=1.1): return lp(noise(d),c)*(.5+.5*np.sin(T(d)*s))*np.minimum(1,np.minimum(T(d)/.4,(d-T(d))/.3))
def boxm(m,d=1.6): return bell(m,d,(1,3.0,6.1),(1,.22,.07))
def brass(m,d,b=2600):
    t=T(d); f=hz(m); x=ssaw(f*(1+.004*np.sin(2*np.pi*5.2*t)*np.minimum(1,t/.3)),t,3,.004); return lp(x,b)*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.12)
def bow(m,d,c=2200): t=T(d); return lp(ssaw(hz(m)*(1+.005*np.sin(2*np.pi*5.6*t)*np.minimum(1,t/.4)),t,5,.006),c)*np.minimum(1,t/.18)*np.minimum(1,(d-t)/.2)
def bass(m,d=1.0): return lp(pluck(m,d,.35,.997),900)
def mand(m,d):
    out=np.zeros(int((d+.5)*SR)); k=0; dt=.082
    while k*dt<d:
        p=pluck(m+(0 if k%2 else .03),.45,.62,.992); i=int(k*dt*SR); p=p[:len(out)-i]; out[i:i+len(p)]+=p*(.55+.45*np.sin(np.pi*min(1,(k*dt+.05)/d))); k+=1
    return out*.5
def seq(f,ns,t0,q,g,pan=0,end=99):
    t=t0
    for m,d in ns:
        if t>=end: break
        if m: mu.add(f(m,d*q),t,g,pan)
        t+=d*q
    return t
if N=='epoch':
    T1,T2=5.2,9.2; q=.52
    # Нью-Йорк: контрабас и мандолина
    for k in range(10): r=[38,38,34,33][(k//3)%4]; mu.add(bass(r+(7 if k%2 else 0)),k*q,.95); [mu.add(piano(m,.9),k*q+q/2,.13,-.2+.15*j) for j,m in enumerate([62,65,69])]
    seq(lambda m,d:mand(m,d*.92),[(74,1.5),(72,.5),(69,2),(70,1.5),(69,.5),(65,1),(69,2.4)],0,q,.34,-.3,T1-.2)
    # Япония: кото, пентатоника ин, большой барабан
    K=[(74,.5),(75,.5),(79,1),(81,.5),(79,.5),(75,1),(74,1),(69,.5),(70,.5),(74,1.4)]
    seq(lambda m,d:pluck(m,1.6,.75,.9985),K,T1+.05,.54,.42,.2); seq(lambda m,d:pluck(m-12,1.6,.6,.998),[(74,2),(67,2),(69,2),(62,1.4)],T1+.05,.54,.36,-.2)
    for t in(T1+.02,T1+2.2): mu.add(boom(1.8,52),t,.5)
    # Рим: медные и барабаны
    seq(lambda m,d:brass(m,d*.94),[(62,.75),(62,.25),(69,1),(67,.5),(65,.5),(67,1),(69,.75),(69,.25),(74,2.2)],T2+.05,.5,.20,-.15); seq(lambda m,d:brass(m,d*.94,1600),[(50,2),(48,2),(50,3.2)],T2+.05,.5,.20,.2)
    for k in range(7): mu.add(boom(.7,58),T2+.05+k*.5,.40); [mu.add(snare(.14,150),T2+.05+k*.5+.25+j*.0625*2,.16,.2) for j in(0,1)]
    # эффекты
    fx.add(wind(5.2),0,.55); fx.add(paper(.3),.05,.6)
    for k in range(9): fx.add(paper(.09),.3+k*.62,.4,.25)
    fx.add(whoosh(.9,120,1400,.8),2.55,.8); fx.add(boom(1.6,38),2.85,.75); fx.add(paper(.12),2.95,.5)
    for t in(T1,T2): fx.add(whoosh(.5,300,4500,.6),t-.3,.5); fx.add(thud(90),t,.8)
    sea=lp(noise(4.0),1500)*(.35+.65*np.maximum(0,np.sin(T(4.0)*1.7+.3))**2)*np.minimum(1,(4-T(4))/.2); fx.add(sea,T1,.85)
    for k in range(3): fx.add(lp(hp(noise(.5),400),2600)*np.hanning(int(.5*SR)),T1+.5+k*1.25,.5,.35)
    for k in range(90): t=T2+1.5*(k/90)**.8; fx.add(click(1800+G.uniform(0,2500),.03,140),t,.34,G.uniform(-.7,.7))
    for k in range(5): fx.add(sum(step() for _ in range(2)),T2+1.4+k*.5,.55,.4)
    fx.add(bell(98,1.2,(1,2.4,4.1),(1,.6,.4)),T2+2.5,.18,.3); fx.add(hp(noise(.35),3000)*np.hanning(int(.35*SR)),T2+2.4,.35,.3)
if N=='paper':
    T1,T2=4.7,8.7; q=.47; A=[(74,1),(69,.5),(72,.5),(77,1),(76,.5),(74,.5),(72,1),(69,1),(70,.5),(72,.5),(69,1.6)]
    seq(lambda m,d:boxm(m+12),A,.0,q,.26,.1,T1); 
    for k in range(10): mu.add(pluck([50,57,46,53,48,55,45,52,50,57][k],.7,.3,.995),k*q,.6,-.2); mu.add(pluck([62,65,62,65,64,67,61,64,62,65][k],.3,.3,.99),k*q+q/2,.3,.2)
    seq(lambda m,d:bow(m,d*.98),[(62,2),(61,2),(58,2),(57,2.4)],T1,q,.17,-.2); seq(lambda m,d:bow(m,d*.98,1200),[(38,4),(34,2),(33,2.4)],T1,q,.22,.2)
    for k in range(16): mu.add(boxm([86,85][k%2],.5),T1+k*q/2,.10,.4*(-1)**k)
    seq(lambda m,d:boxm(m+12),[(74,.5),(74,.5),(77,1),(81,1),(79,.5),(77,.5),(76,1),(73,1),(74,2.4)],T2+.1,.45,.26,.1)
    for k in range(9): mu.add(bass([38,45,34,41,33,45,38,45,38][k],.8),T2+.1+k*.45,.9); mu.add(pluck([62,65,62,65,61,64,62,65,69][k],.3,.4,.99),T2+.1+k*.45+.225,.34,.25)
    # бумага
    fx.add(whoosh(1.0,200,2200,.5),.05,.6); [fx.add(paper(.24),.1+k*.13,.5,(-1)**k*.5) for k in range(7)]
    for d in(.25,.45,.65,.85): fx.add(paper(.20),d,.8,G.uniform(-.6,.6)); fx.add(thud(150,.12,40),d+.42,.35)
    fx.add(paper(.4),1.1,.6); fx.add(thud(120),1.72,.5)
    for k in range(5): fx.add(paper(.07),2.05+k*.52,.45,.3); fx.add(click(3000),2.05+k*.52+.2,.18,.3)
    fx.add(whoosh(.9,150,1500,.75),T1-.05,.8); fx.add(boom(1.5,40),T1+.62,.75); fx.add(paper(.3),T1+.5,.6); fx.add(wind(4.0,500,1.7),T1,.5)
    for k in range(14): fx.add(click(2200,.03,120),T1+.8+k*.17,.14,.1)
    fx.add(fire(2.9),T1+1.05,1.0,-.3); [fx.add(paper(.13),T1+1.15+k*.23,.30,-.4) for k in range(9)]
    fx.add(whoosh(.7,250,3600,.5),T2-.35,.75); [fx.add(paper(.2),T2-.3+k*.09,.5,(-1)**k*.4) for k in range(6)]; fx.add(thud(75,.35,14),T2+.36,.95)
    for k in range(4): fx.add(paper(.18),T2+.95+k*.34,.7,(-.6,.6)[k%2])
    for k in range(9): fx.add(coin(),T2+1.0+k*.21,.17,.2*(-1)**k)
if N=='sil':
    T1,T2=4.6,8.6
    mu.add(pad([38,45,50],5.0,500,.5,.6),0,.28); mu.add(pad([62,65,69],5.0,1200,1.2,.6),0,.10)
    for k in range(9): mu.add(bass([38,38,45,38,36,36,43,36,38][k],1.2),k*.5,.8)
    seq(lambda m,d:bow(m,d*.97,1700),[(0,1),(74,1.5),(72,.5),(69,2),(70,1.5),(69,.5),(65,1.4)],.2,.5,.13,.1,T1-.3)
    mu.add(pad([34,41,46],2.2,500,.2,.3),T1,.30); 
    for k in range(4): mu.add(thud(52,.3,12),T1+.1+k*.5,.9); mu.add(thud(48,.3,14),T1+.1+k*.5+.17,.6)
    for k in range(12): mu.add(bow(62 if k%2 else 63,.13,2600),T1+.0+k*.16,.05+.010*k,.1)
    mu.add(pad([33,40,45,57,61,64],2.3,1500,.02,.6),T1+1.95,.34)
    for k in range(7): mu.add(bass([38,41,45,48,46,45,38][k],1.0),T2+.05+k*.55,1.0); mu.add(hat(.05),T2+.05+k*.55+.275,.08,.3)
    [mu.add(piano(m,1.8),T2+.05+t,.20,(m-62)/40) for t in(0,2.2) for m in(50,57,62,65,69)]; seq(lambda m,d:brass(m,d*.9,1500),[(0,1),(69,.5),(72,.5),(74,1.5),(69,.5),(65,2)],T2+.05,.55,.12,-.1)
    fx.add(wind(4.6,900,1.4),0,.85); 
    for k in range(10): fx.add(thud(65,.2,20),.25+k*.49,.55,-.5+k*.11); fx.add(step(),.25+k*.49,.35,-.5+k*.11); fx.add(step(),.42+k*.54,.30,.6-k*.12)
    tr=lp(noise(4.2),420)*np.hanning(int(4.2*SR)); fx.add(tr,.4,1.3,.2); [fx.add(thud(140,.1,45),.9+k*.31+j*.09,.28*np.sin(np.pi*(k+1)/12),.6-k*.11) for k in range(11) for j in(0,1)]
    fx.add(hp(noise(.35),2200)*np.minimum(1,T(.35)/.01)*ex(.35,9),T1+.33,.75,-.4); fx.add(whoosh(.6,300,2600,.5),T1+1.4,.7,.0); fx.add(boom(2.4,36),T1+1.95,1.0); fx.add(lp(noise(1.2),1400)*ex(1.2,3.4),T1+1.95,.9,.3)
    for k in range(9): fx.add(hp(bell(100+G.integers(0,12),.3),3000),T1+1.98+G.uniform(0,.4),.12,.3)
    fx.add(fire(2.05),T1+1.95,1.3,.3); fx.add(whoosh(.4,300,3000,.6),T2-.25,.4)
    for k in range(18): fx.add(click(1500,.03,100),T2+.02+k*.055,.30,.1)
    for k in range(6): fx.add(thud(70,.2,20),T2+.3+k*.3,.45,-.6); fx.add(step(),T2+.38+k*.3,.35,-.5)
    for i in range(4): [fx.add(paper(.08),T2+1.2+i*.35+k/3,.33,-.2+i*.1) for k in range(5)]
    [fx.add(paper(.2),T2+2.1+i*.18,.6,-.4) for i in range(4)]; fx.add(hp(noise(.7),2500)*np.hanning(int(.7*SR)),T2+1.0,.14,.2); fx.add(hp(noise(.7),2500)*np.hanning(int(.7*SR)),T2+3.6,.12,.2)
if N=='sketch':
    q=.45; C=[(50,[62,66,69]),(47,[62,66,71]),(43,[62,67,71]),(45,[61,64,69])]; M=[C]*1
    for k in range(int((D-.6)/q)):
        t=k*q; dark=4.7<t<8.7; r,c=((50,[62,65,69]),(46,[62,65,70]),(43,[58,62,67]),(45,[61,64,69]))[(k//4)%4] if dark else C[(k//4)%4]
        mu.add(pluck(r,.9,.4,.996),t,.62,-.15) if k%2==0 else [mu.add(pluck(m,.45,.45,.992),t+j*.012,.22,.15) for j,m in enumerate(c)]
        if not dark: mu.add(click(3500,.04,90),t+q/2,.12,.3)
    seq(lambda m,d:pluck(m+12,.7,.6,.996),[(0,2),(66,.5),(69,.5),(74,1),(71,.5),(69,.5),(66,1),(67,.5),(66,.5),(62,1.5)],0,q,.30,.2,4.6)
    seq(lambda m,d:pluck(m,.9,.5,.997),[(74,1),(73,1),(70,1),(69,2),(62,2)],4.95,q,.34,.1,8.6)
    seq(lambda m,d:pluck(m+12,.7,.6,.996),[(62,.5),(66,.5),(69,.5),(74,1.5),(71,.5),(74,.5),(76,1),(73,.5),(74,2.5)],9.45,q,.32,.2)
    def scr(t,d,g=.5,s=1.):
        n_=int(d*SR); tt=np.arange(n_)/SR; x=bp(noise(d),1700,6500)[:n_]*(.35+.65*np.abs(np.sin(2*np.pi*(6*s)*tt+G.uniform(0,6)))**.7)*np.minimum(1,np.minimum(tt/.015,(d-tt)/.03)); fx.add(x,t,g,G.uniform(-.25,.25))
    for t,d in((.1,.3),(.35,.28),(.63,.4),(1.05,.35),(1.42,.3),(1.75,.3),(2.1,.3)): scr(t,d,.55)
    scr(2.6,.85,.6,1.5); scr(4.5,.5,.5); scr(5.1,.52,.8); scr(5.62,.85,1.0,1.8); scr(6.5,.4,.6,1.4); scr(8.75,.6,.55,1.2)
    for t in(9.4,9.75,10.05): scr(t,.3,.5)
    scr(10.4,.25,.5); [scr(10.7+i*.09,.07,.55,2) for i in range(14)]; scr(11.95,.35,.55,1.5); [scr(11.5+i*.24,.2,.6,1.6) for i in range(3)]
    fx.add(pluck(86,.3,.8),3.0,.4,.2); fx.add(whoosh(.8,200,2200,.5),4.1,.55); fx.add(whoosh(.8,200,2200,.5),8.6,.55); fx.add(boom(1.2,42),5.62,.45); fx.add(fire(2.0),6.9,.9,.4); fx.add(whoosh(.5,200,3000,.5),6.7,.5,.4)
    for i in range(14): fx.add(coin(.3),10.78+i*.09,.10,(-.4,.4)[i%4>1])
    for a in(11.2,11.45,11.7,11.9): fx.add(whoosh(.35,400,3600,.5),a-.05,.4,(-.6,.6)[a in(11.45,11.9)]); fx.add(paper(.14),a+.25,.5)
    mu.add(pluck(98,.8,.7),13.35,.25); mu.add(pluck(93,.8,.7),13.35,.2)
if N=='board':
    T1,T2=4.6,8.8; q=.4
    piz=lambda m,d:pluck(m,.45,.35,.99)
    for k in range(int(T1/q)): mu.add(piz([50,57,48,55,46,53,45,52][k%8],1),k*q,.62,-.2); [mu.add(piz(m,1),k*q+q/2,.20,.2) for m in([62,65,69],[60,64,67],[58,62,65],[57,61,64])[(k//2)%4]]
    seq(lambda m,d:boxm(m+12,.9),[(74,.5),(0,.5),(74,.5),(72,.5),(69,1),(65,.5),(69,.5),(72,1),(70,.5),(69,.5),(67,1),(69,1.5)],.4,q,.16,.1,T1)
    seq(lambda m,d:bow(m,d*.98,1500),[(50,2),(49,2),(46,2),(45,4)],T1+.2,q,.20,-.1); [mu.add(piz([62,61][k%2],1),T1+.2+k*q/2,.24+.012*k,.2) for k in range(18)]
    for k in range(8): [mu.add(piz(m,1),8.95+k*.24,.34,.1) for m in(62+[0,2,3,5,7,8,10,12][k],50+[0,2,3,5,7,8,10,12][k])]
    seq(lambda m,d:brass(m,d*.92,2400),[(62,.5),(65,.5),(69,.5),(74,4)],11.12,q,.17,-.1); [mu.add(bass([38,45,34,41,38,38][k],.8),11.12+k*q,.9) for k in range(6)]; [mu.add(boxm(m,1.8),12.0+j*.1,.12,.2) for j,m in enumerate((86,89,93,98))]
    for A in(.75,4.5):
        for u,g in((.2,1),(.6,.7),(.86,.45),(.95,.3)): fx.add(thud(210,.09,45),A+u,.75*g,-.2); fx.add(click(1800,.05,70),A+u,.8*g,-.2)
    H=[(2.0,.45),(5.35,.45)]+[(8.95+k*.24,.22) for k in range(7)]
    for t,d in H: fx.add(whoosh(d,500,2600,.5),t,.22); fx.add(thud(170,.14,32),t+d,.8,0); fx.add(click(1400,.05,60),t+d,.5)
    fx.add(whoosh(.7,250,3200,.6),5.95,.7); fx.add(paper(.2),5.97,.7); fx.add(boom(2.0,38),6.62,.85); fx.add(fire(2.0),6.9,.9,-.5); fx.add(whoosh(.4,200,2600,.5),6.75,.4,-.5); fx.add(wind(3.0,500,2),5.8,.4)
    fx.add(whoosh(.5,300,3200,.5),8.45,.6); fx.add(paper(.15),8.9,.6); fx.add(whoosh(.35,2400,500,.4),10.77,.5); fx.add(thud(95,.25,18),11.12,1.0)
    for k in range(34): fx.add(coin(.35),11.2+k*.045+.36,.11,G.uniform(-.5,.5))
    for k in range(4): [fx.add(thud(190,.08,45),11.4+k*.16+j*.25,.30,(-.6,.6)[k>1]) for j in range(3)]
if N=='puppet':
    T1,T2=3.8,6.9; q=.42
    for k in range(9): mu.add(pluck([50,57,46,53,48,55,45,52,50][k],.8,.35,.996),k*q,.6,-.2); [mu.add(pluck(m,.3,.35,.99),k*q+q/2,.17,.2) for m in([62,65,69],[62,65,70],[60,64,67],[61,64,69])[(k//2)%4]]
    seq(lambda m,d:boxm(m+12,1.2),[(74,1),(72,.5),(69,1.5),(70,.5),(72,.5),(69,1),(65,1),(69,2)],.0,q,.20,.1,T1-.1); seq(lambda m,d:bow(m,d*.95,1500),[(62,3),(60,3),(61,3)],0,q,.08,.2,T1)
    seq(lambda m,d:bow(m,d*.98,1200),[(38,3),(34,2),(33,2.4)],T1+.05,q,.24,-.1); [mu.add(pluck([62,63][k%2],.3,.4,.99),T1+.05+k*q/2,.26,.2) for k in range(14)]
    [mu.add(bass([38,45,34,41,33,38,38,38][k],.8),T2+.05+k*.44,.95) for k in range(8)]; seq(lambda m,d:brass(m,d*.9,1700),[(62,1),(65,.5),(69,1.5),(67,.5),(65,.5),(62,3)],T2+.05,.44,.13,-.1); [mu.add(hat(.05),T2+.27+k*.44,.08,.3) for k in range(7)]
    fx.add(wind(6.9),0,.65); [fx.add(paper(.09),.6+k*.571,.45,.1) for k in range(6)]; [fx.add(thud(150,.1,40),.6+k*.571,.25) for k in range(6)]
    for k in range(4): fx.add(thud(85,.2,20),T1-.1+k*.12,.8,.6-k*.1); fx.add(step(),T1-.1+k*.12,.5,.6-k*.1)
    fx.add(boom(1.7,38),T1+.32,.85); fx.add(paper(.25),T1+.55,.8,.2); fx.add(paper(.15),T1+1.5,.4,.2)
    fx.add(whoosh(.5,300,3000,.5),T2-.25,.45); fx.add(paper(.9)*.7,T2+.2,.5); fx.add(paper(.25),T2+1.4,.7,.3)
    for k in range(9): fx.add(coin(.4),T2+1.7+k*.16+.22,.20,.3)
out=rev(mu.b,*W['m'])[:int(D*SR)]+rev(fx.b,*W['f'])[:int(D*SR)]*.9; master(out,f'audio/{N}.wav',fout=.45)
db=lambda v:20*np.log10(np.sqrt((v**2).mean())+1e-9); n3=int(D/4*SR); print(N,'музыка/эффекты по четвертям:',' '.join('%.0f/%.0f'%(db(mu.b[i*n3:(i+1)*n3]),db(fx.b[i*n3:(i+1)*n3])) for i in range(4)))

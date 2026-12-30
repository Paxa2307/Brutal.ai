import sys; sys.path.insert(0,'.'); from synth import *
D=14; dr=Mix(D); mu=Mix(D); fx=Mix(D); ks=[]
B=.5 # 120 bpm
K=kick(.4,190,47,.5,2.6)
for i in range(28):
    t=i*B
    if t in(1.0,1.5,2.0) or 13<=t: continue
    if t>=12.75: continue
    dr.add(K,t,.95); ks.append(t)
    if i%2==1 and t>=3: dr.add(clap(),t,.5); dr.add(snare(.2,170),t,.28)
for i in range(112):
    t=i*B/4
    if 3<=t<12.25: dr.add(hat(.035 if i%4 else .05,8500),t,.13+.10*(i%4==2),.3*np.sin(i)); 
    if 6<=t<12.25 and i%4==2: dr.add(hat(.16,7000),t,.16)
# бас: грязный, офф-бит
bl=['E1','E1','G1','E1','E1','D1','E1','B0']
def acid(m,d,f0=2600):
    t=T(d); x=saw(hz(m),t)*.7+sq(hz(m)*1.005,t)*.4; y=sweep_lp(x,f0,160); return np.tanh(y*3.2)*np.interp(t,[0,.004,d-.03,d],[0,1,.8,0])
for i in range(int(12.25/.25)):
    t=i*.25
    if t<3 or (i%4==0): 
        if t>=1: continue
    m=n(bl[(i//2)%8])+(12 if i%8 in(3,6) else 0); mu.add(acid(m,.22,900+2600*min(1,max(0,(t-3)/8))),t,.5)
for t,c in((0,'E'),(3,'E'),(6,'G'),(8.5,'A'),(10.5,'E'),(12.25,'E')):
    x=sum(ssaw(hz(n(c+o)),T(.5),5,.012) for o in('2','3','4')); mu.add(lp(x*np.exp(-T(.5)*7),3500),t,.42)
for i,t in enumerate((10.5,10.75,11,11.25,11.5)): fx.add(boom(.5,60+i*5),t+.08,.55); fx.add(clap(.2),t+.08,.4); mu.add(lp(ssaw(hz(n('E3')+[0,3,5,7,12][i]),T(.3),5,.01)*np.exp(-T(.3)*9),3500),t+.08,.5)
# лента: шелест + стоп
for k in range(24):
    t=1+1.18*(k/24)**.9; fx.add(bp(noise(.03),1500,6000)*np.exp(-T(.03)*90),t,.35)
tt=T(1.18); fx.add(sq(1,np.cumsum(np.interp(tt,[0,1,1.18],[70,150,60]))/SR)*.2*lp(noise(1.18),4000),1,.6)
fx.add(boom(.9,55),2.2,.9); fx.add(clap(.3),2.2,.7); fx.add(bp(noise(.35),300,2500)*np.exp(-T(.35)*12),2.18,.5)
for t in(3,3.5,4): fx.add(whoosh(.28,300,5000,.85),t+.28,.4); fx.add(bell(n('E5')+[7,3,0][int((t-3)*2)],.4,(1,2),(1,.4)),t,.25)
for i in range(7): fx.add(whoosh(.18,400,3000),4.5+i*.045,.10)
fx.add(riser(.5,300,1800),5.5,.4)
fx.add(whoosh(1.0,150,3500,.5),7.4,.35); fx.add(riser(.75,200,1600),7.75,.4)
for i in range(6):
    stp=8.5+.42+i*.17
    for k in range(int((stp-8.5)/.055)): fx.add(tri(1400+i*60,T(.012))*np.exp(-T(.012)*200),8.5+k*.055,.10)
    fx.add(boom(.22,95),stp,.5); fx.add(bell(n('E5')+[0,3,5,7,10,12][i],.5),stp,.24)
fx.add(whoosh(.35,300,4000,.7),9.7,.3)
fx.add(boom(2.2,40),12.25,1.); fx.add(bell(n('B5'),.9),12.78,.25); fx.add(bell(n('E6'),1.1),12.9,.28)
for k in range(20): fx.add(hp(noise(.015),2500)*np.exp(-T(.015)*150),12.9+k*.035,.16)
mu.duck(ks,.75,.2); x=dr.b+mu.b*.8+rev(fx.b,1.1,.18); master(x,'audio/typo.wav',drive=1.7,fout=.5)

import sys; sys.path.insert(0,'.'); from synth import *
D=14; m=Mix(D); v=Mix(D); h=Mix(D); t=T(D)
on=np.ones(len(t)); 
for a,b in((8.6,9.35),(9.95,99)): on[(t>=a)&(t<b)]=0
on=lp(on,60,1)
hum=(.5*np.sin(2*np.pi*100*t)+.3*np.sin(2*np.pi*200*t+1)+.22*np.sign(np.sin(2*np.pi*100*t))*.5+.12*np.sin(2*np.pi*400*t)); hum=bp(hum,90,3000)+hp(noise(D),5000)*.05*(.6+.4*np.sign(np.sin(2*np.pi*100*t)))
h.add(hum*on*(1+.25*np.sin(2*np.pi*.7*t)),0,.13)
room=lp(noise(D),260); h.add(room,0,.20)
dr=sum(np.sin(2*np.pi*f*t+.8*np.sin(2*np.pi*.13*t+f)) for f in(36.7,38.9,55,58.3))*np.interp(t,[0,5,8.5,10.5,11.3,11.4],[.02,.14,.35,.5,.7,0]); h.add(dr,0,.45)
hi=sum(np.sin(2*np.pi*(f+f*.02*np.interp(t,[6,11],[0,1]))*t) for f in(1244,1318,1396))*np.interp(t,[6.3,8.3,8.6,9.3,9.4,9.9,9.95],[0,.10,.03,.03,.22,.28,.05]); h.add(hi,0,.10)
k=0
while (k+.5)/1.75<7.4:
    a=(k+.5)/1.75; s=lp(noise(.16),700)*np.exp(-T(.16)*28)+.5*np.sin(2*np.pi*70*T(.16))*np.exp(-T(.16)*32); m.add(s,a,.75*(1 if a<6.4 else .6),(-.2 if k%2 else .2)); m.add(bp(noise(.09),1500,5000)*np.exp(-T(.09)*40),a+.05,.08); k+=1
def breath(t0,d,g,hiF): m.add(bp(noise(d),500,hiF)*np.hanning(int(d*SR))**1.3,t0,g)
for a,d,g in((5.2,.5,.07),(5.9,.6,.07),(7.7,.32,.14),(8.05,.4,.15),(8.75,.28,.22),(9.08,.26,.22),(9.5,.22,.25),(9.75,.2,.25),(10.02,.22,.28),(10.3,.2,.28)): breath(a,d,g,2600)
for a in(8.6,9.95): m.add(boom(.7,70),a,.8); m.add(bp(noise(.12),1200,6000)*np.exp(-T(.12)*50),a,.6); 
m.add(bp(noise(.2),2500,8000)*np.exp(-T(.2)*20)*np.sign(np.sin(2*np.pi*50*T(.2))),9.33,.5); m.add(boom(1,46),9.36,.9)
# шаги существа в темноте — быстрые и тяжёлые
for a in(10.12,10.24,10.35,10.45,10.54): m.add(boom(.18,60),a,.55)
# крик
d=.78; tt=T(d); f0=np.interp(tt,[0,.05,.4,d],[380,920,1050,700])*(1+.06*np.sin(2*np.pi*37*tt)+.03*lp(noise(d),90)*8); ph=np.cumsum(f0)/SR; sc=np.tanh(3*(saw(1,ph)+.8*saw(1.47,ph)+.7*saw(.5,ph)+.8*noise(d))); sc=bp(sc,300,6500); m.add(sc*np.interp(tt,[0,.01,d],[1,1,.9]),10.6,.55); m.add(boom(1.2,38),10.6,1.1)
# обрыв плёнки + белый шум
m.add(hp(noise(.5),800)*np.interp(T(.5),[0,.02,.12,.5],[1,.8,.22,.05]),11.36,.45); m.add(np.sin(2*np.pi*np.cumsum(np.interp(T(.4),[0,.4],[900,60]))/SR)*.5,11.36,.35)
h.add(hp(noise(D),2500)*np.interp(t,[0,.05,11.4,11.5,14],[.5,.5,.5,.9,.9]),0,.028)
for s,a,g in(("Запись номер четыре.",.5,.8),("Я хожу здесь уже шестой день.",2.35,.8),("Коридор не заканчивается.",5.0,.75),("Стой. Там кто-то есть.",7.15,.7),("Теперь он знает, что ты смотришь.",12.0,.9)):
    x=say(s,'aleksandr-hq',112 if a<12 else 88,86 if a<12 else 62); x=bp(x,350,3000,3); x=np.tanh(x/np.abs(x).max()*2.6)*.6; x=x*(1+.12*lp(noise(len(x)/SR+.01)[:len(x)],12)*10); v.add(x,a,g); print(s,a,round(len(x)/SR,2))
x=rev(m.b,1.6,.3,3500)+h.b+rev(v.b,.7,.14); 
# «плавание» плёнки
idx=np.arange(len(x))+SR*.0011*np.sin(2*np.pi*.9*np.arange(len(x))/SR)+SR*.0003*np.sin(2*np.pi*6.3*np.arange(len(x))/SR); x=np.stack([np.interp(idx,np.arange(len(x)),x[:,c]) for c in(0,1)],1)
x=lp(x,8500); master(x,'audio/horror.wav',drive=1.5,fout=.15)

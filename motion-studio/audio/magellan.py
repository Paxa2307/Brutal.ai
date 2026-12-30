import sys; sys.path.insert(0,'.'); from synth import *
D=21; m=Mix(D); w=Mix(D); t=T(D)
sea=lp(bp(noise(D),150,1400),1200)*(.5+.5*np.sin(2*np.pi*t/4.2-1))*np.interp(t,[0,1,18,21],[.3,1,.8,.3]); w.add(sea,0,.13)
# 6/8, дорийский лад; лютня + басовый бурдон + рамочный барабан
e8=.2; bars=[('D','D3 A3 D4 F4 A4 D5'),('D','D3 A3 D4 F4 A4 D5'),('C','C3 G3 C4 E4 G4 C5'),('D','D3 A3 D4 F4 A4 E5'),('Bb','Bb2 F3 Bb3 D4 F4 Bb4'),('C','C3 G3 C4 E4 G4 C5'),('Am','A2 E3 A3 C4 E4 A4'),('D','D3 A3 D4 F4 A4 D5')]
mel='D5:2 E5 F5:2 E5 D5:3 A4:3 C5:2 D5 E5:2 G5 F5:2 E5 D5:3 D5:2 F5 Bb5:3 G5:2 E5 C5:3 E5:2 C5 A4:3 D5:6'.split()
def melody(t0,g,o=0,end=99):
    a=t0
    for k in mel:
        q,_,l=k.partition(':'); l=int(l or 1)
        if a<end:
            m.add(pluck(n(q)+o,1.3,.9,.9975),a,g,.15)
            if l>2: 
                for z in range(1,l): m.add(pluck(n(q)+o,.4,.7),a+z*e8/1.0,g*.35,.25)
        a+=l*e8
tt=.2;i=0
while tt<20.2:
    c=bars[i%8][1].split(); quiet=11.75<=tt<13.8
    for k in range(6):
        a=tt+k*e8
        if a<20.0 and not(quiet and k%3): m.add(pluck(n(c[[0,2,3,1,4,3][k]]),1.6,.6,.997),a,.26*(.55 if quiet else 1),-.3)
    if not quiet and tt<19.6 and tt>1:
        m.add(kick(.5,95,58,.1,1.2),tt,.5); m.add(kick(.3,130,80,.1,1),tt+3*e8,.24); 
        for k in(2,4,5): m.add(bp(noise(.05),700,3000)*np.exp(-T(.05)*70),tt+k*e8,.09,.4)
    w.add(pad([n(c[0]),n(c[1])],1.2,700,.2,.4,.006),tt,.16); tt+=1.2;i+=1
melody(1.4,.42,0,11.4); melody(14.0,.42,0,20); melody(14.0,.18,12,18.6)
# шторм
st=lp(noise(2.6),700)*np.interp(T(2.6),[0,.6,1.9,2.6],[0,1,1,0]); w.add(st,2.9,.75); th=lp(noise(2.2),160)*np.exp(-T(2.2)*1.7); w.add(th,3.85,2.4)
for a in(3.9,6.0,12.9,14.95): m.add(boom(1.5,48),a,.55); m.add(bp(noise(.5),200,1400)*np.exp(-T(.5)*9),a,.35)
# гибель Магеллана: колокол
for a,g in((11.85,.5),(12.85,.4)): m.add(bell(n('D3'),3.5,(1,2.02,2.76,4.1,5.4),(1,.6,.45,.3,.2)),a,g)
w.add(whoosh(.9,200,2500),18.35,.2)
for k,q in enumerate(['D3','A3','D4','F#4','A4','D5','F#5']): m.add(pluck(n(q),3,.8,.998),19.25+k*.045,.36)
m.add(bell(n('D4'),2.5),19.25,.2)
x=rev(m.b,2.0,.28,5000)+rev(w.b,1.5,.15); master(x,'audio/magellan.wav',fout=1.2)

import sys,json; sys.path.insert(0,'.'); from synth import *
L=[("Сколько весит облако?",.45),("Кажется, что оно легче пуха.",.35),("Но обычное облако весит пятьсот тонн.",.55),("Это сто слонов!",.75),("Почему же они не падают?",.45),("Вода в облаке разбита на несметное число крошечных капель.",.35),("А тёплый воздух снизу держит их, как ладонь.",.45),("Но стоит каплям слипнуться...",.45),("и слоны летят вниз. Мы называем это дождём.",1.9)]
t=.7; J=[]; V=[]
for s,g in L:
    x=say(s,'aleksandr-hq',118,103); x=x[np.abs(x).cumsum()>.01]; e=np.where(np.abs(x)>.01)[0][-1]+800; x=x[:e]; d=len(x)/SR
    w=s.split(); c=np.cumsum([0]+[len(k)+1.6 for k in w]); J.append(dict(t=round(t,3),d=round(d,3),w=[[k,round(t+d*c[i]/c[-1],3)] for i,k in enumerate(w)])); V.append((t,x)); t+=d+g
D=round(t,1); json.dump(dict(dur=D,lines=J),open('audio/cloud.json','w'),ensure_ascii=False); print(D,[(j['t'],j['d']) for j in J])
S=[j['t'] for j in J]; E=[j['t']+j['d'] for j in J]
m=Mix(D); f=Mix(D); v=Mix(D)
for a,x in V:
    x=hp(x,90); x=x/np.abs(x).max(); x=np.tanh(x*1.8)*.75; v.add(x,a,1.0)
# музыка: маримба + бас + щелчки, 112 bpm
b=60/112; cs=[['F3','A3','C4','E4'],['D3','F3','A3','C4'],['Bb2','D3','F3','A3'],['C3','E3','G3','Bb3']]
i=0;t=0
while t<D-1.6:
    c=cs[(i//8)%4]; dark=S[4]-.2<t<S[5]-.1 or S[7]<t<S[8]-.05
    if not dark:
        m.add(bell(n(c[[0,2,3,1,2,3,1,2][i%8]])+12,.7,(1,3.9),(1,.25)),t,.17,np.sin(i)*.4)
        if i%4==0: tt=T(b*1.6); m.add(np.sin(2*np.pi*hz(n(c[0])-12)*tt)*np.exp(-tt*2.4),t,.36)
        if i%8==0: m.add(pad([n(q) for q in c],8*b/2,1300,.3,.6),t,.14)
        if t>S[2]: f.add(kick(.2,120,55,.1),t,.22*(i%4==0)); f.add(hat(.03,8000),t,.05*(i%2)); f.add(clap(.12),t,.07*(i%4==2))
    elif i%4==0: m.add(pluck(n(c[0]),.5,.4,.99),t,.25)
    i+=1;t+=b/2
def pop(t,a=500,z=1200,g=.2,d=.1): tt=T(d); f.add(np.sin(2*np.pi*np.cumsum(np.linspace(a,z,len(tt)))/SR)*np.exp(-tt*18),t,g,R.uniform(-.5,.5))
pop(.25,300,900); pop(S[1]-.1); f.add(whoosh(.5,300,2500),S[1]-.35,.16); f.add(whoosh(.5,300,2500),S[2]-.4,.18)
f.add(boom(.9,55),S[2]+.75,.7); f.add(bell(n('F4'),.8,(1,2.7,4.9),(1,.6,.3)),S[2]+.75,.12)
for k in range(24): f.add(tri(900+k*30,T(.012)),S[2]+.75+k*.045,.10)
for k in range(30): pop(S[3]+.05+k*.032,280+k*14,520+k*20,.13,.07)
for k in range(4): pop(S[4]+.25+k*.25,700,500,.10)
f.add(whoosh(1.0,200,4000,.8),S[5]-.65,.35)
for k in range(26): pop(S[5]+.2+k*.12,900+R.random()*900,1600+R.random()*900,.07,.05)
f.add(whoosh(1.2,150,900,.5),S[6]+.1,.30); f.add(whoosh(.7,300,2500),S[6]-.4,.2)
for k in range(9): pop(S[7]+.1+k*.17,700-k*50,350-k*20,.24,.12)
f.add(boom(1.2,44),S[8]-.05,.8); ff=np.interp(T(1.3),[0,1.3],[1500,300]); f.add(np.sin(2*np.pi*np.cumsum(ff)/SR)*np.hanning(int(1.3*SR)),S[8],.13)
r=bp(noise(D-S[8]),900,7000)*np.interp(T(D-S[8]),[0,.8,99],[0,1,1]); f.add(r,S[8],.10)
for k in range(3): x=boom(.4,70); f.add(x,S[8]+1.4+k*.35,.35)
for k,q in enumerate(('F4','A4','C5','F5')): m.add(bell(n(q)+12,1.6),D-1.75+k*.09,.2)
env=np.abs(v.b).max(1); from scipy.ndimage import maximum_filter1d,uniform_filter1d
g=1-.55*np.clip(uniform_filter1d(maximum_filter1d(env,9600),9600)*2.2,0,1)
x=(rev(m.b,1.4,.2)+rev(f.b,.9,.1))*g[:,None]+rev(v.b,.5,.05)*1.05; master(x,'audio/cloud.wav',fout=.6)

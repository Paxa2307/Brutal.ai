import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
SR=48000
R=np.random.default_rng(7)
def T(d): return np.arange(int(d*SR))/SR
def hz(m): return 440*2**((m-69)/12)
NN={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def n(s):
    k=NN[s[0]];i=1
    if s[1]=='#':k+=1;i=2
    elif s[1]=='b':k-=1;i=2
    return 12*(int(s[i:])+1)+k
def flt(x,kind,fc,o=2):
    fc=np.clip(np.array(fc,float)/(SR/2),1e-4,.99); return sosfilt(butter(o,fc,kind,output='sos'),x,axis=0)
lp=lambda x,f,o=2:flt(x,'low',f,o); hp=lambda x,f,o=2:flt(x,'high',f,o); bp=lambda x,a,b,o=2:flt(x,'band',[a,b],o)
def sweep_lp(x,f0,f1,blocks=64):
    # меняющийся фильтр однополюсный x2
    f=np.geomspace(f0,f1,len(x)); a=1-np.exp(-2*np.pi*f/SR); y=np.empty_like(x)
    import itertools
    s1=s2=0.
    xl=x.tolist(); al=a.tolist(); out=[0.]*len(xl)
    for i in range(len(xl)):
        s1+=al[i]*(xl[i]-s1); s2+=al[i]*(s1-s2); out[i]=s2
    return np.array(out)
def adsr(d,a=.005,dc=.1,s=.6,r=.1):
    t=T(d+r); e=np.interp(t,[0,a,a+dc,max(d,a+dc+1e-4),max(d,a+dc+1e-4)+r],[0,1,s,s,0]); return e
def saw(f,t,ph=0): 
    p=(f*t+ph)%1; return 2*p-1
def ssaw(f,t,v=5,det=.008):
    return sum(saw(f*(1+det*(i-(v-1)/2)/(v/2)),t,R.random()) for i in range(v))/v**.5
def sq(f,t,w=.5): return np.where((f*t)%1<w,1.,-1.)
def tri(f,t): return 2*np.abs(saw(f,t))-1
def noise(d): return R.uniform(-1,1,int(d*SR))
def kick(d=.35,f0=150,f1=45,click=.4,drive=1.6):
    t=T(d); f=f1+(f0-f1)*np.exp(-t*32); x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*9); x[:200]+=click*noise(200/SR+1e-6)[:200]*np.linspace(1,0,200); return np.tanh(x*drive)
def snare(d=.22,tone=190): t=T(d); return (.5*np.sin(2*np.pi*tone*t)*np.exp(-t*28)+hp(noise(d),1400)*np.exp(-t*20))*.8
def clap(d=.25):
    t=T(d); e=sum(np.where(t>=o,np.exp(-(t-o)*(90 if o<.02 else 18)),0) for o in(0,.009,.018,.027)); return bp(noise(d),900,4500)*e
def hat(d=.05,f=7500): t=T(d); return hp(noise(d),f,4)*np.exp(-t*(3.5/d))
def pluck(m,d=1.,br=.5,damp=.996):
    f=hz(m);N=max(2,int(SR/f)); b=lp(noise(N/SR+1e-5)[:N],2000+9000*br,1); out=np.empty(int(d*SR)); 
    y=b.copy(); i=0
    while i<len(out):
        k=min(N,len(out)-i); out[i:i+k]=y[:k]; y=damp*.5*(y+np.roll(y,1)); i+=N
    return out*np.minimum(1,(len(out)-np.arange(len(out)))/600)/ (np.abs(out).max()+1e-9)
def bell(m,d=1.5,k=(1,2.76,5.4,8.93),a=(1,.45,.25,.12)):
    t=T(d);f=hz(m);return sum(ai*np.sin(2*np.pi*f*ki*t)*np.exp(-t*(2.5+1.6*ki)/d*1.2) for ki,ai in zip(k,a))*np.minimum(1,t*600)
def ep(m,d=1.2): # электропиано
    t=T(d);f=hz(m); return np.sin(2*np.pi*f*t+1.3*np.exp(-t*4)*np.sin(2*np.pi*f*t)+.35*np.exp(-t*14)*np.sin(2*np.pi*f*14*t))*np.exp(-t*2.2)*np.minimum(1,t*300)*np.minimum(1,(d-t)*40)
def piano(m,d=2.):
    t=T(d);f=hz(m);x=sum(np.sin(2*np.pi*f*k*(1+.0004*k*k)*t)*np.exp(-t*(1.2+.55*k))/k**1.25 for k in range(1,11) if f*k<18000); return x*np.minimum(1,t*500)*np.minimum(1,(d-t)*25)
def pad(ms,d,cut=1800,a=.6,r=.8,det=.012):
    t=T(d+r);x=sum(ssaw(hz(m),t,5,det) for m in ms)/len(ms)**.5; e=np.interp(t,[0,a,d,d+r],[0,1,1,0]); return lp(x*e,cut)
def whoosh(d=.6,f0=300,f1=5000,peak=.65):
    x=noise(d);t=T(d)/d; f=np.where(t<peak,f0*(f1/f0)**(t/peak),f1*(f0/f1)**((t-peak)/(1-peak))); 
    y=np.zeros(len(x)); B=512; # полосовой через STFT
    from scipy.signal import stft,istft
    ff,tt,Z=stft(x,SR,nperseg=1024); fc=np.interp(tt,T(d),f); G=np.exp(-((np.log(ff[:,None]+1)-np.log(fc[None]+1))**2)/.35); _,y=istft(Z*G,SR,nperseg=1024); y=np.resize(y,len(x))
    e=np.where(t<peak,(t/peak)**2.2,((1-t)/(1-peak))**1.6); y=y*e; return y/(np.abs(y).max()+1e-9)
def riser(d=2,f0=200,f1=1600): t=T(d)/d; f=f0*(f1/f0)**t; return (lp(saw(1,np.cumsum(f)/SR),4000)*.4+hp(noise(d),2500)*.4)*t**2.2
def boom(d=2.5,f=42): t=T(d); return np.tanh(2.2*np.sin(2*np.pi*(f*t+18*(1-np.exp(-t*9))/9))*np.exp(-t*2.2))+lp(noise(d),300)*np.exp(-t*5)*.8
def rev(x,d=2.2,wet=.3,lpf=6000,pre=.015):
    # x моно/стерео -> стерео
    if x.ndim==1:x=np.stack([x,x],1)
    m=int(d*SR); t=np.arange(m)/SR; g=np.random.default_rng(3)
    out=[]
    for c in(0,1):
        ir=lp(g.normal(size=m)*np.exp(-t*6.9/d),lpf,1); ir=np.concatenate([np.zeros(int(pre*SR)),ir]); ir/=np.sqrt((ir**2).sum()); out.append(fftconvolve(x[:,c],ir)[:len(x)])
    return x*(1-wet*.4)+np.stack(out,1)*wet
class Mix:
    def __init__(s,d): s.d=d; s.b=np.zeros((int(d*SR),2)); 
    def add(s,x,t,g=1.,pan=0.):
        i=int(round(t*SR)); 
        if i>=len(s.b) or i+len(x)<=0: return s
        if i<0: x=x[-i:]; i=0
        x=x[:len(s.b)-i]
        if x.ndim==1: x=np.stack([x*np.cos((pan+1)*np.pi/4),x*np.sin((pan+1)*np.pi/4)],1)*1.2
        s.b[i:i+len(x)]+=x*g; return s
    def duck(s,times,amt=.6,rel=.25):
        g=np.ones(len(s.b)); 
        for t in times:
            i=int(t*SR); k=int(rel*SR); 
            if i<len(g): seg=g[i:i+k]; g[i:i+k]=np.minimum(seg,(1-amt)+amt*(np.arange(len(seg))/k)**1.2)
        s.b*=g[:,None]; return s
def master(x,path,peak=.9,drive=1.15,fin=.0,fout=.25,lufs=-14.5):
    x=hp(x,28); 
    r=np.sqrt((x**2).mean())+1e-9
    x=x/r*10**(-17/20)
    # лимитер
    e=np.abs(x).max(1); from scipy.ndimage import maximum_filter1d,uniform_filter1d
    g=np.minimum(1,.85/np.maximum(maximum_filter1d(e,960),1e-6)); g=uniform_filter1d(g,960); x=x*g[:,None]
    x=np.tanh(x*drive)/np.tanh(drive); x*=peak/max(np.abs(x).max(),1e-9)
    N=len(x)
    if fin: k=int(fin*SR); x[:k]*=np.linspace(0,1,k)[:,None]
    if fout: k=int(fout*SR); x[-k:]*=np.linspace(1,0,k)[:,None]**1.5
    wavfile.write(path,SR,(x*32767).astype(np.int16)); print(path,N/SR,'rms',20*np.log10(np.sqrt((x**2).mean())))
def say(text,voice='aleksandr-hq',rate=100,pitch=100):
    import subprocess,tempfile,os
    from scipy.signal import resample_poly
    f=tempfile.mktemp('.wav'); subprocess.run(['RHVoice-test','-p',voice,'-r',str(rate),'-t',str(pitch),'-o',f],input=text.encode(),check=True); sr,x=wavfile.read(f); os.remove(f)
    return resample_poly(x/32768,SR,sr)

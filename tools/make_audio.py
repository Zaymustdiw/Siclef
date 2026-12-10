"""Generates the Siclef soundtrack: four long stereo tracks, 44.1 kHz 16-bit WAV. Run: python3 tools/make_audio.py"""
import numpy as np, wave, sys, pathlib
from scipy.signal import fftconvolve
SR=44100; out=pathlib.Path(__file__).resolve().parent.parent/"web/audio"; out.mkdir(exist_ok=True)
def hz(n): return 440*2**((n-69)/12)
def env(n,a,r,sr=SR):
    e=np.ones(n); a=min(int(a*sr),n//2); r=min(int(r*sr),n//2)
    e[:a]=np.linspace(0,1,a); e[n-r:]=np.linspace(1,0,r); return e
class Mix:
    def __init__(s,sec): s.n=int(sec*SR); s.L=np.zeros(s.n,np.float32); s.R=np.zeros(s.n,np.float32)
    def add(s,t,x,pan=0.0,g=1.0):
        i=int(t*SR); 
        if i>=s.n: return
        x=x[:s.n-i]; l=np.cos((pan+1)*np.pi/4); r=np.sin((pan+1)*np.pi/4)
        s.L[i:i+len(x)]+=x*l*g; s.R[i:i+len(x)]+=x*r*g
def tt(d): return np.arange(int(d*SR))/SR
def pad(f,d,rng):
    t=tt(d); x=np.zeros_like(t)
    for det in (-.004,0,.004):
        for h,a in ((1,1),(2,.4),(3,.2),(4,.1)): x+=a*np.sin(2*np.pi*f*h*(1+det)*t+rng.random()*6.28)
    x*=1+.15*np.sin(2*np.pi*.2*t); return x*env(len(t),d*.35,d*.45)*.12
def pluck(f,d,rng,bright=1.0):
    t=tt(d); x=np.zeros_like(t)
    for h in range(1,7): x+=np.sin(2*np.pi*f*h*t)/h**(1.3/bright)*np.exp(-t*(2.5+h*1.2))
    return x*np.minimum(1,t*200)*.3
def rhodes(f,d,rng):
    t=tt(d); x=np.sin(2*np.pi*f*t)*np.exp(-t*1.6)+.5*np.sin(2*np.pi*f*2*t)*np.exp(-t*3)+.25*np.sin(2*np.pi*f*4.01*t)*np.exp(-t*8)
    return x*(1+.08*np.sin(2*np.pi*5*t))*np.minimum(1,t*120)*.28
def bass(f,d):
    t=tt(d); return (np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*2*f*t))*env(len(t),.01,min(.15,d/2))*.35
def flute(f,d,rng):
    t=tt(d); vib=np.sin(2*np.pi*5.2*t)*.004*np.minimum(1,t*2)
    x=np.sin(2*np.pi*f*(t+vib*t*0+vib))+.15*np.sin(4*np.pi*f*t)+.04*rng.standard_normal(len(t))*np.minimum(1,t*10)
    return x*env(len(t),.08,.2)*.22
def kick(): t=tt(.35); return np.sin(2*np.pi*(50+90*np.exp(-t*30))*t)*np.exp(-t*9)*.6
def hat(rng,d=.06): t=tt(d); n=rng.standard_normal(len(t)); n=np.diff(n,prepend=0); return n*np.exp(-t*70)*.14
def thump(rng): t=tt(.4); return (np.sin(2*np.pi*(70+30*np.exp(-t*20))*t)*.7+.1*rng.standard_normal(len(t)))*np.exp(-t*8)*.45
def saw_arp(f,d): 
    t=tt(d); x=2*((f*t)%1)-1; k=np.ones(40)/40; x=np.convolve(x,k,'same'); return x*np.exp(-t*6)*np.minimum(1,t*300)*.2
def reverb(m,sec,wet,seed=1):
    rng=np.random.default_rng(seed); n=int(sec*SR); ir=rng.standard_normal((2,n))*np.exp(-np.arange(n)/SR*(5/sec))
    for c,arr in enumerate((m.L,m.R)):
        w=fftconvolve(arr,ir[c],mode="full")[:m.n]; w/=np.abs(w).max()+1e-9; arr[:]=arr*(1-wet)+w*np.abs(arr).max()*wet
def save(m,name,sec):
    st=np.stack([m.L,m.R],1); st/=np.abs(st).max()+1e-9; st*=.82
    f=int(2*SR); st[:f]*=np.linspace(0,1,f)[:,None]; st[-f:]*=np.linspace(1,0,f)[:,None]
    pcm=(st*32767).astype(np.int16)
    with wave.open(str(out/name),"wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
    print(name,round(pcm.nbytes/1e6,1),"MB",flush=True)
def chord(root,kind): return [root+i for i in {"maj7":(0,4,7,11),"m7":(0,3,7,10),"m9":(0,3,7,10,14),"maj9":(0,4,7,11,14),"13":(0,4,7,10,14),"sus":(0,2,7,12),"min":(0,3,7),"maj":(0,4,7)}[kind]]
SEC=150
def menu():
    rng=np.random.default_rng(1); m=Mix(SEC); prog=[(60,"maj7"),(57,"m7"),(65,"maj9"),(67,"13")]; bar=60/72*4
    for k in range(int(SEC/bar)+1):
        r,kd=prog[k%4]
        for n in chord(r,kd): m.add(k*bar,pad(hz(n-12),bar*1.25,rng),rng.uniform(-.6,.6))
        for j in range(8):
            if rng.random()<.6: m.add(k*bar+j*bar/8,pluck(hz(rng.choice([72,74,76,79,81,84,86])),2.5,rng,1.2),rng.uniform(-.8,.8),.7)
        m.add(k*bar,bass(hz(r-24),bar*.9))
    reverb(m,2.8,.45,1); save(m,"menu.wav",SEC)
def modern():
    rng=np.random.default_rng(2); m=Mix(SEC); bpm=78; beat=60/bpm; prog=[(62,"m9"),(67,"13"),(60,"maj9"),(57,"m9")]; bar=beat*4
    for k in range(int(SEC/bar)+1):
        r,kd=prog[k%4]; t0=k*bar
        for i,n in enumerate(chord(r,kd)): m.add(t0+i*.012,rhodes(hz(n),bar*.95,rng),-.2+i*.1)
        m.add(t0,bass(hz(r-24),beat*1.5)); m.add(t0+beat*2.5,bass(hz(r-24+(7 if k%2 else 0)),beat*1.2))
        for b in range(4):
            if b in (0,2) or (b==3 and rng.random()<.3): m.add(t0+b*beat,kick())
            for h in (0,1): m.add(t0+b*beat+h*beat/2+(beat/6 if h else 0),hat(rng),rng.uniform(-.5,.5),.8+.4*(h==0))
        if rng.random()<.8:
            sc=[r+12+x for x in (0,3,5,7,10,12,14)]
            for j in range(rng.integers(2,5)): m.add(t0+rng.integers(0,8)*beat/2,rhodes(hz(rng.choice(sc)+12),.9,rng),rng.uniform(-.5,.5),.8)
    reverb(m,1.6,.28,2); save(m,"modern.wav",SEC)
def fantasy():
    rng=np.random.default_rng(3); m=Mix(SEC); beat=60/84; bar=beat*4; D=[62,64,65,67,69,71,72,74]
    prog=[62,60,65,57]; line=4
    for k in range(int(SEC/bar)+1):
        r=prog[k%4]; t0=k*bar
        for n in (r-12,r-5,r,r+7): m.add(t0,pad(hz(n),bar*1.3,rng),rng.uniform(-.7,.7))
        for j in range(8):
            n=r+[0,7,12,16,19,16,12,7][j]; m.add(t0+j*bar/8,pluck(hz(n+12),2.2,rng,1.4),-.5+j*.14,.8)
        if k%2==0: m.add(t0,thump(rng))
        if k%2==1 and rng.random()<.7: m.add(t0+beat*3,thump(rng),0,.7)
        if k%4>=2:
            for q in range(3):
                line=int(np.clip(line+rng.integers(-2,3),0,7)); m.add(t0+q*beat*1.3,flute(hz(D[line]+12),beat*1.6,rng),.3,1)
    reverb(m,3.4,.5,3); save(m,"fantasy.wav",SEC)
def scifi():
    rng=np.random.default_rng(4); m=Mix(SEC); bpm=100; beat=60/bpm; bar=beat*4; prog=[57,53,48,55]
    for k in range(int(SEC/bar)+1):
        r=prog[k%4]; t0=k*bar
        for n in chord(r+12,"min"): m.add(t0,pad(hz(n),bar*1.3,rng),rng.uniform(-.7,.7))
        for j in range(16):
            n=r+24+[0,7,12,7,15,12,19,12][j%8]; m.add(t0+j*beat/4,saw_arp(hz(n),.3),-.6+(j%8)*.17,.9)
        for j in (0,1.5,2,3.5): m.add(t0+j*beat,bass(hz(r-12),beat*.8))
        for b in range(4): m.add(t0+b*beat,kick(),0,.9); m.add(t0+b*beat+beat/2,hat(rng,.04),rng.uniform(-.4,.4))
    reverb(m,2.2,.35,4); save(m,"scifi.wav",SEC)
if __name__=="__main__":
    for f in (menu,modern,fantasy,scifi):
        if len(sys.argv)<2 or f.__name__ in sys.argv[1:]: f()
    import subprocess
    for n in ("menu","modern","fantasy","scifi"):
        w=out/(n+".wav")
        if w.exists(): subprocess.run(["ffmpeg","-loglevel","error","-y","-i",str(w),"-c:a","flac","-compression_level","5",str(out/(n+".flac"))],check=True); w.unlink()

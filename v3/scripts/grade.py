import numpy as np, glob, os
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
from PIL import Image, ImageFilter
def hx(h): return np.array([int(h[i:i+2],16) for i in (1,3,5)])/255
GRADES={
 'harmattan':[(0,'#1D120E'),(0.3,'#6E1C0C'),(0.55,'#C2380F'),(0.78,'#EF6A24'),(1,'#F7F1EA')],
 'haze':[(0,'#2A1810'),(0.35,'#6B4636'),(0.7,'#F4B48A'),(1,'#F7F1EA')],
 'cerulean':[(0,'#1D120E'),(0.4,'#34414F'),(0.78,'#A4BCD4'),(1,'#F7F1EA')],
 'concrete':[(0,'#0C0C0C'),(0.5,'#6E6B67'),(1,'#EEEBE6')],
}
def grade(path, g, out, maxw=1400, grain=0.055):
    im=Image.open(path).convert('RGB'); s=min(1,maxw/im.width); im=im.resize((int(im.width*s),int(im.height*s)),Image.LANCZOS)
    a=np.asarray(im).astype(float)/255; L=0.299*a[...,0]+0.587*a[...,1]+0.114*a[...,2]
    lo,hi=np.percentile(L,1),np.percentile(L,99); t=np.clip((L-lo)/(hi-lo+1e-6),0,1)
    st=GRADES[g]; o=np.zeros(a.shape)
    for (p0,c0),(p1,c1) in zip(st,st[1:]):
        m=(t>=p0)&(t<=p1); f=((t-p0)/(p1-p0))[m][:,None]; o[m]=hx(c0)*(1-f)+hx(c1)*f
    rng=np.random.default_rng(1); n=rng.normal(0,1,L.shape)
    o=o+n[...,None]*grain
    Image.fromarray((o.clip(0,1)*255).astype('uint8')).save(out,quality=82)
if __name__=='__main__':
    src=ROOT+'/assets/imagery/source/'
    for f in sorted(glob.glob(src+'*.jpg')):
        b=os.path.basename(f)[:-4]
        for g in GRADES: grade(f,g,f'{ROOT}/assets/imagery/graded/{b}-{g}.jpg')

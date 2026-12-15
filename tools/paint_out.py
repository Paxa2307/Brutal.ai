# usage: paint.py in.png out.png spec...   spec = box|lines|vlines:x0,y0,x1,y1
import cv2, numpy as np, sys
img=cv2.imread(sys.argv[1]); g=cv2.cvtColor(img,cv2.COLOR_BGR2GRAY).astype(np.int16)
med=cv2.cvtColor(cv2.medianBlur(img,9),cv2.COLOR_BGR2GRAY).astype(np.int16)
def dk(t): return ((med-g)>t).astype(np.uint8)*255
def vt(t): return cv2.morphologyEx(dk(t),cv2.MORPH_OPEN,np.ones((9,1),np.uint8))
mask=np.zeros(g.shape,np.uint8)
for s in sys.argv[3:]:
    kind,c=s.split(':'); x0,y0,x1,y1=map(int,c.split(','))
    kind,_,t=kind.partition('@'); t=int(t or 10)
    src={'box':lambda t:np.full(g.shape,255,np.uint8),'lines':dk,'vlines':vt}[kind](t)
    mask[y0:y1,x0:x1]|=src[y0:y1,x0:x1]
mask=cv2.dilate(mask,np.ones((3,3),np.uint8))
cv2.imwrite(sys.argv[2],cv2.inpaint(img,mask,3,cv2.INPAINT_NS))

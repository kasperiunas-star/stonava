from PIL import Image,ImageDraw,ImageFilter,ImageOps
from pathlib import Path
import numpy as np, cv2, shutil, json
p=Path(__file__).resolve().parents[1]; a=p/'public/stonava'; r=Image.open(p/'references/approved-logo-crop.png').convert('RGB'); W,H=r.size; rgb=np.asarray(r).astype(float)
# Pixel masks registered to approved artwork. Coordinates are native reference pixels.
polys={
 'upper':[(18,76),(109,28),(197,76),(197,119),(109,74),(52,104),(18,87)],
 'middle':[(18,87),(109,133),(170,164),(135,190),(18,133)],
 'bronze':[(52,104),(90,85),(109,98),(197,145),(197,178),(170,164),(109,133)],
 'lower':[(18,159),(109,205),(135,190),(170,164),(197,178),(197,200),(109,249),(18,201)]}
S=4
masks={}
for k,points in polys.items():
 m=Image.new('L',(W*S,H*S)); ImageDraw.Draw(m).polygon([(x*S,y*S) for x,y in points],fill=255); masks[k]=np.asarray(m.resize((W,H),Image.Resampling.LANCZOS)).astype(float)/255
# union masks; assign shared seams to one piece without duplicate translucent edge
union=np.clip(sum(masks.values()),0,1)
# Use a partition with soft silhouette edges, opaque internal seams. Lower layer behind others.
order=['lower','bronze','middle','upper']
# masks combine approximately without gaps; final original symbol from union.
def rgba(mask,colors=rgb):
 return Image.fromarray(np.dstack((np.clip(colors,0,255).astype('uint8'),np.round(np.clip(mask,0,1)*255).astype('uint8'))),'RGBA')
for k in order:
 rgba(masks[k]).save(a/'logo'/f'part-{k}.png')
symbol=rgba(union); symbol.save(a/'logo'/'symbol-registered.png'); symbol.crop((16,26,200,251)).save(a/'logo'/'stonava-symbol-final.png')
# Wordmark: high contrast actual letter pixels; decontaminate edge against dark background.
gray=rgb.mean(2); region=np.zeros((H,W),bool); region[100:162,258:739]=True
# matte derived from actual light letter contours, with opaque interiors
alpha=np.clip((gray-49)/90,0,1)*region
alpha[alpha<.045]=0
# suppress very small noise and keep only glyphs
binary=(alpha>.4).astype('uint8'); n,labels,stats,_=cv2.connectedComponentsWithStats(binary,8)
keep=np.zeros_like(binary)
for i in range(1,n):
 if stats[i,cv2.CC_STAT_AREA]>45: keep[labels==i]=1
keep=cv2.dilate(keep,np.ones((3,3),np.uint8),iterations=1); alpha*=keep
bg=np.array([25,25,25]); colors=np.clip((rgb-bg*(1-alpha[:,:,None]))/np.maximum(alpha[:,:,None],.01),0,255)
word=rgba(alpha,colors); word.save(a/'logo'/'wordmark-registered.png'); word.crop((258,100,739,162)).save(a/'logo'/'stonava-wordmark-final.png')
# Generate exact looking narrow divider as a separate clean alpha layer based on the observed bronze glow.
y,x=np.mgrid[0:H,0:W]; dx=x-232; dy=y-137
core=np.exp(-(dx/.95)**2)*np.exp(-(dy/48)**4)*.97
halo=np.exp(-(dx/5.5)**2-(dy/40)**2)*.38
flare=np.exp(-(dx/2.5)**2-(dy/13)**2)*.56
al=np.clip(core+halo+flare,0,1); col=np.zeros_like(rgb); col[:]=[211,132,62]; col=col*(1-core[:,:,None])+np.array([255,232,181])*core[:,:,None]
line=rgba(al,col); line.save(a/'logo'/'divider-registered.png'); line.crop((220,65,245,210)).save(a/'graphics'/'bronze-light.png')
complete=Image.new('RGBA',(W,H));
for im in [symbol,line,word]: complete=Image.alpha_composite(complete,im)
complete.save(a/'logo'/'stonava-logo-complete.png'); complete.save(a/'logo'/'stonava-logo-complete.webp',lossless=True)
# Composite of exact same separate animation layers (not a different final art asset)
assembled=Image.new('RGBA',(W,H))
for k in order: assembled=Image.alpha_composite(assembled,Image.open(a/'logo'/f'part-{k}.png'))
assembled=Image.alpha_composite(Image.alpha_composite(assembled,line),word)
assembled.save(a/'logo'/'assembled-layers.png'); assembled.save(a/'logo'/'assembled-layers.webp',lossless=True)
# SVG tracing from actual silhouettes, compound contours for glyph holes.
def svgpath(mask,offset=(0,0)):
 c,_=cv2.findContours((mask>.5).astype('uint8'),cv2.RETR_CCOMP,cv2.CHAIN_APPROX_SIMPLE)
 out=[]
 for cc in c:
  if abs(cv2.contourArea(cc))<4:continue
  pp=cv2.approxPolyDP(cc,.48,True).reshape(-1,2)
  out.append('M'+' L'.join(f'{v[0]+offset[0]},{v[1]+offset[1]}' for v in pp)+' Z')
 return ' '.join(out)
for name,fill in [('white','#f2eee7'),('black','#17191b')]:
 (a/'logo'/f'stonava-logo-{name}.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}"><path fill="{fill}" fill-rule="evenodd" d="{svgpath(union)}"/><path fill="{fill}" fill-rule="evenodd" d="{svgpath(alpha)}"/><path stroke="{fill}" stroke-width="2" d="M232 76V198"/></svg>')
# header symbol with actual extracted design, usable as standalone SVG with vector paths
(a/'logo'/'stonava-header.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}"><path fill="#d1cdc5" d="{svgpath(masks["upper"])}"/><path fill="#aaa49a" d="{svgpath(masks["middle"])}"/><path fill="#b88a55" d="{svgpath(masks["bronze"])}"/><path fill="#8b867e" d="{svgpath(masks["lower"])}"/><path fill="#f2eee7" fill-rule="evenodd" d="{svgpath(alpha)}"/><path stroke="#b88a55" stroke-width="2" d="M232 76V198"/></svg>')
(a/'logo'/'stonava-symbol.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="16 26 184 225"><path fill="#c3bdb3" d="{svgpath(masks["upper"])}"/><path fill="#a49e95" d="{svgpath(masks["middle"])}"/><path fill="#b88a55" d="{svgpath(masks["bronze"])}"/><path fill="#88847d" d="{svgpath(masks["lower"])}"/></svg>')
(a/'logo'/'stonava-wordmark.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="258 100 481 62"><path fill="currentColor" fill-rule="evenodd" d="{svgpath(alpha)}"/></svg>')

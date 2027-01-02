# Makes the pictures of the catalog out of the game's own art.
#   pip install pillow pillow-heif
#   python3 tools/catalog-art.py ../madcap-lab/Native/Art
import glob,os,re,sys
import pillow_heif
from PIL import Image,ImageEnhance,ImageOps
pillow_heif.register_heif_opener()
art=sys.argv[1].rstrip('/');out=os.path.join(os.path.dirname(__file__),'..','catalog','img');os.makedirs(out,exist_ok=True)
index={}
for root,_,files in os.walk(art):
    for f in files:
        n,e=os.path.splitext(f)
        if e in('.png','.heic','.jpg'): index.setdefault(n,os.path.join(root,f))
def load(n): return Image.open(index[n]).convert('RGBA')
def save(m,n,size=420):
    b=m.getbbox() if m.mode=='RGBA' else None
    if b: m=m.crop(b)
    m.thumbnail((size,size),Image.LANCZOS);m.save(os.path.join(out,n+'.webp'),quality=84,method=6)
def battery():
    m=load('Cellar');k=m.width/749;s=lambda *v:[round(x*k) for x in v]
    from PIL import ImageDraw
    d=ImageDraw.Draw(m);x,y,x2,y2=s(185,438,558,1250);d.rectangle((x,y,x2,y2),fill=(11,14,18,255))
    for i in range(10):
        c=load('CellGreen' if i<5 else 'CellYellow' if i<8 else 'CellRed').resize(s(355,70));m.alpha_composite(c,tuple(s(194,443+78.96*(i+.5)-40)))
    g=load('CellGem').resize(s(264,350));m.alpha_composite(g,tuple(s(236,1362)));return m
def watch():
    m=load('TreatWatch');h=load('TreatHand');k=m.height*.36/h.height;h=h.resize((round(h.width*k),round(h.height*k)))
    m.alpha_composite(h,(round(m.width*.503-h.width/2),round(m.height*.575-h.height*.86)));return m
def gold():
    m=load('Mote');a=m.getchannel('A');g=ImageOps.colorize(ImageOps.grayscale(m),'#5a2c00','#fffbd0','#ffbf1f').convert('RGBA');g.putalpha(a);return ImageEnhance.Brightness(g).enhance(1.05)
special={'battery':battery,'watch':watch,'gold':gold,'strain':lambda:load('beast_gulp_strain047'if'beast_gulp_strain047'in index else sorted(n for n in index if n.startswith('beast_gulp_strain'))[24]),
 'corked':lambda:load(sorted(n for n in index if n.startswith('beast_gulp_corked'))[20]),'snub':lambda:load('beast_nib_snub050'),'upset':lambda:load('beast_nib_upset018')}
text=open(os.path.join(out,'..','data.js'),encoding='utf8').read();names=sorted({p for p in re.findall(r"pic:'([^'/]+)'",text)}|{'GulpBlink'})
def one(n):
    if n in special: save(special[n](),n,560 if n=='battery' else 420)
    elif n in index:
        m=load(n)
        if n in('Smog','SandGlass'): m=m.crop((0,0,min(m.size),min(m.size)))
        save(m,n,760 if n.startswith(('MenuPlace','Panel')) else 420)
    else: print('missing',n)
from concurrent.futures import ThreadPoolExecutor
with ThreadPoolExecutor(4) as pool: list(pool.map(one,names))
print(len(names),'pictures')

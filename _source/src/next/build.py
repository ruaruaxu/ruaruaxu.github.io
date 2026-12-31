import sys,json,re,base64,os,io,shutil,datetime
sys.path.insert(0,'src/next'); from content import *
rd=lambda f:open('src/next/'+f).read(); J=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':'))
t=open('build/assets/coast.js').read(); COAST=re.search(r'COAST_HI=(\[.*?\]);',t,re.S).group(1)
b64=lambda f:base64.b64encode(open(f,'rb').read()).decode()
prof=dict(PROFILES); TH=os.environ.get('SITE_TH','build/pacific/th/')
nav=f'<p class="nav"><a href="#publications">Publications</a> <a href="#design">Design</a> <a href="#photographs">Photographs</a> <a href="{CV}">CV</a></p>'
for a in ALB:
    for k in a['th']:
        f=TH+k+'.webp'
        if not os.path.exists(f): im=Image.open(IMG+k+'.webp').convert('RGB'); im.thumbnail((240,240),Image.LANCZOS); im.save(f,quality=72,method=6)
RYM,LB,DB='https://rateyourmusic.com/~ruaruaxu','https://letterboxd.com/ruaruaxu/','https://www.douban.com/people/xycf/'
# plain words; some of them do something when they are pointed at (eggs.js). My lists are linked further on in the same line
# what a surprise alludes to, said while it plays (checked 2026-12-30)
NOTE={'longvac':'“When nothing goes right, take it as a vacation sent by the gods.” (Sena, Episode 2)<br>And a ball dropped from the third floor bounces all the way back. (Episode 1)','yiyi':'Yang-Yang photographs the backs of people’s heads, which they cannot see','mitty':'The longboard ride in Iceland',
'velvet':'The banana on the cover of <i>The Velvet Underground &amp; Nico</i>','nmh':'♪ <i>In the Aeroplane Over the Sea</i>','anger':'♪ A song by Oasis, on <i>(What’s the Story) Morning Glory?</i>','begin':'Don’t think that real life has yet to begin','cc':'You are welcome to borrow from this design, but not for profit. Please say where it comes from.'}
def fav(k,t): return f'<span class="fav" data-egg="{k}">{t}'+(f'<span class="note" aria-hidden="true">{NOTE[k]}</span>' if k in NOTE else '')+'</span>'
FILMS=[fav('lotr','The Lord of the Rings'),fav('yiyi','Yi Yi'),fav('mitty','The Secret Life of Walter Mitty')]
TV=fav('longvac','<span lang="ja">ロングバケーション</span>')
BANDS=[fav('blur','Blur'),fav('oasis','Oasis'),fav('radiohead','Radiohead'),fav('velvet','The Velvet Underground'),fav('cheer','<span lang="zh-Hans">陈绮贞</span>'),fav('nmh','Neutral Milk Hotel')]
ME='<img class="me" src="data:image/webp;base64,'+b64('build/assets/me.webp')+'" alt="Wenrui Xu with a camera in Siena">'
PLACES_=', '.join(f'<a href="#photographs/{x["id"]}">{esc(x["name"])}</a>' for x in ALB)
WORKS_=', '.join(f'<a href="#design/{x["id"]}">{esc(x["name"])}</a>' for x in DESIGN)
NPH=sum(len(x['ph']) for x in ALB)
MISC=[f'I love 90s alternative rock, Britpop, indie rock, and classical music, and recently I have been especially into dreampop and shoegaze. <a class="hid" href="#music"><span class="o" aria-hidden="true">[<span class="em" aria-hidden="true">🎧</span></span>My favorites<span class="o" aria-hidden="true">]</span></a> are {", ".join(BANDS[:-1])}, and {BANDS[-1]}. Here are my collections on <a class="soon" href="{RYM}">RateYourMusic<span class="note" aria-hidden="true">* To be updated soon</span></a> and <a class="soon" href="{DB}">Douban<span class="note" aria-hidden="true">* To be updated soon</span></a>.',
f'I watch 100+ movies each year. <span class="cite" tabindex="0">Movies let us live three times more lives.<span class="note"> From <i>Yi Yi</i>, Edward Yang, 2000</span></span> <a class="hid" href="#movies"><span class="o" aria-hidden="true">[<span class="em" aria-hidden="true">🎬</span></span>My life movies<span class="o" aria-hidden="true">]</span></a> are {FILMS[0]}, {FILMS[1]}, and {FILMS[2]}, and my favorite TV drama is {TV} (Long Vacation). We can talk on <a href="{LB}">Letterboxd</a> or <a href="{DB}">Douban</a>!',
f'I don’t have time to read as many books each year, but here are <a class="hid" href="#books"><span class="o" aria-hidden="true">[<span class="em" aria-hidden="true">📖</span></span>my favorite books<span class="o" aria-hidden="true">]</span></a>, and I’d love any recommendations on <a href="https://goodreads.com/ruaruaxu">Goodreads</a> or <a href="{DB}">Douban</a>!',
'<span class="egg" data-egg="tennis">I am so addicted to <span class="at">tennis</span>, and I was a member of the Tsinghua School of Architecture Tennis Team.</span> <span class="egg" data-egg="ski">I also ski and snowboard</span>, and I made two little tools that anyone can use, one to <a class="ent" href="https://wenruixu.com/tennis/"><span class="o" aria-hidden="true">[<span class="em" aria-hidden="true">🎾</span></span>find a free tennis court<span class="o" aria-hidden="true">]</span></a> and one to <a class="ent" href="https://wenruixu.com/tahoe/"><span class="o" aria-hidden="true">[<span class="em" aria-hidden="true">🎿</span></span>plan the drive to Tahoe<span class="o" aria-hidden="true">]</span></a>.',
'<span class="egg" data-egg="piano">I’ve been learning piano since I was 22 (I can play Chopin’s Waltz in A Minor now! Hope I can play Debussy’s La Fille aux Cheveux de Lin and Liszt’s Liebesträume one day!).</span> <span class="egg" data-egg="guitar">I also play <span class="at">guitar</span> and have long hoped to start a band, though it still hasn’t happened yet.</span>',
'I enjoy making plans far more than is reasonable, so I built <a class="ent" href="https://personalos.wenruixu.com/"><span class="o" aria-hidden="true">[<span class="em" aria-hidden="true">🗓️</span></span>Personal OS<span class="o" aria-hidden="true">]</span></a> to run my own time and money. Following the plans is another matter.',
'I am a <span class="egg" data-egg="spicy">“No spicy, no joy”</span> person, and my “spiritual hometown” is <span data-egg="spicy">Sichuan</span>.','My nickname is <span class="egg" data-egg="rua">ruarua</span> or <span class="egg" data-egg="rua">rua</span>.']
import io
def tidy(s):
    """Typographic housekeeping on text nodes only: curly quotes, spaces that must not break. No word is changed."""
    o=re.split(r'(<[^>]+>)',s); nb='\u00a0'
    for i in range(0,len(o),2):
        t=re.sub(r'(?<![\w.,!?])"(?=\w)','“',o[i]).replace('"','”').replace("'",'’')
        t=re.sub(r'\b(Prof\.|UC|AAG|3D|I|a|&amp;) (?=\S)',lambda m:m[1]+nb,t); t=re.sub(r'\b([A-Z][a-z]+), ([A-Z]\.)','\\1,'+nb+'\\2',t); t=re.sub(r', (20\d\d)\b',','+nb+'\\1',t)
        o[i]=re.sub(r'(vision-language|heat–air|2021–2025|A Minor|was 22)',lambda m:'<span class="nb">'+m[1].replace(' ',nb)+'</span>',t)
    return ''.join(o).strip()
def me():
    """The portrait, cropped a little closer. It is set exactly as tall as the paragraph beside it."""
    im=Image.open('build/assets/me.webp').convert('RGB').crop((150,96,868,898)); b=io.BytesIO(); im.save(b,'webp',quality=86,method=6)
    return '<img class="me" src="data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()+'" alt="Wenrui Xu with a camera in Siena">'
# the calligraphy beside the name, cut to the ink
def sign():
    im=Image.open(ROOT+'assets/img/xuyuchenfeng.jpg').convert('RGB').crop((262,16,1138,350)); im.thumbnail((480,480),Image.LANCZOS); b=io.BytesIO(); im.save(b,'webp',quality=80,method=6)
    return f'<img src="data:image/webp;base64,{base64.b64encode(b.getvalue()).decode()}" width="{im.width}" height="{im.height}" alt="Signature in Chinese calligraphy">'
def pub(x,fig='',new=False):
    t,a,v=re.match(r'<li><span class="t">(.*?)</span><br><span class="au">(.*?)</span><br>(.*)</li>',tidy(x),re.S).groups()
    v,_,l=v.partition(' <span class="ln">'); l,_,f=l.partition('</span>'); v=v.replace('<span class="v">','').replace('</span>',''); f=f.strip()
    l=re.sub(r'(</a>|</button>) (<a|<button)',r'\1, \2',l); a=', '.join(re.sub(r'(?<=\w) (?=\w)','\u00a0',n) for n in a.split(', '))
    if '<div class="fig"' in v: v,_,r=v.partition('<div class="fig"'); f='<div class="fig"'+r
    # the title leads to the paper's own page: DOI first, then arXiv; without either it stays plain text
    to=re.search(r'<a href="([^"]+)">DOI</a>',l) or re.search(r'<a href="([^"]+)">arXiv</a>',l)
    if to: t=f'<a class="ti_" href="{to[1]}">{t}</a>'
    if new: t+=' <i class="new">new!</i>'   # "new: true" in publications.yml, on the homepage only
    return f'<div class="entry{" pic" if fig else ""}"><dt>{t}</dt><dd>{a}<br>{v.strip()}{f"<br><span class=ln>{l}</span>" if l else ""}{f}</dd>{fig}</div>'
FIGS=[]; LFIGS=[]   # figures on the page, and in the full list
def shot(p,L=None,to='figure'):
    "The paper's own figure, small beside its entry; a click enlarges it."
    n='fig-'+os.path.basename(p['image'])[:-4]; w,h=Image.open(IMG+n+'.webp').size; L=FIGS if L is None else L; L.append(dict(t=curl(p['title']),i=n,w=w,h=h))
    im=Image.open(IMG+n+'.webp').convert('RGB'); im.thumbnail((460,460),Image.LANCZOS); b=io.BytesIO(); im.save(b,'webp',quality=78,method=6)
    return f'<a class="shot" href="#{to}/{len(L)}"><img width="{im.width}" height="{im.height}" alt="{html.escape(p.get("image_alt") or "Figure from the paper: "+curl(p["title"]))}" src="data:image/webp;base64,{base64.b64encode(b.getvalue()).decode()}"></a>'
lis=lambda h:re.findall(r'<li>.*?</li>',h,re.S)
def dated(L): return ''.join(re.sub(r'<li>(<time.*?</time>) <span>(.*)</span></li>',r'<dt>[\1]</dt><dd>\2</dd>',tidy(x)) for x in L)
# the last line of the page. Its date is the day of the build
TODAY=datetime.date.today()
FOOT=f'<p class="foot">© {TODAY.year} Wenrui Xu. Design and code under {fav("cc",chr(60)+"a style=white-space:nowrap href=https://github.com/ruaruaxu/ruaruaxu.github.io/blob/main/LICENSE>CC BY-NC 4.0</a>")}. Last updated {TODAY:%B} {TODAY.day}, {TODAY.year}.<br>{fav("begin",chr(60)+"span lang=zh-Hans>不要以为真正的生活还未开始。</span>")} {fav("anger","Don’t look back in anger")}.</p>'
def main():
    T=tidy; D=T(DO); k=D.index(' My methodological'); r=D.index(' My recent work'); body=re.sub('</?b>','',D[k+1:r]);
    keep=lambda h:re.sub(r'(<a [^>]*>)([^<]{1,24})(</a>)',lambda m:m[1]+m[2].replace(' ','\u00a0')+m[3],T(h)); links=' '.join(f'<a class="br" href="{h}">[{n}]</a>' for n,h in PROFILES[1:] if n not in('ORCID','ResearchGate'))
    pubs=''.join(pub(x,shot(q) if q.get('image') else '',q.get('new')) for x,q in zip(lis(MAIN),P['main'])); news=dated(NEWS[:5])
    return f'''<h1>Wenrui Xu <span lang="zh-Hans">徐文睿</span></h1>
<p class="nav"><span class="nb">wenruixu(at)outlook(dot)com<button id="tone" type="button">[Dark]</button></span> {links} <a class="br" href="{CV}"><b>[CV]</b></a></p>
<p class="sign">{sign()}</p>
<div class="hi"><p>{T(HELLO)}</p><p>{D[:k]}</p><p>{body}</p><span class="mine">{me()}</span></div>
<p>{D[r+1:]}</p>
<ul>{''.join(f'<li>{T(x)}</li>' for x in AREAS)}</ul>
<p>{T(PREV)}</p>
<p>{T(THANKS).replace('<a href="#people"','<a class="nb br" href="#people"').replace('My collaborators','[<span class="em" aria-hidden="true">💙</span>My collaborators').replace('mentors</a>','mentors]</a>').rstrip('.')}</p>
<div class="head"><h2>Selected publications</h2><p>†Equal contribution, *Corresponding author</p><a class="all br" href="#publications">[<span class="em" aria-hidden="true">📚</span>All publications]</a></div>
<dl>{pubs}</dl>
<h2>News</h2>
<dl class="news">{news}</dl>
<h2>Things I make</h2>
<p>I trained as an architect and still enjoy designing things. These are my <a class="br" href="#design">[<span class="em" aria-hidden="true">📐</span>design projects]</a> so far.</p>
<p>I also enjoy city walking and photography. Here are some <a class="br" href="#photographs">[<span class="em" aria-hidden="true">📷</span>photographs]</a> I took along the way, also on <a href="https://500px.com/p/ruaruaxu/galleries/personal-best">500px</a>.</p>
<h2>Misc</h2>
<ul>{''.join(f'<li>{T(x)}</li>' for x in MISC)}</ul>
<p class="psst"><b><span class="em" aria-hidden="true">💻</span> Psst, you missed a lot!</b><br>Open this page on a computer and drag the ocean.</p>
{FOOT}'''
# A design variant may replace page.css, main.py (its own main()) and add extra.js: python3 src/next/build.py <key>
KEY_=sys.argv[1] if len(sys.argv)>1 and not sys.argv[1].startswith('-') else ''
VD=f'variants/{KEY_}/' if KEY_ else ''; css=open(VD+'page.css').read() if VD and os.path.exists(VD+'page.css') else rd('page.css'); css=css.replace('NAME_WOFF2','data:font/woff2;base64,'+base64.b64encode(open('src/next/name.woff2','rb').read()).decode());
for w_ in('regular','bold'): css=css.replace(f'zh-{w_}.woff2',f'zh-{w_}.woff2?v={os.path.getsize(ROOT+"assets/pacific/zh-"+w_+".woff2")}')   # a new font file gets a new address, so no browser keeps the old one
extra=open(VD+'extra.js').read() if VD and os.path.exists(VD+'extra.js') else ''
if VD and os.path.exists(VD+'main.py'): exec(open(VD+'main.py').read(),globals())
full=lambda X,Q:''.join(pub(x,shot(q,LFIGS,'publications') if q.get('image') else '<span class="shot"></span>') for x,q in zip(X,Q))
curl=lambda s:re.sub(r'(?<![\w.,!?])"(?=\w)','“',s).replace('"','”').replace("'",'’')
for d in DESIGN:
    d['lines']=[curl(x) for x in d['lines']]
    for q in d['ph']: q['t']=curl(q['t']); q['p']=curl(q['p'])
SCH=dict(PROFILES)['Google Scholar']
def cov(d):
    if d['id']!='xicheng': q=d['ph'][0]; return q['i'],q['w'],q['h']
    n='d-xicheng-cover'   # the photograph of the finished building, without the slide around it
    if not os.path.exists(IMG+n+'.webp'): im=Image.open(ROOT+[a for a in PORT if a['title'].startswith('Honglian')][0]['photos'][2]['image'].lstrip('/')).convert('RGB'); W,H=im.size; im=im.crop((int(W*.21),int(H*.094),int(W*.976),int(H*.936))); im.thumbnail((1200,1200)); im.save(IMG+n+'.webp',quality=78,method=6)
    return (n,)+Image.open(IMG+n+'.webp').size
# one small picture of every work, for the map. A work of several apps is a pile of their screens instead: the first lies on top;
# number of the picture, width, middle and top in hundredths of a print, how it is turned, and what is cut out of it (from, height to width)
STACK={'wenruios':[(2,27,42,62,5,0,3),(3,98,3,40,2.5,.055,.74),(1,100,-2,0,-2,0,.625)]}
for d in DESIGN:
    n,w,h=cov(d); f=TH+'work-'+d['id']+'.webp'; d['hw']=round(100*h/w)
    if not os.path.exists(f): im=Image.open(IMG+n+'.webp').convert('RGB'); im.thumbnail((240,240),Image.LANCZOS); im.save(f,quality=72,method=6)
    if d['id'] in STACK:
        d['stack']=STACK[d['id']]
        for k,(j,*_) in enumerate(d['stack']):
            f=TH+f"work-{d['id']}-{k+1}.webp"
            if not os.path.exists(f): im=Image.open(IMG+d['ph'][j-1]['i']+'.webp').convert('RGB'); y=round(im.height*_[4]); im=im.crop((0,y,im.width,min(im.height,y+round(im.width*_[5])))); im.thumbnail((280,280),Image.LANCZOS); im.save(f,quality=76,method=6)
# the logo of a tool, for the moon: logos/<id>.svg or .webp
LOGO={f.split('.')[0]:'data:image/'+('svg+xml' if f.endswith('svg') else 'webp')+';base64,'+base64.b64encode(open('src/next/logos/'+f,'rb').read()).decode() for f in sorted(os.listdir('src/next/logos'))}
def artists():
    """artists.txt, sorted; "name = key" sorts a name under another spelling"""
    L=[];NB={}
    for l in rd('artists.txt').split('\n'):
        if not l.strip() or l.startswith('#'): continue
        l,_,say=l.strip().partition(' * ('); live=bool(say) or l.endswith('*'); n,_,k=l.rstrip('* ').partition(' = ')
        if say: n+='*'; NB[n]=say.rstrip(')')
        L.append((re.sub(r'^the ','',(k or n).lower()),n,live))
    han=lambda x:f'<span lang="zh-Hans">{x}</span>' if re.search('[\u4e00-\u9fff]',x) else x
    return '<p class="artists">'+'\u00a0· '.join(f'<b class="nb cite" tabindex="0">{esc(n)}<span class="note"> {esc(NB[n])}</span></b>' if n in NB else f'<{"b" if live else "span"} class="nb">{han(esc(n))}</{"b" if live else "span"}>' for _,n,live in sorted(set(L)))+'</p>'
ja=lambda x:re.sub(r'([\u3040-\u30ff\u4e00-\u9fff]+)',r'<span lang="ja">\1</span>',x)
# Chinese or Japanese, told apart by the kana
han=lambda x:ja(x) if re.search('[\u3040-\u30ff]',x) else re.sub('([\u4e00-\u9fff]+)',r'<span lang="zh-Hans">\1</span>',x)
def albums(f='albums.txt',tag='p class="grp"',cls='alb',on=1):
    """albums.txt as numbered lists; the numbers run on through the groups"""
    o='';n=1;L=[l.strip() for l in rd(f).split('\n') if l.strip() and not l.startswith('#')]; g=None
    for l in L:
        if ' - ' not in l:
            n=n if on else 1; o+=('</ol>' if g else '')+f'<{tag}>{esc(l)}</{tag.split()[0]}><ol class="{cls}" style="counter-reset:n {n-1}">'; g=1; continue
        t,a=l.rsplit(' - ',1); o+=f'<li><i>{han(esc(curl(t)))}</i>, {han(esc(a))}</li>'; n+=1
    return o+'</ol>'
DIRECTORS='<h3>Favorite directors</h3><p class="artists">'+'\u00a0· '.join(f'<span class="nb">{han(esc(l.strip()))}</span>' for l in rd('directors.txt').split('\n') if l.strip() and not l.startswith('#'))+'</p>'
LEAVES={'publications':f'<h2 tabindex="-1">Publications</h2><p>†Equal contribution, *Corresponding author. Also on <a href="{SCH}">Google Scholar</a>.</p><dl>{full(lis(ALL),P["all"])}</dl><h2>Working papers</h2><dl><div class="num">{"".join(map(pub,lis(WORK)))}</div></dl>','movies':f'<h2 tabindex="-1"><a class="tab" href="#music">[Music]</a> / Movies / <a class="tab" href="#books">[Books]</a></h2><p>A few to start with. The full list will be updated soon : )</p>{DIRECTORS}{albums("movies.txt","h3",on=0)}','books':f'<h2 tabindex="-1"><a class="tab" href="#music">[Music]</a> / <a class="tab" href="#movies">[Movies]</a> / Books</h2>{albums("books.txt","h3",on=0)}','music':f'<h2 tabindex="-1">Music / <a class="tab" href="#movies">[Movies]</a> / <a class="tab" href="#books">[Books]</a></h2><div class="head"><h3>Favorite artists</h3><p>Bold: seen live</p></div>{artists()}<h3>Favorite albums</h3><p>A few to start with. The full list will be updated soon : )</p><div class="albs">{albums()}</div>','people':f'<h2 tabindex="-1">People</h2>{tidy(PEOPLE).replace("<a href","<a class=nb href")}'}
TPL=''.join(f'<template id="t-{k}">{v}</template>' for k,v in LEAVES.items())
def b64s(): 
    th=''.join(f'<script type="text/plain" id="t-{k}">{b64(TH+k+".webp")}</script>' for k in [k for a in ALB for k in a['th']]+['work-'+d['id'] for d in DESIGN])
    return th+''.join(f'<script type="text/plain" id="p-{f[:-5]}">{b64(IMG+f)}</script>' for f in sorted(os.listdir(IMG)) if f.endswith('.webp'))
JS=''.join(f"<script>{rd(f)}</script>" for f in ('map.js','site.js','sea.js','photo.js','leaf.js','boot.js','eggs.js'))
BODY=main()
# before anything is painted: the version that the visitor chose, or that of the system
TONE="{let t;try{t=localStorage.tone}catch(e){}if(t?t=='dark':matchMedia('(prefers-color-scheme:dark)').matches)document.documentElement.classList.add('dark')}"
page=f'''<!DOCTYPE html>
<!-- Designed and built by Wenrui Xu. You are welcome to borrow from the design and the code for noncommercial use. Please say where it comes from:
     "Design based on wenruixu.com by Wenrui Xu", with a link to https://wenruixu.com. The photographs, texts and design works are not included.
     The terms: https://github.com/ruaruaxu/ruaruaxu.github.io/blob/main/LICENSE -->
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Wenrui Xu 徐文睿</title>
<script>{TONE}</script><style>{css}</style></head><body>
<canvas id="sea" aria-label="A map of the world. The arrow keys move it."></canvas><div id="pins"></div><div id="marks"></div>
<div id="world"><div id="stick"><main id="sheet">{BODY}<i id="thread"></i><svg id="seam" aria-hidden="true"><defs><linearGradient id="dusk" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1" y2="0"></linearGradient></defs><path/><path/></svg></main></div></div>
<div id="pull" aria-hidden="true"><span class="to l">←</span> <span class="kp">Drag or scroll the ocean</span> <span class="em">🌊</span> <span class="to">→</span></div><div id="leaf" hidden><section class="paper"></section></div><div id="piles"></div><div id="one" hidden tabindex="-1" role="dialog" aria-modal="true" aria-label="Photograph"><img alt=""><div class="cap"></div></div><div id="read" aria-hidden="true"><i></i></div><button id="more" type="button"><span class="kp">Keep scrolling</span> <span class="em" aria-hidden="true">🌏</span><br><span aria-hidden="true">↓</span></button><div id="tools"><span id="zoom"><button type="button" data-z="-1" aria-label="Zoom out"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M0 6H12"/></svg></button><button type="button" data-z="1" aria-label="Zoom in"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M0 6H12M6 0V12"/></svg></button></span><a id="all" href="#photographs" style="display:none">[All photographs]</a><a id="earth" href="#globe" style="display:none">[Back to Earth]</a><button id="back" type="button">[Back to the page]</button><div id="prog" aria-hidden="true"><span></span><i><b></b></i></div><div id="parts" role="navigation" aria-label="Parts of this work"></div><div id="out" aria-hidden="true"><span class="kp">Zoom out to the globe</span> <span class="em">🌍</span></div></div>
{TPL}<script type="application/json" id="status">{rd('status.json')}</script><script>const COAST={COAST},ALB={J(ALB)},OLD={J(OLD)},DESIGN={J(DESIGN)},LOGO={J(LOGO)},GROUPS={J([g[0] for g in GROUPS])},FIGS={J(FIGS)},LFIGS={J(LFIGS)};</script>{b64s()}{JS}<script>{extra}</script></body></html>'''
if '--site' in sys.argv:
    # the version to publish: the same page, with its pictures as separate files that load only when they are needed
    DST=os.environ.get('SITE_OUT','handoff/site').rstrip('/')+'/'; AS='assets/pacific/'
    say='Wenrui Xu is a Ph.D. student in Environmental Planning at UC Berkeley who develops trustworthy AI for environmental science, planning, and public health.'
    head=f'''<meta name="description" content="{say}"><link rel="canonical" href="{SITE}"><link rel="icon" href="assets/img/icon.png?v=2" type="image/png"><link rel="apple-touch-icon" href="assets/img/icon.png?v=2"><meta property="og:type" content="website"><meta property="og:title" content="Wenrui Xu 徐文睿"><meta property="og:description" content="{say}"><meta property="og:url" content="{SITE}"><meta property="og:image" content="{SITE}{AS}og.png?v=2"><meta name="twitter:card" content="summary_large_image">
<script async src="https://www.googletagmanager.com/gtag/js?id=G-GFMY41LBGX"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments)}}gtag('js',new Date());gtag('config','G-GFMY41LBGX');</script>'''
    out=page.replace('<meta name="robots" content="noindex">',head,1).replace(b64s(),'',1); i=out.index('const blobs={};function pic(n){'); j=out.index('\n',i)
    out=out[:i]+f"const pic=n=>n?'{AS}'+(n[0]=='t'?'th/':'img/')+n.slice(2)+'.webp':'';"+out[j:]
    assert 'noindex' not in out and 'type="text/plain"' not in out
    need={'img/':{p['i'] for a in ALB for p in a['ph']}|{q['i'] for d in DESIGN for q in d['ph']}|{cov(d)[0] for d in DESIGN}|{q['i'] for q in FIGS+LFIGS},'th/':{k for a in ALB for k in a['th']}|{'work-'+d['id'] for d in DESIGN}|{f'work-{i}-{k+1}' for i,s in STACK.items() for k in range(len(s))}}
    for d,f in (('img/',IMG),('th/',TH)):
        os.makedirs(DST+AS+d,exist_ok=True)
        if os.path.abspath(f)!=os.path.abspath(DST+AS+d): [shutil.copy(f+x+'.webp',DST+AS+d+x+'.webp') for x in need[d]]
    open(DST+'index.html','w',newline='\n').write(out); shutil.copy('src/next/status.json',DST+'status.json')
    # old addresses lead to the same content in the new page
    for old,new in (('people.html','#people'),('publications.html','#publications'),('portfolio/index.html','#design'),('blog/index.html','')):
        os.makedirs(os.path.dirname(DST+old) or '.',exist_ok=True); open(DST+old,'w',newline='\n').write(f'<!DOCTYPE html><meta charset="utf-8"><title>Wenrui Xu</title><link rel="canonical" href="{SITE}"><meta http-equiv="refresh" content="0; url=/{new}"><a href="/{new}">Wenrui Xu</a>')
    print(DST+'index.html',len(out)//1024,'KB'); sys.exit()
OUT=VD+'page.html' if VD else 'preview/pacific-wide.html'; open(OUT,'w').write(page); print(OUT,len(page)//1024,'KB')

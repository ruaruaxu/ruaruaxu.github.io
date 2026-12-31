"""All real content for the one-page site, read from the public site source.
Nothing here is invented: text comes from index.md, publications, news, people and portfolio data."""
import yaml, re, json, os, html, warnings
import numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
ROOT=os.environ.get('SITE_REPO','site-src').rstrip('/')+'/'; TEXT='src/next/text/'; SITE='https://wenruixu.com/'; IMG=os.environ.get('SITE_IMG','build/pacific/img/')
P=yaml.safe_load(open(ROOT+'_data/publications.yml')); PORT=yaml.safe_load(open(ROOT+'_data/portfolio.yml'))+yaml.safe_load(open('src/next/places.yml')); at_=lambda s:s if s.startswith('src/next/') else ROOT+s.lstrip('/')
esc=lambda s:html.escape(s,quote=False)
GH='<svg class="ic" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>'
WEB='<svg class="ic" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2"><circle cx="8" cy="8" r="7"/><ellipse cx="8" cy="8" rx="3" ry="7"/><path d="M1 8h14"/></svg>'
# a one-color drawing of the Hugging Face mark: a smiling face with two open hands
HF='<svg class="ic hf" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="7.300" r="6.300"/><circle cx="5.700" cy="5.900" r="1" fill="currentColor" stroke="none"/><circle cx="10.300" cy="5.900" r="1" fill="currentColor" stroke="none"/><path d="M4.900 8.500c1.900.8 4.300.8 6.200 0-.4 1.900-1.600 2.900-3.100 2.900s-2.700-1-3.100-2.900z" fill="currentColor" stroke="none"/><ellipse cx="2.900" cy="12.900" rx="2.300" ry="1.700" transform="rotate(35 2.900 12.900)" fill="currentColor" stroke="#fff" stroke-width=".8"/><ellipse cx="13.100" cy="12.900" rx="2.300" ry="1.700" transform="rotate(-35 13.100 12.900)" fill="currentColor" stroke="#fff" stroke-width=".8"/></svg>'
def u(x): return x if x.startswith('http') else SITE+x.lstrip('./')
def save(src,name,side,q):
    """Resize for the preview; originals on the live site stay untouched."""
    out=IMG+name+'.webp'
    im=Image.open(src)
    if not os.path.exists(out):
        im=im.convert('RGB'); im.thumbnail((side,side),Image.LANCZOS); im.save(out,quality=q,method=6)
    return Image.open(out).size
# ---------------------------------------------------------------- publications
VEN=r'^(Association for Computational Linguistics \(ACL\) Main|Communications Earth & Environment|Frontiers of Architectural Research|Sustainable Cities and Society|Cities|Academy of Management Proceedings|arXiv Preprint)'
def venue(j):
    j=re.sub(VEN,r'<i>\1</i>',j).replace('&','&amp;')
    return j.replace('under review at Nature Cities','under review at <i>Nature Cities</i>')
def trim(src):
    """Cut a paper figure to its own content: white margins go, and so do stray lines along the very edge of the file."""
    im=Image.open(src).convert('RGBA'); im=Image.alpha_composite(Image.new('RGBA',im.size,'white'),im).convert('RGB'); a=np.asarray(im.convert('L'))<243; h,w=a.shape
    def edge(v,full):
        i=0; n=len(v)
        while i<n*.01 and v[i]>0: i+=1                       # something touches the edge: how thick is it?
        i=i if 0<i<n*.004 and v[i:i+3].max()==0 else 0        # a hairline followed by nothing is a leftover, not content
        while i<n and v[i]<=.0012: i+=1
        return i
    l,r,t,b=edge(a.mean(0),h),edge(a.mean(0)[::-1],h),edge(a.mean(1),w),edge(a.mean(1)[::-1],w); return im.crop((l,t,w-r,h-b))
def figure(path,alt):
    n='fig-'+os.path.basename(path)[:-4]; o=IMG+n+'.webp'
    if not os.path.exists(o): im=trim(ROOT+path.lstrip('./') if '/' in path else 'src/next/fig/'+path); im.thumbnail((1100,1100),Image.LANCZOS); im.save(o,quality=80,method=6)
    w,h=Image.open(o).size
    return f'<div class="fig" hidden><img loading="lazy" width="{w}" height="{h}" data-img="{n}" alt="{esc(alt)}"></div>'
def paper(p,fig=False):
    L=[]
    for k,t in (('pdf','PDF'),('page',WEB+'Website'),('code',GH+'Code'),('data','Data'),('bibtex','BibTeX'),('doi','DOI'),('arxiv','arXiv')):
        if p.get(k): L.append(f'<a href="{u(p[k])}">{HF if k=="data" and "huggingface.co" in p[k] else ""}{t}</a>')
    f=''
    if fig and p.get('image'):
        L.append('<button class="figbtn" type="button" aria-expanded="false">Figure</button>'); f=figure(p['image'],p.get('image_alt') or 'Figure from the paper')
    ln=f' <span class="ln">{" ".join(L)}</span>' if L else ''
    return f'<li><span class="t">{esc(p["title"])}</span><br><span class="au">{p["authors"]}</span><br><span class="v">{venue(p["journal"])}</span>{ln}{f}</li>'
# Figure 2 of the full paper (SSRN 7413819), chosen by Wenrui for the AOM abstract
_a=[p for p in P['all'] if p['title'].startswith('Extending Knowledge-Based View')]; assert len(_a)==1 and not _a[0].get('image'); _a[0].update(image='aom-process-model.png',image_alt='A process model of AI-enabled knowledge integration in three stages')
P['main']=[p for p in P['main'] if not p['title'].startswith('City Centers Really')]; assert len(P['main'])==5   # taken out of the selection by Wenrui, 2026-12-30; still in the full list
MAIN=''.join(paper(p) for p in P['main']); ALL=''.join(paper(p) for p in P['all']); [figure(p['image'],'') for k in('main','all') for p in P[k] if p.get('image')]
md=open(TEXT+'publications.md').read(); W=re.findall(r'<li>(.*?)</li>',md.split('<ol class="working-papers">')[1],re.S)
def work(h):
    a,t,r=re.match(r'(.*?)\.? <span class="working-paper-title">(.*?)</span>\s*(.*)',h,re.S).groups(); f=b=''
    return f'<li><span class="t">{t.rstrip(".")}</span><br><span class="au">{a}</span><br><span class="v">{r}</span>{b}{f}</li>'
WORK=''.join(map(work,W))
KEY='<p class="key">†Equal contribution, *Corresponding author</p>'
# ---------------------------------------------------------------- news
nm=open(ROOT+'_includes/news.md').read(); N=[re.sub(r'\s+',' ',x) for x in re.findall(r'<li[^>]*>(.*?)</li>',nm,re.S)]
def news(x):
    d,t=re.match(r'<span class="news-date">\[(.*?)\]</span>\s*(.*)',x).groups()
    t=re.sub(r"^[^\x00-\x7f]+ ?","",t).replace('<i><strong>','<i>').replace('</strong></i>','</i>')
    return f'<li><time datetime="{d.replace(".","-")}">{d}</time> <span>{t}</span></li>'
NEWS=[news(x) for x in N]
_o='a framework for interpreting Earth embeddings with sparse representations and LLM agents!'; assert NEWS[0].count(_o)==1
NEWS[0]=NEWS[0].replace(_o,'which uses sparse autoencoders and LLM agents to create interpretable Earth embeddings with little loss of information!')   # wording asked for by Wenrui, 2026-12-30
assert NEWS[0].count('interactive website</a>.')==1
NEWS[0]=NEWS[0].replace('interactive website</a>.','interactive website</a>, or try <a class="nb" href="https://pypi.org/project/saearth/"><b>pip install saearth</b></a>.')
NEWS.insert(0,'<li><time datetime="2027-02">2027.02</time> <span>I will attend <a href="https://www.aag.org/events/aag2027/">AAG 2027</a> in New York, February 8–12. Happy to meet and chat if you will be there! <i class="new">new!</i></span></li>')   # upcoming; dates from aag.org, checked 2026-12-30
# ---------------------------------------------------------------- homepage text
idx=open(TEXT+'index.md').read()
def mdl(s):
    s=re.sub(r'\*\*\[\\\[(.*?)\\\]\]\((.*?)\)\*\*',r'[\1](\2)',s)
    s=re.sub(r'\[((?:[^\[\]])+)\]\((.*?)\)',lambda m:f'<a href="{"#people" if m[2].startswith("./people") else u(m[2])}">{m[1]}</a>',s)
    s=re.sub(r'\*\*(.*?)\*\*',r'<b>\1</b>',s); return re.sub(r'\*(.*?)\*',r'<i>\1</i>',s)
_b=idx[idx.index('👋🦁'):idx.index('## News')].replace('👋🦁','').replace('🏅 ','').replace('<br>','')
_p=[x.strip() for x in _b.split('\n\n') if x.strip()]
def clean(x): return mdl(x.lstrip('- ')).replace('Hi! I am','I am')
HELLO,DO=clean(_p[0]),clean(_p[1]); AREAS=[clean(x) for x in _p[2:5]];
assert AREAS[1].count('biases (under review)')==1
AREAS[1]=AREAS[1].replace('biases (under review)','biases (manuscript in preparation)')   # status confirmed by Wenrui, 2026-12-30
PREV,THANKS=clean(_p[5]),clean(_p[6]).replace(' & ',' &amp; ')
CV=SITE+'assets/files/curriculum_vitae.pdf'
PROFILES=[('CV',CV),('Google Scholar','https://scholar.google.com/citations?user=wrPOVnkAAAAJ'),('GitHub','https://github.com/ruaruaxu'),('LinkedIn','https://www.linkedin.com/in/xuwenrui/'),('ResearchGate','https://www.researchgate.net/profile/Wenrui-Xu-6'),('ORCID','https://orcid.org/0009-0006-2504-970X')]
# ---------------------------------------------------------------- people
pm=open(TEXT+'people.md').read(); pm=pm[pm.index('I am so lucky'):]
def people():
    out=[];ul=False
    for l in pm.split('\n'):
        l=l.strip()
        if l.startswith('- '):
            if not ul: out.append('<ul>'); ul=True
            # {how we met} after a name is a note beside it
            out.append('<li>'+re.sub(r'(<a [^>]*>[^<]*</a>|(?<=^)[^\[{<]+?|(?<=, )[^\[{<,]+?)\{([^}]*)\}',r'<span class="fav">\1<span class="note" aria-hidden="true">\2</span></span>',mdl(l[2:]))+'</li>'); continue
        if ul: out.append('</ul>'); ul=False
        if l.startswith('### '): out.append('<h3>'+l[4:]+'</h3>')
        elif l: out.append('<p>'+mdl(l)+'</p>')
    return ''.join(out)+('</ul>' if ul else '')
# text between the tags only, so that addresses stay as they are
PEOPLE=re.sub(r'>([^<]+)',lambda m:'>'+re.sub('([\u4e00-\u9fff]+)',r'<span lang="zh-Hans">\1</span>',m[1]),people())
# ---------------------------------------------------------------- photographs, in order going east from the page
import unicodedata
# One pile is one destination: what follows "I went to". Places seen on the same outing share a pile, and every picture names its own.
# id, name, longitude, latitude, what is in it: (title in portfolio.yml, key of its picks and files, its name beside a picture)
ORDER=[('hawaii','Hawaii',-155.4,19.55,[('Hawaii','hawaii','')]),('bay-area','Bay Area',-122.42,37.77,[('San Francisco','san-francisco','San Francisco'),('Point Reyes','point-reyes','Point Reyes'),('Mount Diablo','mount-diablo','Mount Diablo')]),
('yosemite','Yosemite',-119.56,37.75,[('Yosemite','yosemite','')]),('new-mexico','New Mexico',-106.17,32.78,[('New Mexico','new-mexico','')]),('milan-lake-como','Milan & Lake Como',9.19,45.46,[('Milan','milan','Milan'),('Lake Como','lake-como','')]),
('florence-siena','Florence & Siena',11.26,43.77,[('Florence','florence','Florence'),('Siena & Verona','siena-verona','Siena')]),('venice','Venice',12.34,45.43,[('Venice','venice','')]),('henan','Henan',112.45,34.62,[('Henan','henan','')]),
('shanxi','Shanxi',113.59,39.01,[('Shanxi','shanxi','')]),('hong-kong-macau','Hong Kong & Macau',113.95,22.27,[('Hong Kong & Macau','hong-kong-macau','')]),('tianjin-qingdao','Tianjin & Qingdao',117.2,39.13,[('Morphological types of Chinese urban space','chinese-urban-space','')]),
('tokyo-kamakura','Tokyo & Kamakura',139.69,35.68,[('Tokyo, Japan','tokyo','Tokyo'),('Kamakura, Japan','kamakura','Kamakura')]),('xiamen','Xiamen',118.09,24.48,[('Xiamen','xiamen','')])]
# the pile of a destination with several places shows all of them; otherwise it is the first four
COVER={'bay-area':['san-francisco-8','point-reyes-1','mount-diablo-1','san-francisco-1'],'milan-lake-como':['lake-como-5','milan-1','lake-como-2','milan-2'],'florence-siena':['florence-1','siena-verona-1','florence-2','siena-verona-3'],
'tokyo-kamakura':['tokyo-1','kamakura-6','tokyo-5','kamakura-2']}
# where a destination has more than one album on 500px
WEB500={'bay-area':'https://500px.com/p/ruaruaxu','milan-lake-como':'https://500px.com/p/ruaruaxu/galleries/2024-milan-italy'}
# The best few of each place, in the order they hang; the first four also make the pile. All of "Personal Best" on 500px is in here.
# The rest is one click away on 500px. (500px signs its picture addresses and lets them expire, so they cannot be linked from here.)
PICK={'hawaii':[1,20,8,22,10,13,18,27],'point-reyes':[1,3,2,4],'san-francisco':[8,1,2,5,7],'mount-diablo':[1,4,5,2,8],'yosemite':[3,6,4,10,1,8],'new-mexico':[10,2,11,14,16,15],'milan':[1,2],'lake-como':[5,2,4,1],'florence':[1,2,6,3],'siena-verona':[1,3,2,4],'venice':[5,4,1,9,2,3],'henan':[11,10,2,13,1,14],'hong-kong-macau':[4,5,2,1],'chinese-urban-space':[2,1],'kamakura':[6,2,10,1,3],'tokyo':[1,5,11,19,16,9,24,38],'xiamen':[1,2,3,4,5,6],'shanxi':[1,2]}
by={a['title']:a for a in PORT}; ALB=[]; OLD={}   # OLD: addresses of the albums before they were joined still lead to their pictures
for i,n,lo,la,parts in ORDER:
    ph=[]; years=[]; left=False; trip=None
    for t,key,at in parts:
        a=by[t]; years.append(a['year']); left=a.get('link_text') or left; trip=a.get('trip') or trip
        if key!=i: OLD[key]=[i,len(ph)]
        for k in [j-1 for j in PICK[key]]:
            p=a['photos'][k]; nme=f'{key}-{k+1}'; d={'t':p['title'],'u':p['source_url'],'i':nme}
            d['w'],d['h']=save(at_(p['image']),nme,1024,72)
            pl=(p.get('description') or '').strip().rstrip('.')
            if pl: d['p']=pl
            if at and at not in p['title']: d['s']=at
            ph.append(d)
        left=left or '/galler' in a['source_url'] and len(PICK[key])<a.get('total',len([p for p in a['photos'] if not p['image'].startswith('http')]))
    th=COVER.get(i) or [p['i'] for p in ph[:4]]
    ALB.append(dict(id=i,name=n,lon=lo,lat=la,year='–'.join(map(str,sorted({min(years),max(years)}))),url=WEB500.get(i) or a['source_url'],ph=ph,more='More on 500px' if left is True else left,th=th,cov=[[p['i'] for p in ph].index(k)+1 for k in th],**({'trip':trip} if trip else {})))
# ---------------------------------------------------------------- design work
DES=[('浙江万里学院','yuyao','Zhejiang Wanli University','浙江万里学院余姚校区',121.15,30.04),('Honglian','xicheng','Honglian Primary School','Honglian Primary School Renovation',116.36,39.9),('赏徽栖乡','jinzhai','Jinzhai Housing and Wellness','赏徽栖乡',115.93,31.73),
('Shangsheng','changning','Shangsheng Xinsuo','Shangsheng Xinsuo Case Study',121.42,31.21),('跨界融城','shenzhen','Huanggang Border and Fulin Port','跨界融城 · 高线驿站',114.07,22.52),('屋中屋','nanjing','Room Within “Room”','屋中屋',118.8,32.06),
('同济梦想','huocheng','Tongji Dream Classroom','同济梦想教室',80.87,44.05),('拉孜','lhatse','Lhatse Dream Classroom','拉孜梦想教室',87.63,29.09),('岸线缝合','songjiang','Seaming Frontier','岸线缝合',121.23,31.06),('溪行叠谷','yangpu','Stream & Valley','溪行叠谷',121.51,31.28),
('Personal OS','wenruios','Personal OS','Personal OS',None,None),('Berkeley Tennis','tennis','Berkeley Tennis Courts','Berkeley Tennis Courts',None,None),('Berkeley to Tahoe','tahoe','Berkeley to Tahoe','Berkeley to Tahoe',None,None)]
# this DOI stops at a page that asks the reader to choose between two addresses; go straight to the one for readers outside China
DIRECT={'https://doi.org/10.19819/j.cnki.ISSN0529-1399.2023030007':'https://link.oversea.cnki.net/doi/10.19819/j.cnki.ISSN0529-1399.2023030007'}
# On the map a work stands beside the cities I have lived in, so its name says what it is wherever it could be taken for a school
# or an office of mine. The year is that of the work itself
ONMAP={'yuyao':('Zhejiang Wanli University campus design',2025),'xicheng':('Honglian Primary School renovation',2024),'jinzhai':('Jinzhai housing and wellness proposal',2024),'changning':('Shangsheng Xinsuo case study',2024),
'shenzhen':('Huanggang border and Fulin Port design',2023),'nanjing':('Room Within “Room”',2021),'songjiang':('Seaming Frontier',2022),'yangpu':('Stream & Valley',2022),'huocheng':('Huocheng Dream Classroom volunteer project',2022),'lhatse':('Lhatse Dream Classroom volunteer project',2021)}
# Works with parts: Chinese name, English name, pictures by their number in the list, in the order they hang. A picture before the first
# part stands for the whole. What a title repeats from the name of its part is left out
PARTS={'shenzhen':[('跨界融城','Huanggang Border',[1,3,4]),('高线驿站','Fulin Port',[2,5,6,7,8])],
'songjiang':[('城市设计','Urban Design',[1,2]),('穿跃绿野','Beyond the Greenland',[3,4,5,6,7])],
'yuyao':[('','Landscape',[1,2]),('','Architecture',[3,4])],
'jinzhai':[None,('','Market',[2,3]),('','Finance',[4,5,6,7]),('','Strategy',[8])],
'wenruios':[('','Time',[1,3]),('','Money',[2,4])]}
# The line of all works has parts as well. They follow one another roughly from west to east, as the works do within each of them
GROUPS=[('Community',['huocheng','lhatse']),('Architecture & Planning',['shenzhen','jinzhai','xicheng','nanjing','yuyao','songjiang','changning','yangpu']),('Apps',['wenruios','tennis','tahoe'])]
assert sorted(x for _,g in GROUPS for x in g)==sorted(d[1] for d in DES)
DESIGN=[]
for pre,i,en,zh,lo,la in DES:
    # Nanjing: confirmed by the owner, 2026-12-30
    a=next(x for x in PORT if x['title'].startswith(pre)); place=a['place'] if i!='nanjing' else 'Nanjing, China'
    lines=[l for l in a['description'].strip().split('\n') if l.strip()][1:]; ph=[]
    parts=[x for x in PARTS.get(i,[]) if x]; hang=[(n-1,g) for g,x in enumerate(parts) for n in x[2]]
    if parts and len(hang)<len(a['photos']): hang=[(n,None) for n in range(len(a['photos'])) if n not in {n for n,_ in hang}]+hang
    assert not parts or len(hang)==len(a['photos']) and (len({n for n,_ in hang})==len(hang)) and (None in PARTS[i])==any(g is None for _,g in hang),i
    for k,(n,g) in enumerate(hang or [(n,None) for n in range(len(a['photos']))]):
        p=a['photos'][n]; nme=f'd-{i}-{k+1}'; w,h=save(at_(p.get('image_large') or p['image']),nme,1500,74)
        t=[l for l in (p.get('description') or '').strip().split('\n') if l.strip()][1:]
        t=[x for x in t if x not in lines and x!='Completed project. Design-stage renderings shown.']
        ti=p['title']
        if g is not None:
            for x in parts[g][:2]:
                if x and ti.startswith(x+' — '): ti=ti[len(x)+3:]
        ph.append(dict(t=ti,i=nme,w=w,h=h,p=' '.join(t),**({} if g is None else {'g':g})))
    DESIGN.append(dict(id=i,name=en,zh='' if zh==a['title'] else zh,title=a['title'],year=a['year'],kind=a['kind'],place=place,lines=lines,link=DIRECT.get(a.get('blog_url'),a.get('blog_url')),lab=a.get('blog_label'),lon=lo,lat=la,ph=ph,on=ONMAP.get(i),grp=next(k for k,(_,g) in enumerate(GROUPS) if i in g),**({'parts':[x[:2] for x in parts]} if parts else {})))
if __name__=='__main__':
    print(len(ALB),sum(len(a['ph']) for a in ALB),sum(1 for a in ALB for p in a['ph'] if 'r' in p),len(DESIGN),sum(len(a['ph']) for a in DESIGN))
    print(HELLO);print(DO);print(THANKS);print(PEOPLE[:700]);print(NEWS[1]);print(MAIN[:900])
    for d in DESIGN: print(d['title'],'|',d['year'],d['place'],d['lines'],[p['p'][:50] for p in d['ph']][:3])
    print(sum(os.path.getsize(IMG+f) for f in os.listdir(IMG))/1e6,'MB')

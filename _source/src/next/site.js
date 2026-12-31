/* site.js: the page is a sheet of paper on the Pacific, and one blue line runs through everything:
   the underline of a link, the way from Hefei to Berkeley, and the string that the photographs hang on. */
const cv=$('#sea'),g=cv.getContext('2d',{alpha:false}),sheet=$('#sheet'),stick=$('#stick'),world=$('#world'),pins=$('#pins'),back=$('#back'),root=document.documentElement;
/* BOT: where the end of the page is in the window when its last line has been read. The page does not stop there: it goes on with the wheel
   (slide), slower and slower, while it begins to shrink. Both follow from p, how far the page is pulled out, so the way back is the same */
let BOT=.44;const pullAt=y=>clamp((y-E)/PULL,0,1),slide=p=>H*.26*(1-Math.exp(-p*PULL/(H*.26)));
/* how far the small sheet drifts, in degrees east and north, and at what depth it has arrived */
const DRIFT=[45,-30,.5];
const Q=1.25,LONC=175.2,TOPLAT=36,ENDLAT=-10,GLAT=8;
const HOME={hefei:[117.23,31.82],shanghai:[121.47,31.23],beijing:[116.41,39.9],berkeley:[-122.26,37.87]},LEGS=[great(HOME.hefei,HOME.shanghai,8),great(HOME.shanghai,HOME.beijing,16),great(HOME.beijing,HOME.berkeley,180)];

/* Everything that moves is a number in S, and go() moves it. */
const S={ink:0,far:0,chip:0,open:0,hang:0,row:0,at:0,ox:0,oy:0,z:1,bunt:0,slon:0,slat:0,lx:0,fly:1,route:still?3:0},T={},live=[],after=[];
let LONP=175.2,GUT,LW,W,H,dpr,desk,s0,CW,L0,cy,Hp,E,PULL,R1,ly,TOP,openX,leafX,lw,v={},P=null,pull=0,words=null,raf=0;
const wake=()=>{if(!raf)raf=requestAnimationFrame(loop)};
function go(o,ms=700,e=ease,wait=0){if(still)ms=wait=0;const n=performance.now()+wait;for(const k in o)T[k]={a:null,b:o[k],n,ms,e};wake();return new Promise(r=>setTimeout(r,ms+wait+(ms?20:0)))}
function set(o){for(const k in o){delete T[k];S[k]=o[k]}wake()}
function loop(n){raf=0;let busy=0;for(const k in T){const t=T[k];busy=1;if(n<t.n&&t.ms)continue;if(t.a===null)t.a=S[k];const p=t.ms?clamp((n-t.n)/t.ms,0,1):1;S[k]=p<1?mix(t.a,t.b,t.e(p)):t.b;if(p>=1)delete T[k]}
 for(const f of live)if(f(n))busy=1;frame(n);if(busy)wake()}

function size(){/* a new window keeps the map and the reading where they were */const hold=W&&sea.on&&!S.far?[S.ox/s0,S.oy/s0]:null,w0=W,r0=W&&scrollY<=E?scrollY/E:-1;W=root.clientWidth;H=innerHeight;dpr=Math.min(2,devicePixelRatio||1);desk=W>=1120;s0=W/134;
 cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';
 /* A plain wide page. The map only shows in the margins: China on the left, California on the right. The blue line passes behind the sheet. */
 let f;const st=root.style,a=139,b=211.4;
 if(desk){LONP=175.2;cy=Math.round(31.5*s0);f=clamp(W*.0102,16,20);GUT=Math.round(1.1*f);CW=Math.round((b-a)*s0);L0=Math.round((W-CW)/2);TOP=0}
 else{f=17;GUT=20;s0=(W-40-3.55*f)/121.33;LONP=177.5-(20+3.55*f+61.09*s0-W/2)/s0;cy=Math.round(26+22.7*s0*Q);TOP=Math.min(Math.round(cy+15.8*s0*Q),Math.round(H*.45));CW=Math.min(W-40,34*f);L0=Math.round((W-CW)/2)}
 const gap=Math.round(W*.036);LW=desk?Math.round(Math.min(CW,W-CW-gap-W*.05)):CW;lw=1;openX=desk?Math.round((W-CW-LW-gap)/2)-L0:-W;leafX=desk?L0+openX+CW+gap:L0;
 for(const[k,x]of Object.entries({f:f.toFixed(3),u:Math.round(f*1.45),cw:CW,lw:LW,l:L0,x:leafX,g:GUT,pt:desk?Math.round(f*2.2):Math.round(f*1.1)}))st.setProperty('--'+k,x+'px');world.style.paddingTop=TOP+'px';
 /* low enough for a name of three lines under the button, and in a narrow window under the count as well */ly=Math.round(clamp(H*.13,118,132))+(W<=1000?42:0);st.setProperty('--ly',ly+'px');
 /* The page has room for its hidden entries from the start, and its edge and its stops lie on whole pixels. When it grew and shrank by a line,
    or ended inside a pixel, a graphics card could leave a strip of older text along the edge */
 sheet.style.minHeight='';{const D=$$('#sheet .hid:not(.peek)'),F=matchMedia('(hover:none)').matches?[]:$$('#sheet .ent:not(.open_)');for(const a of D)a.classList.add('peek');for(const a of F)a.classList.add('open_');Hp=sheet.offsetHeight+1;for(const a of D)a.classList.remove('peek');for(const a of F)a.classList.remove('open_')}sheet.style.minHeight=Hp+'px';seam.fit();BOT=Math.round(H*(desk?.44:.58))/H;root.style.setProperty('--end',Math.round(H*BOT)+'px');PULL=H*2.85;E=TOP+Hp-H*BOT;stick.style.top=-(Hp-H*BOT)+'px';world.style.height=TOP+Hp+PULL+H*(1-BOT)+'px';R1=Math.min(H*.405,W*.44);words=null;if(w0&&w0!=W&&r0>=0)scrollTo(0,r0*E);for(const f of after)f();if(hold){set({ox:hold[0]*s0,oy:hold[1]*s0});sea.by(0,0)}wake()}

/* ---- the camera: where the map is, and where the sheet lies on it ---- */
const blend=(a,b,h)=>({lon:a.lon+w180(b.lon-a.lon)*h,lat:mix(a.lat,b.lat,h),s:Math.exp(mix(Math.log(a.s),Math.log(b.s),h)),c:mix(a.c,b.c,h),x:mix(a.x,b.x,h),y:mix(a.y,b.y,h),q:mix(a.q,b.q,h)});
/* On the map only the hand moves the view (S.far): a trackpad lets the page run on by itself after the map is reached, and that must not count.
   Once the map has been moved, the extra slide of the page is left out too, or every step would push the view a little farther south */
function cam(){const y=scrollY,t=clamp(y/E,0,1),p=pull=sea.on?S.far:Math.max(pullAt(y),S.far),d=sea.on&&!sea.fresh?0:slide(p),z=ramp(.06,.5,p),b=ramp(.5,.86,p),/* the world laid flat fills the window: it is drawn a little taller, as the map behind the page is. On a phone it would be a narrow strip of the world, so there it is seen whole */r_=2*H/W,all=r_<1.52,sW=all?W/359.6:Math.min(W/352,H/205),qW=all?Math.max(1,r_*1.002):1,m=S.z,ox=S.ox+S.open*openX,oy=S.oy;
 v={lon:LONP,lat:mix(TOPLAT,ENDLAT,t)+(ENDLAT-TOPLAT)*d/E,s:s0*m,c:0,x:W/2+ox,y:cy+oy,q:Q};let k=m,X=W/2+(L0+CW/2-W/2)*m+ox,Y=cy+(H*BOT+Math.max(0,E-y)-d-Hp-cy)*m+oy;
 v.lon=w180(v.lon-(v.x-W/2)/v.s);v.x=W/2;   // the map is cut opposite the middle of the window
 if(p>0){const y1=H*.49,turn=sea.on?1:ramp(.6,.95,p);v.lat+=(v.y-y1)/(v.s*v.q);v.y=y1;const lon1=LONC+S.slon*turn,lat1=clamp(GLAT+S.slat*turn,-85,85);
  v.s=mix(Math.exp(mix(Math.log(v.s),Math.log(sW),z)),R1*D,b);/* no edge of it comes into the window */let lat2=lat1;if(all&&!(sea.on&&!sea.fresh)){const u=sW*qW,hi=90-y1/u,lo=-90+(H-y1)/u;lat2=lo>hi?(lo+hi)/2:clamp(lat1,lo,hi)}v.lat=mix(mix(v.lat,lat2,z),lat1,b);v.lon=v.lon+w180(lon1-v.lon)*z;v.q=mix(mix(Q,qW,z),1,ramp(0,.6,b));v.c=b>0?.0001+b*.9999:0;
  const h1=2*R1*Math.sin(34*D),B0=Y+k*Hp;k=Math.exp(mix(Math.log(k),Math.log(h1/Hp),z));X=mix(X,v.x+w180(LONC-v.lon)*v.s,z);Y=mix(B0,v.y+(v.lat-GLAT)*v.s*v.q+h1/2,z)-k*Hp}
 /* closer than the page's own size the page would cover Japan: there it stays the small sheet it is on the globe, and grows with the map */
 if(S.chip>0){const h=S.chip,k1=v.s*2*Math.sin(34*D)/D/Hp,
   /* closer still, it drifts out of the way to the emptiest water there is, first south and then east, so that it never passes over Hawaii.
      Where it is depends on the depth alone: going out again it comes back along the same way */
   t=clamp(Math.log(m)/DRIFT[2],0,1),lon1=LONC+DRIFT[0]*ramp(.3,1,t),lat1=GLAT+DRIFT[1]*ramp(0,.55,t);
  k=Math.exp(mix(Math.log(k),Math.log(k1),h));X=mix(X,v.x+w180(lon1-v.lon)*v.s,h);Y=mix(Y,v.y+(v.lat-lat1)*v.s*v.q-k1*Hp/2,h)}
 if(S.hang>0){/* under the photographs too the page is the small sheet on the Pacific */const h=S.hang,L=photo.view();v=blend(v,L,h);if(v.c<.004)v.c=0;const k1=v.s*2*Math.sin(34*D)/D/Hp;k=Math.exp(mix(Math.log(k),Math.log(k1),h));X=mix(X,v.x+w180(LONC-v.lon)*v.s,h);Y=mix(Y,v.y+(v.lat-GLAT)*v.s*v.q-k1*Hp/2,h)}
 return{p,z,b,k,X,Y}}

/* ---- drawing ---- */
/* Every word of the page as a short stroke, the way typographers "greek" text that is too small to read. */
function greek(){const o=[],b=sheet.getBoundingClientRect(),k=b.width/sheet.offsetWidth,r=document.createRange(),w=document.createTreeWalker(sheet,NodeFilter.SHOW_TEXT);let n;
 while(n=w.nextNode()){const p=n.parentElement;if(!n.data.trim()||p.closest('[hidden],svg,.o,.note'))continue;const link=!!p.closest('a,button'),big=!!p.closest('h1'),re=/\S+/g;let m;while(m=re.exec(n.data)){r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);for(const q of r.getClientRects())o.push([(q.left-b.left)/k-b.width/k/2,(q.right-b.left)/k-b.width/k/2,((q.top+q.bottom)/2-b.top)/k-Hp/2,big?2:1,link])}}
 return o}
function paper(m,dark){const k=m.k,flat=m.z<1,sx=k/v.s,sy=k/v.s/v.q,rel=w180(flat?(m.X-v.x)/v.s:LONC-v.lon),lat0=flat?v.lat-(m.Y+k*Hp/2-v.y)/v.s/v.q:GLAT,w=(CW+2*GUT)/2,half=w*sx,ink=INK.ink;if(!words)words=greek();
 /* where the map is cut, opposite the middle of the window, the card is cut with it: one part goes on at each side */
 for(const o of[-360,0,360]){const r=rel+o;if(r-half>180||r+half<-180)continue;const cut=l=>clamp(l,-179.999,179.999),ll=(a,b)=>P(v.lon+cut(r+a*sx),lat0-b*sy),out=a=>Math.abs(r+a*sx)>180,edge=[];
  for(let i=0;i<=30;i++)edge.push([-w,mix(-Hp/2,Hp/2,i/30)]);for(let i=1;i<8;i++)edge.push([mix(-w,w,i/8),Hp/2]);for(let i=30;i>=0;i--)edge.push([w,mix(-Hp/2,Hp/2,i/30)]);for(let i=7;i>0;i--)edge.push([mix(-w,w,i/8),-Hp/2]);
  /* what has turned behind the horizon is drawn onto the rim, as the land is */
  const R=v.s/D/v.c,line=[];let vis=0;for(const[a,b]of[...edge,edge[0]]){const q=ll(a,b);if(q[2]>0){vis++;rim(line,[q[0],q[1]],v,R)}else{const h=Math.atan2((v.y-q[1])/v.q,q[0]-v.x);rim(line,[v.x+R*Math.cos(h),v.y-v.q*R*Math.sin(h),h],v,R)}}if(!vis)continue;g.beginPath();for(const q of line)g.lineTo(q[0],q[1]);g.closePath();g.fillStyle=dark?INK.ncard:INK.paper;g.fill();g.lineWidth=.6;g.strokeStyle=ink;g.stroke();
  /* toward the edge of the globe the words fade before they run together */const A_=g.globalAlpha;g.globalAlpha=A_*ramp(.05,.3,ll(0,0)[2]);for(const[link,big]of[[0,1],[0,2],[1,1]]){g.beginPath();for(const d of words){if(!!d[4]!=!!link||d[3]!=big||out(d[0])&&out(d[1]))continue;const a=ll(d[0],d[2]),b=ll(d[1],d[2]);if(a[2]<=0||b[2]<=0)continue;g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}g.lineWidth=Math.max(.5,k*8*big);g.strokeStyle=link?(dark?INK.nroute:INK.blue):ink;g.stroke()}g.globalAlpha=A_}}
let trip=null,last_=null;
/* On the resting page the line leaves the true great circle a little and goes through the page, along the gap between my name and the first
   sentence: almost level over the text, with a shoulder in each margin. As soon as the map is moved or shrinks it eases back to the real way. */
const seam={el:$('#seam'),w:0,y:0,
 fit(){const a=$('.nav',sheet),b=$('.hi',sheet);this.y=(a.offsetTop+a.offsetHeight+b.offsetTop)/2;this.el.setAttribute('width',CW+2*GUT);this.el.setAttribute('height',Hp)},
 set(m){this.w=desk&&m.k==1?(1-ramp(0,.6,S.at))*(1-S.hang)*(1-ramp(0,.03,m.p))*ramp(-H*.3,0,m.Y+this.y):0;const mine=$('.mine',sheet);/* the peg goes when the line goes */mine.style.setProperty('--po',ramp(.55,1,this.w));if(!this.w){if(!desk)mine.style.removeProperty('--mt');return}
  /* one curve, y = |x| to a power: nearly level over the words, rounder and rounder toward the coasts. The power is chosen so that the line
     falls by just over half a line of text between the middle of the page and its edges, whatever the size of the window. */
  const u=parseFloat(root.style.getPropertyValue('--u')),dr=u*.6,top=m.Y+this.y-dr*.5,hw=CW/2+GUT,a=P(...HOME.beijing),b=P(...HOME.berkeley),of=q=>{const A=Math.abs(q[0]-m.X),B=Math.max(q[1]-top,dr*2);return{A,B,p:Math.log(dr/B)/Math.log(hw/A)}},l=of(a),r=of(b);
  this.at=x=>{const q=x<m.X?l:r;return top+q.B*clamp(Math.abs(x-m.X)/q.A,0,1)**q.p};
  /* the portrait hangs just under it */
  if(this.w>.9){const x0=m.X-CW/2+mine.offsetLeft-GUT+$('.hi',sheet).offsetLeft,low=this.at(x0),mid=this.at(x0+mine.offsetWidth/2);mine.style.setProperty('--mt',(low-m.Y-$('.hi',sheet).offsetTop+1).toFixed(1)+'px');mine.style.setProperty('--peg',(low-mid+14).toFixed(1)+'px')}},
 /* the part that lies on the paper */
 draw(m,f,N,k,ink){const o=ramp(.55,1,this.w);this.el.style.opacity=o;if(!o)return;const L=m.X-CW/2-GUT;let d='';for(let i=0;i<=N*k;i++){const q=f(i);if(q[0]<L-40||q[0]>L+CW+2*GUT+40)continue;d+=(d?'L':'M')+(q[0]-L).toFixed(1)+' '+(q[1]-m.Y).toFixed(1)}if(d!=this.d){this.d=d;for(const p of $$('path',this.el))p.setAttribute('d',d)}this.el.lastChild.style.opacity=ink},
 dusk(o){const g=$('#dusk'),w=CW+2*GUT,s=[];let was=null;for(let i=0;i<=80;i++){const n=isNight(LONC+(i/80-.5)*w/s0,52,o);if(n!==was){if(was!==null)s.push([i/80,was]);s.push([i/80,n]);was=n}}s.push([1,was]);g.setAttribute('x2',w);g.innerHTML=s.map(([a,n])=>`<stop offset="${a}" stop-color="${INK.nroute}" stop-opacity="${n?1:0}"/>`).join('')}};
/* The blue line. It can be plucked, and it can be pulled straight. */
const pl={a:0,t:0,f:.5};live.push(n=>{const e=(n-pl.t)/1000;return pl.a>0&&e<1.6||(pl.a=0)});
function pluck(a=9,f=.5){if(still)return;pl.a=a;pl.t=performance.now();pl.f=f;wake()}
function string(n){const h=S.hang,L=LEGS[2],N=L.length/2-1,e=(n-pl.t)/1000,am=pl.a*Math.exp(-3.4*e);
 return i=>{const u=i/N,q=P(L[i*2],L[i*2+1]),w=am?am*Math.sin(Math.PI*u)*Math.cos(e*46)*(1-Math.abs(u-pl.f)*.6)+am*.4*Math.sin(2*Math.PI*u)*Math.cos(e*92):0;if(seam.w)q[1]=mix(q[1],seam.at(q[0]),seam.w);return[mix(q[0],mix(-30,W+30,u),h),mix(q[1],ly,h)+w,h>.5?1:q[2],q[3]]}}
function rope(n){const N=LEGS[2].length/2-1,f=string(n);g.lineWidth=lw;
 if(trip&&S.hang<1){g.globalAlpha=1-S.hang;g.beginPath();trace(g,P,trip,0,Math.max(4,Math.ceil(trip.length/2*clamp(S.route-2,0,1))*2));g.stroke();g.globalAlpha=1}
 if(S.hang<1){g.globalAlpha=1-S.hang;g.beginPath();for(let i=0;i<2;i++){const k=clamp(S.route-i,0,1);if(k>0)trace(g,P,LEGS[i],0,Math.max(4,Math.ceil(LEGS[i].length/2*k)*2))}g.stroke();g.globalAlpha=1}
 const k=clamp(S.route-2,0,1);if(!k)return;g.beginPath();let on=0,pv=0;for(let i=0;i<=N*k;i++){const q=f(i);if(q[2]<0||on&&Math.abs(q[3]-pv)>180&&S.hang<.5){on=q[2]>=0;if(on)g.moveTo(q[0],q[1])}else{on?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]);on=1}pv=q[3]}g.stroke()}
/* the ink: color comes into the map as you move over it, and it is all there when the globe is */
const inkNow=m=>Math.max(ramp(.2,1,S.ink)/* a hand that only passes leaves no trace */,ramp(.08,.5,m.p),S.hang);
function frame(n){const m=cam(),o=sun(),ink=inkNow(m),dark=1-S.hang;P=proj(v);seam.set(m);g.setTransform(dpr,0,0,dpr,0,0);g.globalAlpha=1;g.fillStyle=INK.paper;g.fillRect(0,0,W,H);g.lineJoin='round';g.lineCap='butt';
 const shore=coastPath(P,v,W,H);let land,night;if(ink>.004){g.globalAlpha=ink;const w=seaShape(P,v);if(INK.sea){g.fillStyle=INK.sea;g.fill(w)}g.fillStyle=water.fill(g,v,dpr);g.fill(w);land=landShape(v,W,H);g.fillStyle=INK.land;g.fill(land,'evenodd');g.globalAlpha=1}
 g.strokeStyle=INK.ink;g.lineWidth=.65;g.stroke(shore);g.strokeStyle=INK.blue;rope(n);
 if(ink*dark>.004){night=nightShape(P,v,o);g.save();g.clip(night);g.globalAlpha=ink*dark;g.fillStyle=INK.nsea;g.fillRect(0,0,W,H);g.fillStyle=water.p;g.fillRect(0,0,W,H);g.fillStyle=INK.nland;g.fill(land,'evenodd');g.globalAlpha=1;g.strokeStyle=INK.ink;g.lineWidth=.65;g.stroke(shore);g.strokeStyle=INK.nroute;if(ink>.5||dark<1){g.globalAlpha=ramp(.3,.8,ink)*dark;lw=2;rope(n);lw=1}g.restore();g.globalAlpha=1}
 /* away from its own size the page is an abstract card; at night it turns over, and its blue links are yellow */
 /* the card is whole under the page before the words begin to fade, so the map never shows through */
 const as=m.p>0||S.chip>0||S.hang>0?1:0,/* it leaves when one album is opened */gone=1-ramp(0,.4,S.row),card=as*(1-ramp(.42,.6,m.k)),under=as*gone*(1-ramp(.6,.72,m.k));if(under>0){g.globalAlpha=under;paper(m,0);if(night){g.save();g.clip(night);g.globalAlpha=under*Math.max(ink*dark,.001);paper(m,1);g.restore()}g.globalAlpha=1}m.card=card;last_=m;
 if(m.b>.7&&S.hang<.3){g.globalAlpha=ramp(.7,1,m.b);g.strokeStyle=INK.ink;g.lineWidth=1;g.beginPath();g.arc(v.x,v.y,v.s/D/v.c,0,7);g.stroke();g.globalAlpha=1}
{const N=LEGS[2].length/2-1;seam.draw(m,string(n),N,clamp(S.route-2,0,1),ink*dark)}
 const X0=L0+CW/2,Y0=H*BOT+Math.max(0,E-scrollY)-Hp,tx=m.X-X0,ty=m.Y-Y0,off=Math.abs(tx)>.01||Math.abs(ty)>.01||m.k!=1;
 sheet.style.transform=off?`translate(${tx}px,${ty}px) scale(${m.k})`:'';sheet.style.opacity=(1-card)*gone;{/* the edge of the card is there as soon as the page leaves its own size */const e=as?Math.max(ramp(1,.9,m.k),S.chip):0;sheet.style.outline=e>.01?`${(.7/m.k).toFixed(2)}px solid rgba(0,0,0,${e.toFixed(2)})`:''}sheet.style.visibility=(1-card)*gone<.01?'hidden':'';
 root.classList.toggle('far',m.p>.5&&S.hang<.5);const small=m.p>.1||S.hang>.05||S.chip>.05||!!one.on||!desk&&!!leaf.key;if(sheet.inert!=small)sheet.inert=small;
 
 /* on the resting page a far place is told beside Berkeley, where its line sets out; on the map it stands where it is */
 const stay=m.p<.1&&S.at<.5,seen_=(x,y)=>x>(desk?L0+CW+GUT+60:W*.5)&&x<W-6&&y>10&&y<H-50,near_=trip&&Math.hypot(LAB.now.lat-37.9,w180(LAB.now.lon+122.3))<5;
 for(const id in LAB){const l=LAB[id],q=P(l.lon,l.lat);l.w_=l.w_||l.e.lastChild.offsetWidth;let x=q[0],y=q[1];if(l.main&&trip&&stay&&!seen_(x,y)){const k=P(...HOME.berkeley);x=k[0];y=k[1]}l.x=x;l.y=y;l.e.style.transform=`translate(${x}px,${y}px)`;if(l.side=='w'){const flip=(S.at>.5||m.b>.5)&&x-l.w_-12<0;l.e.classList.toggle('w',!flip);l.e.classList.toggle('e',flip);const up=!desk&&(m.b>.5||m.p>.3)&&!flip&&l.main;l.e.classList.toggle('up',!!up);l.now=up?'n':flip?'e':'w'}{const w=l.w_||(l.w_=l.e.lastChild.offsetWidth),a=(l.now||l.side)=='e'?x:x-w-10,X=(CW/2+GUT)*m.k,cut=!desk&&m.p<.3&&S.hang<.1&&a<m.X+X&&a+w+10>m.X-X&&y+30>m.Y&&y-14<m.Y+Hp*m.k||!desk&&l.side=='w'&&l.now=='e'&&!l.main;l.cut=cut;l.e.classList.toggle('cut',!!cut)}l.e.style.visibility=q[2]>(m.b>.5?.3:.05)&&S.hang<.2&&!(id=='berkeley'&&(!trip||stay&&(!seen_(...P(LAB.now.lon,LAB.now.lat))||near_)))&&!(!desk&&m.p>.05&&(id=='hefei'||id=='shanghai'))?'visible':'hidden'}
 hint(m);photo.place(n,m);photo.threads();sea.place(m);
 const away=m.p>.9||S.hang>.5||S.at>.5;back.style.visibility=away?'visible':'hidden';back.parentNode.style.visibility=away?'visible':'hidden';$('#zoom').style.display=S.hang<.02?'':'none';/* from one album to all of them */$('#all').style.display=photo.row?'':'none';$('#earth').style.display=S.hang>.5&&!photo.row?'':'none'}

/* ---- where I am now. It is read from status.json, so changing that one file moves the pin, the words and the clock ---- */
/* years are written once the map is near enough (sea.place) */
const yr=t=>`<span class="yr">, ${t}</span>`,LAB={},addLab=(id,name,side,[lon,lat],when='')=>{const e=document.createElement('div');e.className='pin '+side;e.innerHTML='<i></i><span></span>';e.lastChild.innerHTML=name+yr(when);pins.append(e);LAB[id]={e,side,lon,lat,name}};
addLab('hefei','Hefei','w',HOME.hefei,'until 2019');addLab('shanghai','Shanghai','e',HOME.shanghai,'2019–2023');addLab('beijing','Beijing','w',HOME.beijing,'2023–2025');addLab('berkeley','Berkeley','w',HOME.berkeley,'since 2025');addLab('now','','w',HOME.berkeley);
let status=JSON.parse($('#status').textContent),here=null;
const dayIn=tz=>new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date);
function clock(){const s=status.trips.find(x=>dayIn(x.tz)>=x.from&&dayIn(x.tz)<=x.to)||status.home;
 if(s!==here){here=s;const l=LAB.now,sp=l.e.lastChild;l.main=1;l.lon=s.lon;l.lat=s.lat;sp.innerHTML='<b></b><br><time id="now"></time>';sp.firstChild.textContent=s.text+' '+s.place;const away=s!==status.home;trip=away?great(HOME.berkeley,[s.lon,s.lat],60):null}
 $('#now').textContent='It is '+new Intl.DateTimeFormat('en-US',{timeZone:s.tz,hour:'numeric',minute:'2-digit'}).format(new Date)+'.';const o=sun();for(const k in LAB)LAB[k].e.classList.toggle('night',isNight(LAB[k].lon,LAB[k].lat,o));seam.dusk(o);wake()}
if(location.protocol.startsWith('http'))fetch('status.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(s=>{if(s&&s.home){status=s;clock()}}).catch(()=>{});

/* ---- addresses: every state of the page has one, so Back works ---- */
const trail=[];let going=0,from=null,last=null,kept=null;
/* what hangs on the line */const hangs=h=>/^#(photographs|design)\b/.test(h);
const hash=()=>{try{return decodeURIComponent(location.hash)}catch(e){return''}};
function route(){/* an album that has been joined to another is found there */{const[a,b,c]=hash().split('/'),o=a=='#photographs'&&OLD[b];if(o)history.replaceState(history.state,'','#photographs/'+o[0]+(c?'/'+(+c+o[1]):''))}const h=hash();if(h===last)return;const was=last;last=h;/* the view of the map is kept while a sheet or a figure is open */if(was=='#map'&&h&&h!='#map'&&!hangs(h))kept={ox:S.ox,oy:S.oy,z:S.z,far:S.far,chip:T.chip?T.chip.b:S.chip,slon:S.slon,slat:S.slat,y:scrollY,fresh:sea.fresh};going=0;/* the way here is kept with every entry of the history, so that it survives a reload */if(history.state)trail.splice(0,99,...history.state);else{if(trail[trail.length-1]!==h)trail.push(h);history.replaceState(trail,'')}const[a,b,c]=h.slice(1).split('/');
 if(leaf.has(a)){photo.hide();sea.leave();leaf.show(a,b,c)}else{leaf.hide();if(a=='figure'){photo.hide();sea.leave();one.show(FIGS,b-1,'#figure/',$(`.shot[href="#figure/${b|0}"] img`))}else if(hangs(h))photo.show(a,b,c);else{photo.hide();if(!a)kept=null;if(a=='map'||a=='globe'){sea.enter();if(a=='map'&&kept&&!hangs(was)){const{y,fresh,...o}=kept;kept=null;scrollTo(0,y);sea.fresh=fresh;go(o,900)}if(a=='globe'){sea.fresh=1;sea.to(-1)}}else sea.leave()}}}
function visit(h,replace){if(!replace&&h===hash())return;history[replace?'replaceState':'pushState'](null,'',h||location.pathname+location.search);if(replace)trail.pop();route()}
function up(){if(going)return;const h=hash();if(trail.length>1){going=1;history.back()}else visit(h.includes('/')?h.replace(/\/[^/]*$/,''):'',1)}
/* back to the page: one step back if that is where the reader came from */
function leaveTo(){if(going)return;if(trail[trail.length-2]===''){going=1;history.back()}else visit('')}
/* Who has scrolled past the end of the page has read it, and comes back to its beginning; everybody else to the line they left. The map keeps
   its place while the page behind it is turned back */
function home(){const h=hash();if(sea.read||scrollY>E+2){photo.at0=null;const l=sea.la0(),f=Math.max(S.far,sea.on?0:pullAt(scrollY));scrollTo(0,0);set({far:f,oy:sea.on?S.oy+(l-sea.la0())*s0*S.z*Q:S.oy});if(!h)sea.leave()}if(h)leaveTo()}
addEventListener('hashchange',route);addEventListener('popstate',route);back.onclick=home;
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented)return;from=a;if(trail[trail.length-2]===decodeURIComponent(a.hash)){e.preventDefault();history.back()}});
addEventListener('keydown',e=>{if(e.key!='Escape')return;if(hash())up();else if(one.on)one.hide();else if(pull>.3)home()});
/* at the end of the page: there is more below */
const more=$('#more');more.onclick=()=>glide(E+PULL,2600);
function hint(m){const y=scrollY,o=leaf.key||S.open>.02||S.hang>.02||S.at>.02||one.on?0:ramp(E-H*.12,E-H*.02,y)*(1-ramp(.8,.9,m.p));/* it stays under the page all the way down, until the buttons at the top take over *//* and below its last line while the end is still on its way up */more.style.translate=`0 ${m.p>0?Math.min(m.Y+Hp*m.k,H-more.offsetHeight-60)-H*BOT:Math.max(0,E-y)}px`;more.style.opacity=o;more.style.visibility=o>.02?'visible':'hidden'}
let gliding=0;function glide(y,ms=900){y=clamp(y,0,E+PULL);if(still||!ms){scrollTo(0,y);return Promise.resolve()}const a=scrollY,n=performance.now(),id=++gliding;glide.busy=1;return new Promise(r=>{const end=()=>{if(id==gliding)glide.busy=0;r()};(function f(t){if(id!=gliding){glide.busy=0;return r()}const p=clamp((t-n)/ms,0,1);scrollTo(0,mix(a,y,ease(p)));p<1?requestAnimationFrame(f):end()})(n)})}
for(const t of['wheel','touchstart','pointerdown'])addEventListener(t,()=>gliding++,{passive:true});

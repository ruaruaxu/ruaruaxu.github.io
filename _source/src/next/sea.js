/* sea.js: move off the text and the map takes on color. Drag it, or turn the wheel: in, to the places; out, to the globe. */
const marks=$('#marks'),MK=[],mouse={x:-999,y:-999,on:0};
/* at: where the picture of a work lies beside its place, before it makes room for others */
const WAT={xicheng:[.4,-.7],changning:[1.1,-.2],yuyao:[.9,.7],nanjing:[-.2,-.8],jinzhai:[-.9,.6],shenzhen:[-1.1,-.2],huocheng:[0,.7],lhatse:[0,.7],songjiang:[-.9,.5],yangpu:[.7,-.9]};
for(const d of DESIGN)if(d.on)MK.push({k:'design',th:'t-work-'+d.id,b:d.hw,at:WAT[d.id],lon:d.lon,lat:d.lat,t:d.on[0],y:d.on[1],h:'#design/'+d.id,off:{xicheng:[12,-9],changning:[12,-9]}[d.id]||[0,0]});
for(const m of MK){const e=m.e=document.createElement('a');e.className='mk '+m.k;if(m.h)e.href=m.h;e.draggable=false;e.setAttribute('aria-label',m.t+', '+m.y);e.innerHTML='<i></i><img alt="" draggable="false"><span></span>';e.lastChild.innerHTML=m.t+yr(m.y);marks.append(e);e.addEventListener('focus',()=>sea.reach(e,m))}
/* Works without a place are not on the earth: they lie on the moon, which hangs beside the globe in its true size against it (.27). Its
   lit side is tonight's; the moon itself leads to all works. It turns with the globe, and what lies on it goes around with it, while the light
   stays where it is. Five works lie on one face, and more of them on the faces to the side */
const FACE=5,
/* a point of the disc as a place on the ball, and that place seen when the ball has been turned: across, down, and toward the reader */
ball=(x,y,turn=0)=>{const f=Math.asin(-y);return[Math.asin(clamp(x/Math.cos(f),-1,1))+turn,f]},
facing=([l,f],l0,f0)=>{const d=l-l0,c=Math.cos(f)*Math.cos(d);return[Math.cos(f)*Math.sin(d),-(Math.cos(f0)*Math.sin(f)-Math.sin(f0)*c),Math.sin(f0)*Math.sin(f)+Math.cos(f0)*c]};
const moon=document.createElement('div');moon.id='moon';marks.append(moon);
function full(){const FREE=WORKS.filter(d=>d.lon==null),age=((Date.now()/864e5-10962.76)%29.530588)/29.530588,k=Math.cos(2*Math.PI*age)*100,r=age<.5,/* the dark part: half the disc and half an ellipse */dark=`M0-100A100 100 0 0 ${r?0:1} 0 100A${Math.abs(k).toFixed(1)} 100 0 0 ${(k>0)==r?0:1} 0-100`,/* the four phases that are moments last a day before and after */q4=Math.round(age*4),name=Math.abs(age*29.53-q4*7.383)<1?['new moon','first quarter','full moon','last quarter'][q4%4]:['waxing crescent','waxing gibbous','waning gibbous','waning crescent'][Math.floor(age*4)],C=[[-38,-46,17],[30,-62,10],[52,-8,20],[-58,14,11],[-14,58,22],[34,52,9],[4,-8,7],[-74,-18,6],[-44,72,7]].map(c=>[c[0]/100,c[1]/100,c[2]]);moon.pits=[...C.map(([x,y,q])=>[ball(x,y),q]),...C.map(([x,y,q])=>[ball(-x,y*.8,Math.PI),q*1.15]),[ball(0,.1,1.5),15],[ball(0,-.5,-1.6),12]];moon.key='';
 moon.style.setProperty('--m',Math.min(.62,3/Math.min(FREE.length,FACE)).toFixed(3));moon.innerHTML=`<a class="disc" href="#design" draggable="false" aria-label="All designs"><svg viewBox="-101 -101 202 202" aria-hidden="true"><circle r="100" style="fill:var(--lit)"/><path d="${dark}" style="fill:var(--shade)"/><g fill="none" style="stroke:var(--k)" vector-effect="non-scaling-stroke"><circle r="100"/><clipPath id="rim_"><circle r="100"/></clipPath><g clip-path="url(#rim_)">${moon.pits.map(c=>`<ellipse ry="${c[1]}"/>`).join('')}</g></g></svg></a>`+/* a tool shows its logo, anything else its picture */FREE.map(d=>`<a class="mp${LOGO[d.id]?' logo':''}" href="#design/${d.id}" draggable="false" aria-label="${esc(d.name)}, ${d.year}"><img alt="" draggable="false" ${LOGO[d.id]?`src="${LOGO[d.id]}"`:`data-th="t-work-${d.id}"`}><span>${esc(d.name)}</span></a>`).join('')+'<a class="cap_" href="#design" draggable="false" tabindex="-1">[All designs]</a><span class="ph">Phase: '+name+'</span>';thumbs(moon)}
function moonrise(m){const o=ramp(.8,1,m.b)*(1-S.hang);moon.style.visibility=o>.02?'':'hidden';moon.box=null;if(o<=.02)return;if(!moon.firstChild)full();const r=R1*.27,side=W/2-R1>r*2+40,x=side?v.x+R1+Math.min(r+90,(W/2-R1)/2+10):W-r-22,y=side?v.y-R1*.5:/* above the globe, or below it on a short screen */v.y-R1-r-34<r+78&&H-v.y-R1>r*2+70?v.y+R1+r+12:Math.max(v.y-R1-r-34,r+78);
 /* no name runs under it */moon.box=[x-r-4,y-r-24,x+r+4,y+r+30];moon.style.transform=`translate(${x+(1-o)*70}px,${y}px)`;moon.style.opacity=o;moon.style.setProperty('--r',r+'px');/* it rises with the works in front */if(o<.98||!moon.ref)moon.ref=[v.lon,v.lat];const l0=w180(v.lon-moon.ref[0])*D,f0=(v.lat-moon.ref[1])*D,key=[l0.toFixed(3),f0.toFixed(3),r|0].join();if(key==moon.key)return;moon.key=key;
 const lean=(q,k)=>{const t=Math.atan2(q[1],q[0])/D;return`rotate(${t.toFixed(1)}deg) scale(${Math.max(.02,q[2]).toFixed(3)},1) rotate(${(k-t).toFixed(1)}deg)`};
 [...moon.querySelectorAll('ellipse')].forEach((e,i)=>{const[c,w]=moon.pits[i],q=facing(c,l0,f0);e.style.display=q[2]>.03?'':'none';if(q[2]>.03){e.setAttribute('rx',(w*q[2]).toFixed(2));e.setAttribute('transform',`translate(${(q[0]*100).toFixed(2)} ${(q[1]*100).toFixed(2)}) rotate(${(Math.atan2(q[1],q[0])/D).toFixed(1)})`)}});
 [...moon.querySelectorAll('.mp')].forEach((e,i,A)=>{const n=Math.min(FACE,A.length-(i/FACE|0)*FACE),a=(i%FACE/n-.25)*2*Math.PI+.35,w=n>1?.52:0,q=facing(ball(Math.cos(a)*w,Math.sin(a)*w,(i/FACE|0)*2*Math.PI/3),l0,f0);e.style.visibility=q[2]>.06?'':'hidden';e.style.opacity=ramp(.06,.25,q[2]);e.style.transform=`translate(${(q[0]*r).toFixed(1)}px,${(q[1]*r).toFixed(1)}px)`;$('img',e).style.transform='translate(-50%,-50%) '+lean(q,e.matches('.logo')?0:[-4,5,-2,3][i%4])})}
/* the place under a point of the window, at any stage between the flat map and the globe */
function under(x,y){if(v.c<.004)return[v.lon+(x-v.x)/v.s,v.lat-(y-v.y)/v.s/v.q];const R=v.s/(D*v.c),X=(x-v.x)/R,Y=(v.y-y)/R/v.q,r=Math.hypot(X,Y);if(r>.88)return null;const c=Math.asin(r),f0=v.c*v.lat*D,f=Math.asin(Math.cos(c)*Math.sin(f0)+(r?Y*Math.sin(c)*Math.cos(f0)/r:0)),l=Math.atan2(X*Math.sin(c),r*Math.cos(f0)*Math.cos(c)-Y*Math.sin(f0)*Math.sin(c));return[v.lon+l/D/v.c,f/D/v.c]}
/* The page has two sizes. Scrolled out to the globe and back, it shrinks and grows on one and the same way. Once the map itself is moved or
   zoomed by its buttons, the page stays the small sheet on the Pacific, until it is clicked, zoomed into, or left by "Back to the page".
   A short pull at the map, up to PULLED pixels, does not count yet. */
const PULLED=120;
/* how much play on the water it takes until half of the color is there. From then on the wheel belongs to the map instead of the page */
const HALF=.6;
/* where + and - stop: the whole globe, the whole world laid flat, and the neighborhood of where I am. The wheel and two fingers go anywhere
   between them, and a little closer */
const STOPS=[-1,-.5,1.2];
const sea={on:0,gone:0,aim:1,fresh:0,v:[0,0],goal:null,ink:0,
 enter(){if(this.on)return;const p=pullAt(scrollY);this.on=1;this.own=0;this.t0=performance.now();this.ink=1;this.goal=null;this.gone=0;root.classList.add('atsea');gliding++;glide.busy=0;go({at:1},900);
  if(p){this.read=1;this.fresh=1;set({far:p,chip:0,ox:0,oy:0,z:1,slon:0,slat:0});scrollTo(0,E);if(p>.9)this.to(-1,W/2,H/2)}else{this.fresh=0;if(!desk&&!S.oy)go({oy:Math.max(0,(90-this.la0())*s0*Q-cy)},900)}},
 leave(){if(!this.on&&!S.ox&&!S.oy&&!S.far)return;this.on=0;this.read=0;this.ink=0;this.goal=null;this.m=null;root.classList.remove('atsea');this.v=[0,0];if(scrollY>E)scrollTo(0,E);const o={ox:0,oy:0,z:1,at:0,far:0,chip:0};if(S.hang>.98)set({...o,slon:0,slat:0,ink:0});else go(o,1100)},
 la0:()=>mix(TOPLAT,ENDLAT,clamp(scrollY/E,0,1)),
 by(dx,dy){const u=s0*Q*S.z,per=360*s0*S.z;let x=S.ox+dx;if(x>per/2)x-=per;if(x<-per/2)x+=per;const la=this.la0(),hi=(84-la)*u-cy,lo=H-cy-(la+78)*u;/* a world shorter than the window stands in its middle, once the page is out of the way */const mid=(lo+hi)/2,h=lo>hi?S.chip:0;set({ox:x,oy:clamp(S.oy+dy,mix(Math.min(lo,0),mid,h),mix(Math.max(hi,0),mid,h))})},
 /* from now on the center of the window is what is kept */
 sync(){if(S.far>0){set({slon:w180(v.lon-LONC),slat:v.lat-GLAT});this.look(v.lon,v.lat)}},
 center(){const u=s0*S.z;return[LONP-S.ox/u,this.la0()+(cy+S.oy-H*.49)/u/Q]},
 look(lon,lat){const u=s0*S.z;set({ox:w180(LONP-lon)*u,oy:(lat-this.la0())*u*Q-cy+H*.49});this.by(0,0)},
 /* depth: 0 is the page at its own size, above it is closer, below it (to -1) the map curls into the globe */
 depth:()=>S.far>0?-S.far:Math.log(S.z),
 /* move the map under the hand; the same at every depth */
 pan(dx,dy){if(!S.far)return this.by(dx,dy);/* while it is flat the map keeps filling the window, or stands in its middle; the globe turns freely */const w=ramp(.5,.7,S.far),u=v.s*v.q,hi=90-v.y/u,lo=-90+(H-v.y)/u,mid=(lo+hi)/2,lon=v.lon-dx/v.s,lat=clamp(v.lat+dy/u,mix(lo>hi?mid:lo,-80,w),mix(lo>hi?mid:hi,80,w));set({slon:w180(lon-LONC),slat:lat-GLAT});this.look(lon,lat)},
 /* change depth and keep the place under the pointer where it is. While fresh, the way back to the page is exactly the way out */
 dive(d,x=W/2,y=H/2,aim=1){d=clamp(d,-1,Math.log(5));const c0=this.depth(),far0=S.far,paper=aim&&far0>0&&d>=0&&onPaper(x,y)>=0;if(d<0&&!far0&&!S.ox&&!S.oy&&S.z==1&&!S.chip)this.fresh=1;const g_=this.fresh||d<0&&d<c0?null:this.goal!==null&&this.held||under(x,y);if(d<0){if(!S.far&&!this.fresh){const[a,b]=this.center();set({slon:w180(a-LONC),slat:clamp(b,desk?-40:5,50)-GLAT})}set({z:1,far:-d})}else set({far:0,z:Math.exp(d)});
  if(!this.fresh&&!paper&&d>c0&&(d>.02||far0>0))this.shrink();
  if(g_){cam();const q=proj(v)(...g_),most=v.c<.004?1e4:60;if(q[2]>.1)this.pan(clamp(x-q[0],-most,most),clamp(y-q[1],-most,most))}else if(!this.fresh){if(S.far>0){cam();this.pan(0,0)}else this.by(0,0)}if((this.fresh&&far0>0||paper)&&d>=0&&this.on){this.fresh=0;this.goal=null;this.home=performance.now();setTimeout(()=>{if(this.on)leaveTo()},0)}},
 /* on the globe the page is small already, so there nothing is seen to change */
 shrink(){if(T.chip?T.chip.b:S.chip)return;if(S.far>.6)set({chip:1});else/* after the blue line has left the text */go({chip:1},600,ease,(1-S.at)*560)},
 /* a place reached with the Tab key comes to the middle, and the page makes way as it does for a drag */
 reach(e,p){if(this.on&&e.matches(':focus-visible')){this.look(p.lon,p.lat);if(!S.far)this.shrink()}},
 step(way,y){if(!this.on)visit('#map');this.fresh=0;const c=this.goal===null?this.depth():this.goal,L=STOPS.filter(s=>(s-c)*way>.04);if(!L.length)return;const d=way>0?L[0]:L[L.length-1];let T=null;
  /* closer means to where I am now. A map that has been moved by hand stays where it was moved to, unless there is nothing to see there */
  if(way>0&&d>0){T=LAB.now;const g_=this.own&&under(W/2,y);if(g_){const s=s0*Math.exp(d),A=[...ALB,...MK,...Object.values(LAB)],off=p=>{const q=P(p.lon,p.lat);return q[2]>0&&q[1]>0&&q[1]<H?Math.abs(q[0]-W/2):W};
   if(A.some(p=>Math.abs(w180(p.lon-g_[0]))*s<W*.3&&Math.abs(g_[1]-p.lat)*s*Q<H*.3))T=null;else{const p=A.reduce((a,b)=>off(b)<off(a)?b:a);if(off(p)<W*.1)T=p}}}
  this.shrink();this.to(d,W/2,y,0,T)},
 to(d,x,y,aim=1,T=null){const busy=this.goal!==null;/* one turn of the wheel keeps to the place it began on, also past the flat world, which stands where it must *//* or a place is brought to the middle on the way (end) */this.end=T&&[x,y];if(T){this.held=[T.lon,T.lat];const q=P(T.lon,T.lat);if(!still&&q[2]>.1)[x,y]=q}else if(this.goal===null||Math.hypot(x-this.px,y-this.py)>4)this.held=under(x,y);this.aim=aim;this.goal=clamp(d,-1,Math.log(5));this.px=x;this.py=y;
  /* a button sets off gently and arrives gently, in the same time on every screen; pressed again on the way, it keeps its pace */
  this.way=aim?null:{t:performance.now(),c:this.depth(),x,y,ms:1000+350*Math.abs(this.goal-this.depth()),e:busy?out:k=>k*k*(3-2*k)};if(still){this.dive(this.goal,x,y,aim);this.goal=null}wake()},
 /* what I have designed belongs with the cities I have lived in, and is written by the same rules: a name wherever there is room, and the year when near. The cities come first.
    A city is a dot, a work a small square. When near, a work shows one picture, with its name under it (photo.apart) */
 near:false,
 place(m){const near=S.at>.5&&m.b<.5&&S.z>2.2;if(near!=this.near){this.near=near;root.classList.toggle('near',near);for(const k in LAB)LAB[k].w_=0;for(const q of MK)q.w=0;wake()}const g_=ramp(.85,1,m.p),on=Math.max(S.at,g_)*(1-S.hang),globe=m.b>.5;marks.style.visibility=on>.02?'visible':'hidden';marks.style.opacity=on;if(on<=.02)return;moonrise(m);const B=[],hit=b=>B.some(c=>b[0]<c[2]&&b[2]>c[0]&&b[1]<c[3]&&b[3]>c[1]),fs=parseFloat(root.style.getPropertyValue('--f'));
  for(const id in LAB){const l=LAB[id];if(l.e.style.visibility!='visible')continue;const s=l.e.lastChild,w=l.w_||(l.w_=s.offsetWidth),h=s.offsetHeight;if(l.cut)B.push([l.x-6,l.y-6,l.x+6,l.y+6]);else B.push((l.now||l.side)=='n'?[l.x-w-6,l.y-h-10,l.x+8,l.y+6]:(l.now||l.side)=='w'?[l.x-w-10,l.y-h/2-2,l.x+6,l.y+h/2+6]:[l.x-6,l.y-6,l.x+w+10,l.y+h])}const home=B.length;if(moon.box)B.push(moon.box);if(last_&&!globe&&!(last_.card>.5)){const w=(CW/2+GUT)*last_.k;B.push([last_.X-w,last_.Y,last_.X+w,last_.Y+Hp*last_.k])}
  for(const q of PL)if(q.o>.3){B.push([q.x-44*q.k,q.y,q.x+44*q.k,q.y+84*q.k]);if(q.hh>q.b*q.k+4)B.push([q.x-q.nw/2,q.y+q.b*q.k,q.x+q.nw/2,q.y+q.hh])}
  const o=sun(),wk=photo.wk;if(wk>0){for(const q of MK){const e=q.e,x=q.p[0],y=q.p[1],vis=q.p[2]>0&&q.mx>-120&&q.mx<W+120&&q.my>-160&&q.my<H+60;e.style.visibility=vis?'':'hidden';if(!vis)continue;e.style.transform=`translate(${x}px,${y}px)`;const s=e.style;s.setProperty('--x',q.mx-x+'px');s.setProperty('--y',q.my-y+'px');s.setProperty('--w',100*q.k+'px');s.setProperty('--h',q.b*q.k+'px');s.setProperty('--o',wk);const c='mk design'+(isNight(q.lon,q.lat,o)?' night':'');if(e.className!=c)e.className=c}return}
  const L=MK.map(q=>{const p=P(q.lon,q.lat),x=p[0]+q.off[0],y=p[1]+q.off[1];return{q,x,y,z:p[2],d:globe?Math.hypot(x-(mouse.on?mouse.x:v.x),y-(mouse.on?mouse.y:v.y)):0}});if(globe)L.sort((a,b)=>a.d-b.d);
  for(const l of L){const e=l.q.e,over=e.matches(':hover,:focus-visible');let vis=(globe?l.z>.3:l.z>0)&&(over||l.x>-6&&l.x<W+6&&l.y>-6&&l.y<H+6);if(vis&&B.slice(0,home).some(c=>l.x+4>c[0]&&l.x-4<c[2]&&l.y+4>c[1]&&l.y-4<c[3])&&!over)vis=0;e.style.visibility=vis?'':'hidden';if(!vis)continue;e.style.transform=`translate(${l.x}px,${l.y}px)`;
   const w=(l.q.w||(l.q.w=e.lastChild.offsetWidth))+10,h=fs*1.3;let s='';for(const[k,b]of[['e',[l.x+6,l.y-h/2,l.x+6+w,l.y+h/2]],['w',[l.x-w-6,l.y-h/2,l.x-6,l.y+h/2]],['s',[l.x-w/2,l.y+5,l.x+w/2,l.y+5+h]],['n',[l.x-w/2,l.y-5-h,l.x+w/2,l.y-5]]])if(!hit(b)&&(desk||b[0]>0&&b[2]<W)){s=k;B.push(b);break}
   const c='mk '+l.q.k+' '+(s||'e hush')+(isNight(l.q.lon,l.q.lat,o)?' night':'');if(e.className!=c)e.className=c}}};
/* the keyboard may reach a name outside the window; the layers themselves never scroll */
for(const el of[marks,$('#piles')])el.addEventListener('scroll',()=>{el.scrollLeft=el.scrollTop=0});
/* color follows the hand: the farther it has moved over the map, the more there is */
addEventListener('pointermove',e=>{if(e.pointerType=='touch')return;const d=mouse.on?Math.hypot(e.clientX-mouse.x,e.clientY-mouse.y):0;mouse.x=e.clientX;mouse.y=e.clientY;mouse.on=1;if(sea.on)return wake();const t=e.target;if(t.closest&&t.closest('#sea,#piles,#marks,#pins')){if(S.open<.5)sea.ink=Math.min(1,sea.ink+Math.min(d,60)/460)}else sea.ink=0;wake()},{passive:true});
document.documentElement.addEventListener('mouseleave',()=>{mouse.on=0;if(!sea.on)sea.ink=0;wake()});
live.push(()=>{const d=sea.ink-S.ink;if(Math.abs(d)<.004){S.ink=sea.ink;return 0}S.ink+=still?d:clamp(d*.07,-.03,.045);return 1});
live.push(()=>{if(sea.goal===null)return 0;const w=sea.way,c=sea.depth();if(w){const k=Math.min(1,(performance.now()-w.t)/w.ms),e=w.e(k);if(sea.end){sea.px=mix(w.x,sea.end[0],e);sea.py=mix(w.y,sea.end[1],e)}
 if(k==1){sea.dive(sea.goal,sea.px,sea.py,sea.aim);sea.goal=sea.way=null;return 0}let n=mix(w.c,sea.goal,e);if(c*n<0)n=c>0?-1e-4:0;sea.dive(n,sea.px,sea.py,sea.aim);return 1}
 const d=sea.goal-c;if(sea.end){const k=Math.abs(d)<.002?1:.2;sea.px+=(sea.end[0]-sea.px)*k;sea.py+=(sea.end[1]-sea.py)*k}if(Math.abs(d)<.002){sea.dive(sea.goal,sea.px,sea.py,sea.aim);sea.goal=null;return 0}let n=c+d*.2;if(c*n<0)n=c>0?-1e-4:0;sea.dive(n,sea.px,sea.py,sea.aim);return 1});
/* one hand on the water */
const hand=new Map;let drag=null,pinch=0,quiet=0,rolled=0;addEventListener('scroll',()=>{rolled=performance.now();if(sea.on&&scrollY>E+1)scrollTo(0,E);/* scrolled all the way out: from here the wheel is a zoom */if(!sea.on&&(scrollY-E)/PULL>.985&&S.hang<.01&&!S.open)visit('#map')},{passive:true});
for(const b of $$('#zoom button'))b.onclick=()=>sea.step(+b.dataset.z,H*.49);
const mode=()=>S.hang>.5?'line':'sea';
cv.addEventListener('pointerdown',e=>{if(e.button)return;cv.setPointerCapture(e.pointerId);hand.set(e.pointerId,[e.clientX,e.clientY]);both();drag={X:0,Y:0,d:0,m:mode(),k:e.pointerType,t:performance.now()};sea.v=[0,0];sea.m=null;pinch=0;cv.classList.add('held')});
/* two fingers always belong to the water, also when one of them came down on a print or a name */
function both(){if(hand.size>1)for(const id of hand.keys())try{cv.setPointerCapture(id)}catch(x){}}
/* pins, prints and names lie on the water: a drag may start on them too */
for(const el of[marks,$('#piles'),pins])el.addEventListener('pointerdown',e=>{if(e.button||S.hang>.5)return;hand.set(e.pointerId,[e.clientX,e.clientY]);drag={X:0,Y:0,d:0,m:mode(),k:e.pointerType,t:performance.now(),late:hand.size>1?null:[e.clientX,e.clientY]};both();pinch=0;sea.v=[0,0];sea.m=null});
addEventListener('pointermove',e=>{if(drag&&drag.late&&Math.hypot(e.clientX-drag.late[0],e.clientY-drag.late[1])>5){drag.late=null;try{cv.setPointerCapture(e.pointerId)}catch(x){}}});
for(const k of['pointerup','pointercancel'])addEventListener(k,e=>{hand.delete(e.pointerId);if(!hand.size)drag=null});
cv.addEventListener('pointermove',e=>{if(!drag)return hover(e);if(drag.late)return;const p=hand.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];hand.set(e.pointerId,[e.clientX,e.clientY]);
 if(hand.size==2){const b=[...hand].find(h=>h[0]!=e.pointerId)[1],d=Math.hypot(e.clientX-b[0],e.clientY-b[1]);if(pinch&&drag.m!='line'){if(!sea.on)visit('#map');sea.fresh=0;sea.own=1;const c=sea.depth(),k=Math.log(d/pinch);sea.dive(c+k*(c+k<0?.6:1),(e.clientX+b[0])/2,(e.clientY+b[1])/2)}pinch=d;drag.d+=9;return}
 drag.X+=dx;drag.Y+=dy;drag.d+=Math.abs(dx)+Math.abs(dy);if(drag.d<5)return;
 if(drag.k=='touch'&&drag.m=='sea'&&!sea.on&&(scrollY>E||Math.abs(drag.X)<8||Math.abs(drag.X)<Math.abs(drag.Y)*1.5)){sea.v=[0,0];return}
 /* on a globe not yet turned, a finger moving down leads back to the page, and the rest of the flick that led here does not turn it */
 if(drag.k=='touch'&&drag.m=='sea'&&sea.fresh&&Math.abs(drag.Y)>Math.abs(drag.X)*1.5&&(drag.Y>0||performance.now()-sea.t0<1000)){sea.v=[0,0];if(drag.Y>60){drag=null;home()}return}
 sea.v=[mix(sea.v[0],dx,.5),mix(sea.v[1],dy,.5)];drag.t=performance.now();push(drag.m,dx,dy,drag.k)});
/* once the ocean has been dragged and the hand rests, a few words under the buttons say that the map can also be made smaller. They are said once,
   and leave as soon as the map is zoomed */
let told=0,rest=0;
function outward(){if(told)return;clearTimeout(rest);rest=setTimeout(()=>{if(told||!sea.on||S.hang>.01)return;if(hand.size)return outward();told=1;const d=sea.depth();if(Math.abs(d)>.1)return;const el=$('#out'),t0=performance.now();el.classList.add('yes');
 const w=setInterval(()=>{if(sea.on&&S.hang<.01&&!S.open&&Math.abs(sea.depth()-d)<.06&&performance.now()-t0<8000)return;clearInterval(w);el.classList.remove('yes')},120)},650)}
function push(m,dx,dy,kind){if(m=='line')photo.by(dx);else{if(!sea.on)visit('#map');sea.goal=null;sea.fresh=0;sea.pan(dx,dy);sea.gone+=Math.hypot(dx,dy);sea.own=1;if(sea.gone>PULLED){sea.shrink();outward()}}}
function release(e){hand.delete(e.pointerId);pinch=0;if(!drag||hand.size)return;const d=drag;drag=null;cv.classList.remove('held');cv.blur();if(e.type=='pointercancel')sea.v=[0,0];else if(d.d<5)tap(e);else if(performance.now()-d.t<60&&!still){sea.m=d.m;sea.kind=d.k}else sea.v=[0,0];wake()}
cv.addEventListener('pointerup',release);cv.addEventListener('pointercancel',release);
live.push(()=>{if(drag||!sea.m)return 0;const a=sea.v;if(Math.hypot(...a)<.15||sea.m!=mode()){sea.m=null;return 0}push(sea.m,a[0],a[1],sea.kind);sea.v=[a[0]*.94,a[1]*.94];return 1});
cv.addEventListener('dblclick',e=>{if(mode()=='line'||onPaper(e.clientX,e.clientY)>=0)return;if(!sea.on)visit('#map');sea.fresh=0;sea.own=1;sea.to(sea.depth()<-.05?0:sea.depth()+.8,e.clientX,e.clientY)});
addEventListener('wheel',e=>{const el=e.target;if(el.closest('.row,#one,#leaf'))return;const k=e.deltaMode?18:1,dx=e.deltaX*k,dy=e.deltaY*k,side=Math.abs(dx)>Math.abs(dy)*1.3,now=performance.now();
 if(S.hang>.5){e.preventDefault();photo.by(-(side?dx:dy));return}
 if(!sea.on&&scrollY>E+2)return;
 const zoom=()=>{e.preventDefault();if(!sea.fresh)sea.own=1;const c=sea.goal===null?sea.depth():sea.goal,w=-clamp(dy,-80,80)*(e.ctrlKey?.012:.0028);sea.to(c+w*(c<0||c==0&&w<0?.6:1),e.clientX,e.clientY)};
 /* over the text at its own size the wheel is for reading */
 if(sea.on&&el.closest('#sheet')&&Math.abs(sea.depth())<.03&&sea.goal===null&&!e.ctrlKey){sea.home=now;leaveTo();return}
 /* the rest of the same turn of the wheel belongs to the page */
 if(sea.home&&now-sea.home<260){sea.home=now;return}
 if(sea.on){if(side){e.preventDefault();sea.fresh=0;push(mode(),-dx,-dy*.3)}else zoom();return}
 if(S.open>.02)return;if(el.closest('#sea,#piles,#marks,#pins')&&(e.ctrlKey||S.ink>HALF&&now-rolled>400&&!side)){visit('#map');zoom();return}
 if(now-quiet>160)sea.acc=0;quiet=now;if(side){e.preventDefault();sea.acc=(sea.acc||0)+Math.abs(dx);if(sea.acc>40){visit('#map');sea.by(-dx,0)}}},{passive:false});
cv.tabIndex=0;cv.addEventListener('keydown',e=>{if(e.metaKey||e.altKey||e.ctrlKey)return;const d={ArrowLeft:[70,0],ArrowRight:[-70,0],ArrowUp:[0,70],ArrowDown:[0,-70]}[e.key],m=mode();if(d&&(m!='sea'||sea.on||d[0])){e.preventDefault();push(m,...d)}else if(m!='line'&&'+=-'.includes(e.key)){e.preventDefault();sea.step(e.key=='-'?-1:1,H*.49)}});
/* what the pointer is near: the blue line, or the small page */
const near=(x,y,r=9)=>{if(S.hang>.01||pull>.02||S.at>.5||S.open>.5)return-1;const f=string(performance.now()),N=LEGS[2].length/2-1;let a=f(0);for(let i=1;i<=N;i++){const b=f(i),l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,t=clamp(((x-a[0])*(b[0]-a[0])+(y-a[1])*(b[1]-a[1]))/l/l,0,1);if(Math.hypot(a[0]+t*(b[0]-a[0])-x,a[1]+t*(b[1]-a[1])-y)<r)return(i-1+t)/N;a=b}return-1};
function onPaper(x,y){if(last_&&(last_.card>.5||S.chip>.5)&&v.c<=.99&&(S.hang<.01||S.hang>.9&&S.row<.1)){const w=(CW/2+GUT)*last_.k,t=(y-last_.Y)/(last_.k*Hp),turn=360*v.s;let dx=x-last_.X;dx-=turn*Math.round(dx/turn);return Math.abs(dx)<w&&t>0&&t<1?t:-1}
 if(v.c>.99&&S.hang<.01){const h1=2*R1*Math.sin(34*D),dx=(x-v.x)/R1,dy=-(y-v.y)/R1,r=Math.hypot(dx,dy);if(r>=1)return-1;const c=Math.asin(r),f0=v.lat*D,la=Math.asin(Math.cos(c)*Math.sin(f0)+(r?dy*Math.sin(c)*Math.cos(f0)/r:0))/D,lo=v.lon+Math.atan2(dx*Math.sin(c),r*Math.cos(f0)*Math.cos(c)-dy*Math.sin(f0)*Math.sin(c))/D,k=h1/Hp,hw=(CW+2*GUT)/2*k/v.s+1,hh=Hp/2*k/v.s;if(Math.abs(w180(lo-LONC))>hw||Math.abs(la-GLAT)>hh+1)return-1;return clamp(.5-(la-GLAT)/hh/2,0,1)}
 return-1}
function hover(e){const f=near(e.clientX,e.clientY,S.bunt>.5?26:8);cv.style.cursor=f>=0||onPaper(e.clientX,e.clientY)>=0?'pointer':'';photo.bunt(f>=0&&!sea.on)}
cv.addEventListener('pointerleave',()=>photo.bunt(0));
/* The small page works like a map of the page: click a part of it and you land there. */
function tap(e){const x=e.clientX,y=e.clientY,p=onPaper(x,y);if(p>=0){const t=clamp(p*Hp+TOP-H*.32,0,E);if(S.hang>.5){photo.at0=null;scrollTo(0,t);visit('')}else if(sea.on){visit('');glide(t,1100)}else glide(t,1700);return}if(near(x,y,12)>=0)visit('#photographs')}
/* nobody can see that the ocean moves: a few words beside the pointer say so. They come and go with the color of the water, every time, so
   they too are only for a hand that plays with it. At the line they make way for the prints, and
   near the end of the page the other hint has the word */
{const el=$('#pull');let here=0,was=0;
 addEventListener('pointermove',e=>{if(e.pointerType!='mouse'||e.buttons||!e.target.closest||!e.target.closest('#sea,#piles,#marks,#pins'))return;here=1;
  const w=el.offsetWidth,x=e.clientX+16+w>W-8?e.clientX-w-12:e.clientX+16;el.style.transform=`translate(${x}px,${Math.min(e.clientY+14,H-34)}px)`},{passive:true});
 live.push(()=>{const o=here&&!sea.on&&S.open<=.02&&S.hang<=.02&&!one.on?ramp(.2,1,S.ink)*(1-S.bunt)*(1-ramp(E-H*.25,E-H*.15,scrollY)):0;if(o!=was)el.style.opacity=was=o;return 0})}

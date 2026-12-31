/* map.js: one hand-written world. A flat map at c = 0, a globe at c = 1, and everything in between. No libraries. */
const D=Math.PI/180,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,ramp=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)},ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,out=t=>1-Math.pow(1-t,3);
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,w180=l=>((l+180)%360+360)%360-180;
/* The projection: an orthographic globe whose angles are scaled by c. As c goes to 0 it becomes the plain flat map. */
function proj(v){const{lon,lat,s,c,x,y,q}=v;
 if(c<.004)return(a,b)=>{const l=w180(a-lon);return[x+l*s,y-(b-lat)*s*q,1,l]};
 const R=s/(D*c),f0=c*lat*D,s0=Math.sin(f0),c0=Math.cos(f0);
 return(a,b)=>{const l=w180(a-lon),m=l*D*c,f=b*D*c,cf=Math.cos(f),sf=Math.sin(f),k=Math.cos(m);return[x+R*cf*Math.sin(m),y-q*R*(c0*sf-s0*cf*k),s0*sf+c0*cf*k,l]}}
function trace(g,P,p,from=0,to=p.length){let on=0,pl=0;for(let i=from;i<to;i+=2){const q=P(p[i],p[i+1]);if(q[2]<0){on=0;continue}if(on&&Math.abs(q[3]-pl)<180)g.lineTo(q[0],q[1]);else g.moveTo(q[0],q[1]);on=1;pl=q[3]}}
const BOX=COAST.map(r=>{let a=999,b=999,c=-999,d=-999;for(let i=0;i<r.length;i+=2){a=Math.min(a,r[i]);c=Math.max(c,r[i]);b=Math.min(b,r[i+1]);d=Math.max(d,r[i+1])}return[a,b,c,d]});
/* islets too small to read as islands are left out until you come closer; Hawaii always stays */
const SPECK=BOX.map(b=>Math.hypot(b[2]-b[0],b[3]-b[1])<.85&&!(b[0]>-160&&b[2]<-154&&b[1]>18&&b[3]<23));
/* the coastline as one path, made once for a frame and drawn twice: by day and, inside the night, once more */
function coastPath(P,v,W,H){const p=new Path2D,plain=v.s<20;const flat=v.c<.004,hx=W/2/v.s+Math.abs(v.x-W/2)/v.s,top=v.lat+v.y/(v.s*v.q),bot=v.lat-(H-v.y)/(v.s*v.q);
 COAST.forEach((r,i)=>{if(plain&&SPECK[i])return;if(flat){const b=BOX[i];if(b[1]>top||b[3]<bot)return;if(b[2]-b[0]<180){const m=(b[0]+b[2])/2,h=(b[2]-b[0])/2;if(Math.abs(w180(m-v.lon))-h>hx)return}}trace(p,P,r)});return p}
function great(a,b,n=90){const e=p=>[Math.cos(p[1]*D)*Math.cos(p[0]*D),Math.cos(p[1]*D)*Math.sin(p[0]*D),Math.sin(p[1]*D)],A=e(a),B=e(b),w=Math.acos(clamp(A[0]*B[0]+A[1]*B[1]+A[2]*B[2],-1,1)),o=[];for(let i=0;i<=n;i++){const t=i/n,s=Math.sin((1-t)*w)/Math.sin(w),q=Math.sin(t*w)/Math.sin(w),x=A[0]*s+B[0]*q,y=A[1]*s+B[1]*q,z=A[2]*s+B[2]*q;o.push(Math.atan2(y,x)/D,Math.asin(z)/D)}return o}
/* Where the sun stands right now. */
function sun(d=new Date){const day=(d-Date.UTC(d.getUTCFullYear(),0,0))/864e5,h=d.getUTCHours()+d.getUTCMinutes()/60,b=2*Math.PI*(day-81)/365,eq=9.87*Math.sin(2*b)-7.53*Math.cos(b)-1.5*Math.sin(b);return{lat:-23.44*Math.cos(2*Math.PI*(day+10)/365.25),lon:(12-h-eq/60)*15}}
const isNight=(lon,lat,o=sun())=>Math.sin(lat*D)*Math.sin(o.lat*D)+Math.cos(lat*D)*Math.cos(o.lat*D)*Math.cos((lon-o.lon)*D)<-.0145;
/* ---- the filled map, in the way of an engraved chart: water is ruled with fine slanting lines, land is left white, night is a gray wash.
   The only color is the blue line, which turns yellow where it crosses the night ---- */
const INKS=[{paper:'#fff',ink:'#000',blue:'#00e',rule:'#a9a9a9',sea:'',land:'#fff',nsea:'#cbcbcb',nland:'#dfdfdf',ncard:'#ececec',nroute:'#cf9b00'},
 /* the dark version: day is a gray and night is black, so that night is still the darker of the two */{paper:'#000',ink:'#e6e6e6',blue:'#8ab4ff',rule:'#484848',sea:'#121212',land:'#272727',nsea:'#000',nland:'#0e0e0e',ncard:'#000',nroute:'#e8b930'}],
 INK={...INKS[+document.documentElement.classList.contains('dark')]};
/* the ruling is a small tile; it travels with the map when the map is moved and keeps its spacing when the map is scaled */
const water={x:0,y:0,p:null,d:0,fill(g,v,dpr){const n=6;if(this.d!=dpr){this.d=dpr;const c=document.createElement('canvas'),k=c.width=c.height=Math.round(n*dpr),t=c.getContext('2d');t.strokeStyle=INK.rule;t.lineWidth=Math.max(1,.55*dpr);t.beginPath();for(const o of[-k,0,k]){t.moveTo(o-1,k+1);t.lineTo(o+k+1,-1)}t.stroke();this.p=g.createPattern(c,'repeat');this.k=n/k}
 if(this.l!==undefined){this.x=(this.x-w180(v.lon-this.l)*v.s)%n;this.y=(this.y+(v.lat-this.a)*v.s*v.q)%n}this.l=v.lon;this.a=v.lat;this.p.setTransform(new DOMMatrix().translate(this.x,this.y).scale(this.k));return this.p}};
/* how far east and west a parallel can be seen */
const reach=(v,b)=>{if(v.c<.004)return 180;const f0=v.c*v.lat*D,k=-Math.tan(f0)*Math.tan(b*D*v.c);return k>=1?0:k<=-1?180:Math.min(180,Math.acos(k)/D/v.c)};
/* a region between two meridians on every parallel, as one smooth outline; half(b) gives its half width around the longitude m */
function belt(P,v,m,half){const p=new Path2D,top=v.c>.7?mix(1,1/v.c,ramp(.75,.97,v.c)):1,at=(l,b)=>P(v.lon+clamp(l,-179.999,179.999),Math.abs(b)==90?b*top:b);
 for(const d of m===null?[0]:[-360,0,360]){let L=[],R=[];const flush=()=>{if(L.length>1){const row=(b,a,e)=>{const n=Math.max(2,Math.ceil(Math.abs(e-a)/4)),o=[];for(let i=0;i<=n;i++)o.push(at(mix(a,e,i/n),b));return o},first=L[0],last=L[L.length-1],q=[...L.map(x=>at(x[1],x[0])),...row(last[0],last[1],R[R.length-1][1]),...R.map(x=>at(x[1],x[0])).reverse(),...row(first[0],R[0][1],first[1])];q.forEach((x,i)=>i?p.lineTo(x[0],x[1]):p.moveTo(x[0],x[1]));p.closePath()}L=[];R=[]};
  for(let b=-90,st=.25;b<=90;b+=st){const w=reach(v,clamp(b,-89.99,89.99)),h=half(b),a=m===null?-w:Math.max(m-h+d,-w),e=m===null?w:Math.min(m+h+d,w);if(w>0&&h>0&&e>a){L.push([b,a]);R.push([b,e])}else flush()}flush()}
 return p}
const seaShape=(P,v)=>{if(v.c>.996){const p=new Path2D;p.arc(v.x,v.y,v.s/D/v.c,0,7);return p}return belt(P,v,null,()=>180)};
const nightShape=(P,v,o)=>belt(P,v,w180(o.lon+180-v.lon),b=>{const t=Math.tan(clamp(b,-89.99,89.99)*D)*Math.tan(o.lat*D);return t>=1?0:t<=-1?180:Math.acos(t)/D});
/* the land as closed shapes; what lies behind the horizon is drawn onto it */
const RING=COAST.map(r=>{const o=[r[0]];for(let i=2;i<r.length;i+=2)o.push(o[o.length-1]+w180(r[i]-r[i-2]));const whole=Math.abs(o[o.length-1]-o[0])>300;/* how far west and east it reaches never changes */let lo=1e9,hi=-1e9;for(const l of o){if(l<lo)lo=l;if(l>hi)hi=l}return{o,whole,lo,hi}});
/* two points behind the horizon are joined along the rim, never straight across the face of the globe; x[2] is the angle of a point on the rim */
function rim(q,x,v,R){const a=q.length&&q[q.length-1][2];if(q.length&&a!==undefined&&x[2]!==undefined){let d=x[2]-a;d-=2*Math.PI*Math.round(d/2/Math.PI);const n=Math.floor(Math.abs(d)/.04);for(let i=1;i<=n;i++){const h=a+d*i/(n+1);q.push([v.x+R*Math.cos(h),v.y-v.q*R*Math.sin(h),h])}}q.push(x)}
function landShape(v,W,H){const p=new Path2D,flat=v.c<.004,plain=v.s<20,R=flat?0:v.s/(D*v.c),f0=v.c*v.lat*D,s0=Math.sin(f0),c0=Math.cos(f0),hx=W/2/v.s,top=v.lat+v.y/(v.s*v.q),bot=v.lat-(H-v.y)/(v.s*v.q);
 const put=(l,b)=>{l=clamp(l,-179.9999,179.9999);if(flat)return[v.x+l*v.s,v.y-(b-v.lat)*v.s*v.q];const m=l*D*v.c,f=b*D*v.c,cf=Math.cos(f),sf=Math.sin(f),k=Math.cos(m);let x=cf*Math.sin(m),y=c0*sf-s0*cf*k;if(s0*sf+c0*cf*k<0){const n=Math.hypot(x,y)||1;x/=n;y/=n;return[v.x+R*x,v.y-v.q*R*y,Math.atan2(y,x)]}put.seen=1;return[v.x+R*x,v.y-v.q*R*y]};
 const join=(q,x)=>rim(q,x,v,R);
 COAST.forEach((r,i)=>{if(plain&&SPECK[i])return;const{o,whole,lo,hi}=RING[i],B=BOX[i];if(flat&&(B[1]>top||B[3]<bot))return;const base=w180(o[0]-v.lon)-o[0];
  for(const d of[-360,0,360]){const a=base+d;if(hi+a<=-180||lo+a>=180)continue;if(flat&&(hi+a<-hx-1||lo+a>hx+1))continue;const q=[];put.seen=flat;for(let j=0;j<o.length;j++)join(q,put(o[j]+a,r[j*2+1]));if(whole){const e=o[o.length-1]+a,f=o[0]+a;for(let j=0;j<=24;j++)join(q,put(mix(e,f,j/24),-90))}join(q,q[0]);
   if(!put.seen)continue;/* no closePath: filling closes every shape by itself, and closePath measures the whole path each time, which is slow */
   q.forEach((x,j)=>j?p.lineTo(x[0],x[1]):p.moveTo(x[0],x[1]))}});
 return p}

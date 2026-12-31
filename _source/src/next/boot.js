/* boot.js */
/* quick: nothing is animated. first: the address the visitor came with is being opened, and the focus stays where it is */
let quick=still,first=false;const gliding_=()=>glide.busy;let seen=[0,0];
addEventListener('scroll',wake,{passive:true});addEventListener('resize',size);document.fonts.ready.then(size);size();clock();setInterval(clock,1e4);
if('scrollRestoration'in history)history.scrollRestoration='manual';
quick=first=true;route();quick=still;first=false;seen=[W,H];
/* where the reading is in a second sheet, drawn as a box plot on its edge: the whiskers are the whole text, the box is the part in the window.
   The box can be dragged. The first page has none: there the map already moves with the reading */
const readEl=$('#read'),box=readEl.firstChild;
function progress(){const l=leaf.el,on=leaf.key&&S.open>.97&&!one.on&&l.scrollHeight*.97>l.clientHeight;if(on){/* it belongs to the sheet: centered on the part of it that shows when it hangs unscrolled */
  const y0=parseFloat(l.style.getPropertyValue('--y'))||0,y1=Math.min(H,y0+$('.paper',l).offsetHeight),rh=Math.round(Math.min(H*.34,(y1-y0)*.6));readEl.style.height=rh+'px';readEl.style.top=Math.round((y0+y1-rh)/2)+'px';
  const p=clamp(l.scrollTop/(l.scrollHeight-l.clientHeight),0,1),h=readEl.clientHeight,b=Math.max(12,h*l.clientHeight/l.scrollHeight);
  readEl.style.left=Math.min(leafX+LW+GUT,W-(desk?8:5))+'px';box.style.height=b+'px';box.style.transform=`translateY(${(p*(h-b)).toFixed(1)}px)`}readEl.style.opacity=on?1:0;readEl.style.pointerEvents=on?'auto':'none'}
live.push(()=>{progress();return 0});leaf.el.addEventListener('scroll',progress,{passive:true});
{let d=null;const move=e=>{if(d===null)return;const r=readEl.getBoundingClientRect(),l=leaf.el;l.scrollTop=clamp((e.clientY-d-r.top)/(r.height-box.offsetHeight),0,1)*(l.scrollHeight-l.clientHeight)};
 readEl.addEventListener('pointerdown',e=>{const r=box.getBoundingClientRect();d=e.clientY>=r.top&&e.clientY<=r.bottom?e.clientY-r.top:r.height/2;readEl.setPointerCapture(e.pointerId);e.preventDefault();move(e)});readEl.addEventListener('pointermove',move);for(const k of['pointerup','pointercancel'])readEl.addEventListener(k,()=>d=null)}
/* a new window size: everything that is open is laid out again where it was */
after.push(()=>{for(const k in LAB)LAB[k].w_=0;for(const q of MK)q.w=0;for(const q of PL)q.nw=q.nh=0;if(leaf.key){leaf.tie(leaf.a,1)}
 const big=W!=seen[0]||Math.abs(H-seen[1])>120;seen=[W,H];if(!big)return;const k=quick;quick=true;
 if(photo.row){const o=photo.row,f=o.scrollLeft/Math.max(1,o.scrollWidth-o.clientWidth),q=photo.q(photo.cur);o.remove();photo.row=null;photo.cur=null;photo.open(q);photo.row.scrollLeft=f*(photo.row.scrollWidth-W)}
 if(one.on){one.show(one.L,one.i,one.base);one.el.focus({preventScroll:true})}quick=k});
/* photographs opened from a link hang from a line that is already there */if(!still)hangs(hash())?set({route:3}):go({route:3},2600,ease,300);
/* day and night: the page follows the visitor's system until the visitor chooses, and then it remembers */
{const b=$('#tone'),q=matchMedia('(prefers-color-scheme:dark)'),mine_=()=>{try{return localStorage.tone}catch(e){}},put=d=>{root.classList.toggle('dark',d);Object.assign(INK,INKS[+d]);water.d=0;seam.dusk(sun());b.textContent=d?'[Light]':'[Dark]';wake()};put(root.classList.contains('dark'));
 b.addEventListener('click',()=>{const d=!root.classList.contains('dark');put(d);try{localStorage.tone=d?'dark':'light'}catch(e){}});q.addEventListener('change',()=>mine_()||put(q.matches))}

/* eggs.js: small things that stay hidden until you point at them. All of them are silent. */
const egg=(k,on,off)=>$$(`#sheet [data-egg="${k}"]`).forEach(e=>{let up=0;const i=ev=>{if(!up){up=1;on(e,ev)}},o=()=>{if(up){up=0;off&&off(e)}};e.addEventListener('pointerenter',i);e.addEventListener('pointerleave',o);if(e.matches('a')){e.addEventListener('focus',()=>e.matches(':focus-visible')&&i());e.addEventListener('blur',o)}});
/* an emoji comes out over the word, on the line of text the pointer is on, does one thing and is gone. Where letters can play the part themselves
   (Blur, Oasis, Radiohead, the ring) there is none. Without motion it only shows for a moment */
const POP={up:[[0,.2,0,.3,0],[0,-.15,1,1.15,.2],[0,0,1,1,.32],[0,0,1,1,.8],[0,-.1,0,.8,1]],
 rock:[[0,.2,0,.3,0],[0,-.1,1,1.1,.16,-16],[0,0,1,1,.32,14],[0,0,1,1,.48,-12],[0,0,1,1,.64,9],[0,0,1,1,.82,0],[0,-.1,0,.8,1]],
 flash:[[0,.2,0,.3,0],[0,0,1,1,.22],[0,0,1,1,.42],[0,0,1,1.25,.48,0,2.6],[0,0,1,1,.6],[0,0,1,1,.84],[0,-.1,0,.8,1]],
 rise:[[0,.3,0,.5,0],[.12,-.2,1,.85,.25,8],[-.1,-.8,1,.9,.65,-8],[.05,-1.3,0,.9,1,6]],
 fly:[[0,.25,0,.8,0],[.12,.05,1,1,.12],[.88,-.45,1,1,.86],[1,-.6,0,.9,1]],
 ski:[[0,-.75,0,1,0],[.08,-.68,1,1,.08,14],[.28,-.4,1,1,.28,-10],[.5,-.42,1,1,.5,14],[.72,-.12,1,1,.72,-10],[.92,-.02,1,1,.92,6],[1,0,0,1,1]],
 slide:[[0,.12,0,1,0],[.1,.12,1,1,.1],[.5,.12,1,1,.5],[.62,-.4,1,1,.62,-18],[.74,.12,1,1,.74],[.9,.12,1,1,.9],[1,.12,0,1,1]]};
function emote(e,ch,how,ev,ms=1500){const R=[...e.getClientRects()],r=ev&&R.find(q=>ev.clientY>=q.top-2&&ev.clientY<=q.bottom+2)||R[0],across=how=='fly'||how=='slide'||how=='ski',f=parseFloat(getComputedStyle(e).fontSize),i=document.createElement('i');if(!r)return;
 i.className='pop';i.textContent=ch;i.setAttribute('aria-hidden','true');i.style.fontSize=f*.95+'px';i.style.left=(across?r.left:how=='rise'?r.left+r.width/2:clamp(ev?ev.clientX:r.left+r.width/2,r.left+f*.5,r.right-f*.5))+'px';i.style.top=r.top+'px';document.body.append(i);
 const at=(x,y,o,k,t,a=0,b=1)=>({transform:`translate(-50%,-85%) translate(${(across?x*r.width:x*f).toFixed(1)}px,${(y*f).toFixed(1)}px) rotate(${a}deg) scale(${k})`,opacity:o,filter:`brightness(${b})`,offset:t});
 if(still){i.style.transform=at(across?.5:0,0,1,1,0).transform;setTimeout(()=>i.remove(),1100);return}
 i.animate(POP[how].map(p=>at(...p)),{duration:ms,easing:'ease-out',fill:'both'}).onfinish=()=>i.remove()}
for(const[k,ch,how,ms]of[['velvet','🍌','rock'],['nmh','✈️','fly',1900],['mitty','🛹','slide',1900],['yiyi','📷','flash'],['guitar','🎸','rock'],['spicy','🌶️','rock'],['ski','⛷️','ski',2000]])$$(`#sheet [data-egg="${k}"]`).forEach(e=>{let t=0;e.addEventListener('pointerenter',v=>{const n=performance.now();if(n-t<(ms||1500))return;t=n;const at=$('.at',e);emote(at||e,ch,how,at?null:v,ms);/* and somebody on a board behind */if(k=='ski')setTimeout(()=>emote(e,'🏂',how,v,ms),480)});e.addEventListener('click',()=>{})});
/* phones show what happens on hover only for things that can be tapped */
$$('#sheet .fav').forEach(e=>e.addEventListener('click',()=>{}));
/* there is one ring */
$$('#sheet [data-egg="lotr"]').forEach(e=>{e.innerHTML='The L<span class="ring">o</span>rd of the Rings'});
/* a super ball, let go from the word; it comes back */
egg('longvac',e=>{if(still||$('.ball'))return;const r=e.getBoundingClientRect(),b=document.createElement('i');b.className='ball';document.body.append(b);const x0=r.right-8,y0=r.bottom,h=H-12-y0,k=.55;let t0=performance.now();const T1=Math.sqrt(2*Math.max(h,40)/2600);(function f(n){const t=(n-t0)/1000,q=t<T1?h*(t/T1)**2:h*(1-(1-((t-T1)/T1-1)**2)*(t<3*T1?1:0));if(t>=2*T1)return b.remove();b.style.transform=`translate(${x0+Math.sin(t/T1*Math.PI/2)*14}px,${y0+clamp(q,0,h)}px)`;requestAnimationFrame(f)})(t0)});
/* a band that comes apart in the middle, and gets back together */
$$('#sheet [data-egg="oasis"]').forEach(e=>{e.innerHTML='<span class="half">Oa</span><span class="half">sis</span>'});
/* Everything in Its Right Place: the letters lose theirs and find them again, one by one; a small note says which song it is */
$$('#sheet [data-egg="radiohead"]').forEach(e=>{const w=e.textContent,to=[4,7,1,8,0,5,2,6,3];e.setAttribute('role','img');e.setAttribute('aria-label',w);e.innerHTML=`<span class="rp" aria-hidden="true">${[...w].map(c=>`<i>${c}</i>`).join('')}</span><span class="note" aria-hidden="true">♪ Everything in Its Right Place, <i>Kid A</i></span>`;
 const L=$$('.rp i',e);let busy=0;const run=()=>{if(busy||still)return;busy=1;const x=L.map(i=>i.offsetLeft+i.offsetWidth/2);let end;L.forEach((i,k)=>{const d=x[to[k]]-x[k],T=2300,b=.52+k*.05,far=`translate(${d}px,${k%2?-3:3}px) rotate(${(k%3-1)*9}deg)`;end=i.animate([{transform:'none',offset:0,easing:'cubic-bezier(.4,0,.2,1)'},{transform:far,offset:.24},{transform:far,offset:b-.1,easing:'cubic-bezier(.3,0,.2,1)'},{transform:'none',offset:b},{transform:'none',offset:1}],{duration:T})});end.onfinish=()=>busy=0};
 e.addEventListener('pointerenter',run);e.addEventListener('focus',run)});
/* a note stands at its own words, not at the beginning of the paragraph, and keeps within the column. Where the words break into two lines, it stands at the
   piece under the pointer: below it, or above where it would hide the rest of the words or the line below */
$$('#sheet .note').forEach(n=>{const e=n.parentElement,c=e.closest('li,.foot'),put=v=>{const p=n.offsetParent;if(!p)return;const q=[...e.getClientRects()].filter(r=>r.width>1),a=p.getBoundingClientRect(),b=c.getBoundingClientRect(),k=b.width/c.offsetWidth,cc=e.dataset.egg=='cc',at=q.findIndex(r=>v.clientX>=r.left-2&&v.clientX<=r.right+2&&v.clientY>=r.top-2&&v.clientY<=r.bottom+2),r=at>=0?q[at]:cc?q[0]:q[q.length-1],
  x=Math.max(-6,Math.min((r.left-b.left)/k-6,c.offsetWidth-n.offsetWidth)),l=b.left+x*k,next=q[q.indexOf(r)+1],up=cc||next&&next.left<l+n.offsetWidth*k&&next.right>l;
 n.style.left=(b.left-a.left)/k+x+'px';n.style.top=(up?(r.top-a.top)/k-n.offsetHeight-2:(r.bottom-a.top)/k+1)+'px'};
 for(const t of['pointerenter','pointermove','focus','click'])e.addEventListener(t,put)});
/* the dot of the i is the ball: the letter gives it up while the ball is in play */
/* the whole sentence sets it off, and it happens at the word (.at); where a sentence has several, each word has its own */
$$('#sheet [data-egg="tennis"] .at').forEach(e=>{e.innerHTML='tenn<span class="ti"><b>i</b><u aria-hidden="true">ı</u><i aria-hidden="true"></i></span>s';e.addEventListener('click',()=>{})});
/* the letters are the keys, black and white in the order of a real keyboard: two black ones, then three.
   A space is a key too, so that the keyboard has no holes */
$$('#sheet [data-egg="piano"]').forEach(e=>{let n=0;e.innerHTML=e.textContent.split(/(\s+)/).map(w=>w.trim()?`<span class="kw">${[...w].map(c=>`<i${[1,3,6,8,10].includes(n++%12)?' class="bk"':''}>${esc(c)}</i>`).join('')}</span>`:`<i class="sp${[1,3,6,8,10].includes(n++%12)?' bk':''}"> </i>`).join('');e.addEventListener('pointerover',v=>{const i=v.target.closest('i');if(!i)return;i.classList.add('down');if($$('.pop').length<6)emote(i,'🎵','rise',v,1100);setTimeout(()=>i.classList.remove('down'),170)})});
egg('guitar',()=>pluck(12,.35));
/* rub it, either one; it grows for as long as you do */
$$('#sheet [data-egg="rua"]').forEach(e=>{const t=e.textContent;let d=0,x=0,s=0,to;const more=()=>e.textContent+='rua',rest=()=>{clearTimeout(to);to=setTimeout(()=>{e.textContent=t;d=0},1400)};
 e.addEventListener('pointermove',v=>{if(v.pointerType=='touch')return;const k=Math.sign(v.clientX-x);if(k&&s&&k!=s&&++d%2==0)more();if(k)s=k;x=v.clientX;rest()});
 /* a finger taps it, or slides along it; the page keeps still for that, but goes on scrolling up and down. (touch-action does nothing for words in a line) */
 let a=null;e.addEventListener('click',()=>{more();rest()});e.addEventListener('touchstart',v=>{const q=v.touches[0];a={x:q.clientX,y:q.clientY,go:0,way:0}},{passive:true});
 e.addEventListener('touchmove',v=>{if(!a)return;const q=v.touches[0],w=Math.abs(q.clientX-a.x),h=Math.abs(q.clientY-a.y);if(!a.go){if(h>w&&h>6){a=null;return}if(w<4)return;a.go=1}if(v.cancelable)v.preventDefault();a.way+=w;a.x=q.clientX;a.y=q.clientY;while(a.way>16){a.way-=16;more()}rest()},{passive:false})});
/* point at where I am: the color comes at once, and with it the night as it is right now */
const nowEl=LAB.now.e.lastChild;nowEl.style.pointerEvents='auto';nowEl.addEventListener('pointerenter',e=>{if(e.pointerType=='touch')return;sea.ink=1;wake()});
/* the portrait was taken in Siena */
const me=$('.me');if(me){me.style.cursor='pointer';me.addEventListener('click',()=>visit('#photographs/florence-siena'))}
/* the tab keeps Berkeley time while you are away */
const title=document.title,tab=()=>{const t=document.hidden?$('#now').textContent.replace(/\.$/,'')+' in '+here.place:title;if(document.title!=t)document.title=t};document.addEventListener('visibilitychange',()=>{clock();tab()});/* and it goes on while the tab is away */setInterval(()=>{if(document.hidden){clock();tab()}},1e4);
/* the three doors in Misc: they show themselves once when they come into view, and again whenever the pointer is anywhere on their lines */
{const D_=$$('#sheet .hid');[...D_,...$$('#sheet .ent')].forEach(a=>{const li=a.closest('li');li.addEventListener('pointerenter',e=>{if(e.pointerType!='touch')a.classList.add('open_')});li.addEventListener('pointerleave',()=>a.classList.remove('open_'))});
 /* every door shows itself, always: otherwise nobody would think of pointing at it */
 const see=new IntersectionObserver(L=>{if(S.open>.1||S.hang>.1)return;for(const l of L)if(l.isIntersecting){const a=l.target,i=D_.indexOf(a);see.unobserve(a);setTimeout(()=>a.classList.add('peek'),500+i*350);setTimeout(()=>a.classList.remove('peek'),3300+i*350)}},{rootMargin:'0px 0px -10% 0px'});D_.forEach(a=>see.observe(a))}
/* nothing says that the words can do something. Once, after the doors have shown themselves, one of those in the window does its part by itself,
   a different one each time; not if the reader has found one already */
{const A=$$('#sheet .fav,#sheet .egg').filter(e=>e.dataset.egg&&e.dataset.egg!='cheer'&&e.closest('li'));let found=0;A.forEach(e=>e.addEventListener('pointerenter',v=>{if(v.isTrusted)found=1}));
 const play=e=>{const k=e.dataset.egg,r=e.getClientRects()[0],ev=t=>e.dispatchEvent(new PointerEvent(t,{clientX:r.left+r.width/2,clientY:r.top+r.height/2})),end=ms=>setTimeout(()=>{e.classList.remove('on');ev('pointerleave')},ms);
  if(k=='rua'){const t=e.textContent;for(let i=1;i<6;i++)setTimeout(()=>{if(!found)e.textContent+='rua'},i*170);setTimeout(()=>{if(!found)e.textContent=t},1900);return}
  e.classList.add('on');ev('pointerenter');if(k=='piano')$$('.kw i',e).slice(0,14).forEach((i,n)=>setTimeout(()=>i.dispatchEvent(new PointerEvent('pointerover',{bubbles:true,clientX:i.getBoundingClientRect().left,clientY:i.getBoundingClientRect().top+4})),200+n*120));end(k=='piano'?2300:k=='oasis'?2400:k=='tennis'?2600:1900)};
 const see=new IntersectionObserver(L=>{if(!L.some(l=>l.isIntersecting))return;see.disconnect();if(still)return;setTimeout(()=>{if(found||S.open>.1||S.hang>.1||sea.on||one.on)return;const V=A.filter(e=>{const r=e.getClientRects()[0];return r&&r.top>40&&r.bottom<H-20});if(V.length)play(V[Math.floor(Math.random()*V.length)])},4700)},{rootMargin:'0px 0px -18% 0px'});new Set(A.map(e=>e.closest('li'))).forEach(l=>see.observe(l))}

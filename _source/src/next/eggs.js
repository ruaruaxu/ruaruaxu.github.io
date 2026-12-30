/* eggs.js: small things that stay hidden until you point at them. All of them are silent. */
const egg=(k,on,off)=>$$(`#sheet [data-egg="${k}"]`).forEach(e=>{let up=0;const i=ev=>{if(!up){up=1;on(e,ev)}},o=()=>{if(up){up=0;off&&off(e)}};e.addEventListener('pointerenter',i);e.addEventListener('pointerleave',o);if(e.matches('a')){e.addEventListener('focus',()=>e.matches(':focus-visible')&&i());e.addEventListener('blur',o)}});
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
/* the dot of the i is the ball: the letter gives it up while the ball is in play */
$$('#sheet [data-egg="tennis"]').forEach(e=>{e.innerHTML='tenn<span class="ti"><b>i</b><u aria-hidden="true">ı</u><i aria-hidden="true"></i></span>s';e.addEventListener('click',()=>{})});
/* keys */
$$('#sheet [data-egg="piano"]').forEach(e=>{e.innerHTML=e.textContent.split(/(\s+)/).map(w=>w.trim()?`<span class="kw">${[...w].map(c=>`<i>${esc(c)}</i>`).join('')}</span>`:w).join('');e.addEventListener('pointerover',v=>{const i=v.target.closest('i');if(!i)return;i.classList.add('down');setTimeout(()=>i.classList.remove('down'),170)})});
egg('guitar',()=>pluck(12,.35));
/* rub it */
$$('#sheet [data-egg="rua"]').forEach(e=>{const t=e.textContent;let d=0,x=0,s=0,to;e.addEventListener('pointermove',v=>{const k=Math.sign(v.clientX-x);if(k&&s&&k!=s&&++d%2==0&&e.textContent.length<48)e.textContent+='rua';if(k)s=k;x=v.clientX;clearTimeout(to);to=setTimeout(()=>{e.textContent=t;d=0},1400)})});
/* point at where I am: the color comes at once, and with it the night as it is right now */
const nowEl=LAB.now.e.lastChild;nowEl.style.pointerEvents='auto';nowEl.addEventListener('pointerenter',e=>{if(e.pointerType=='touch')return;sea.ink=1;wake()});
/* the portrait was taken in Siena */
const me=$('.me');if(me){me.style.cursor='pointer';me.addEventListener('click',()=>visit('#photographs/siena-verona'))}
/* the tab keeps Berkeley time while you are away */
const title=document.title;document.addEventListener('visibilitychange',()=>{document.title=document.hidden?$('#now').textContent.replace(/\.$/,'')+' in '+here.place:title});
/* the two doors in Misc: they show themselves once when they come into view, and again whenever the pointer is anywhere on their lines */
{const D_=$$('#sheet .hid');D_.forEach(a=>{const li=a.closest('li');li.addEventListener('pointerenter',e=>{if(e.pointerType!='touch')a.classList.add('open_')});li.addEventListener('pointerleave',()=>a.classList.remove('open_'))});
 const see=new IntersectionObserver(L=>{if(!L.some(l=>l.isIntersecting)||S.open>.1||S.hang>.1)return;see.disconnect();D_.forEach((a,i)=>{setTimeout(()=>{/* not where it would take a whole new line */const l=a.closest('li'),h=l.offsetHeight;a.classList.add('peek');if(l.offsetHeight>h+4)a.classList.remove('peek')},500+i*350);setTimeout(()=>a.classList.remove('peek'),3300+i*350)})},{rootMargin:'0px 0px -18% 0px'});see.observe(D_[0])}

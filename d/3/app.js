(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion: reduce)');
/* menu */
const hd=$('header'),mt=$('.mtog'),menu=o=>{hd.classList.toggle('open',o);mt.setAttribute('aria-expanded',o);mt.textContent=o?'Close':'Menu'};
mt.addEventListener('click',()=>menu(!hd.classList.contains('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&hd.classList.contains('open')){menu(false);mt.focus()}});
document.addEventListener('click',e=>{if(!hd.contains(e.target))menu(false)});
/* depth: each print drifts a little against the page while it is on screen */
const deep=$$('[data-d]').map(el=>({el,d:+el.dataset.d}));
const measure=()=>deep.forEach(p=>{let y=0,n=p.el;while(n){y+=n.offsetTop;n=n.offsetParent}p.y=y+p.el.offsetHeight/2;p.h=p.el.offsetHeight});
const drift=()=>{const v=innerHeight,c=scrollY+v/2,wide=innerWidth>=1180,m=wide?34:12,g=wide?1:.55;deep.forEach(p=>{const k=p.y-c,on=!still.matches&&Math.abs(k)<v/2+p.h/2+80;
  const t=on?Math.max(-m,Math.min(m,k*p.d*g)):0;if(t!==p.t){p.t=t;p.el.style.translate=`0 ${t.toFixed(1)}px`}})};
let q=0;const ask=()=>{if(!q){q=1;requestAnimationFrame(()=>{q=0;drift()})}};
const reset=()=>{measure();ask()};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',reset);addEventListener('load',reset);still.addEventListener('change',ask);
$$('details').forEach(d=>d.addEventListener('toggle',reset));reset();
/* moving prints: silent, only while on screen, each with its own pause */
const up=$('#up'),films=$$('.film').map(el=>({el,v:$('video',el),b:$('.hold',el),on:false,off:still.matches}));
const run=f=>{f.b.classList.toggle('off',f.off);const n=$('.play span',f.el).textContent.toLowerCase();f.b.setAttribute('aria-label',`${f.off?'Move':'Pause'} the ${n} clip`);
  if(f.on&&!f.off&&!up.open&&!document.hidden){f.v.muted=true;f.v.play().catch(()=>{})}else f.v.pause()};
films.forEach(f=>{f.b.hidden=false;f.b.addEventListener('click',()=>{f.off=!f.off;run(f)});run(f)});
const io=new IntersectionObserver(es=>es.forEach(e=>{const f=films.find(x=>x.el===e.target);f.on=e.isIntersecting;run(f)}),{threshold:.25});
films.forEach(f=>io.observe(f.el));
document.addEventListener('visibilitychange',()=>films.forEach(run));
/* pick a print up: it straightens and fills the screen. Films play in full. */
const pic=$('img',up),film=$('video',up);
const show=a=>{const mov=a.classList.contains('play'),pr=a.closest('.print');
  pic.hidden=mov;film.hidden=!mov;up.style.setProperty('--from',getComputedStyle(pr).rotate==='none'?'0deg':getComputedStyle(pr).rotate);
  if(mov){up.setAttribute('aria-label',a.getAttribute('aria-label'));film.poster=$('video',a).poster;film.src=a.href}
  else{const i=$('img',a);up.setAttribute('aria-label',i.alt);pic.alt=i.alt;pic.width=i.width&&i.getAttribute('width');pic.height=i.getAttribute('height');pic.src=a.href}
  up.showModal();films.forEach(run);if(mov)film.play().catch(()=>{})};
$('main').addEventListener('click',e=>{const a=e.target.closest('a.print,.play');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();if(moved){moved=false;return}show(a)});
up.addEventListener('click',e=>{if(e.target===up||e.target.closest('.x'))up.close()});
up.addEventListener('close',()=>{if(up.open)return;film.pause();film.removeAttribute('src');film.load();pic.removeAttribute('src');films.forEach(run)});
/* with a mouse the prints can be pushed around the table */
let moved=false,g=null,top=10;
$$('.print').forEach(p=>{p.addEventListener('dragstart',e=>e.preventDefault());
  p.addEventListener('pointerdown',e=>{moved=false;if(e.pointerType!=='mouse'||e.button||e.target.closest('.hold'))return;g={p,x:e.clientX-(p._x||0),y:e.clientY-(p._y||0),sx:e.clientX,sy:e.clientY}})});
addEventListener('pointermove',e=>{if(!g)return;if(!moved&&Math.hypot(e.clientX-g.sx,e.clientY-g.sy)<6)return;if(!moved){moved=true;g.p.style.zIndex=++top>19?top=19:top}
  const p=g.p;p._x=e.clientX-g.x;p._y=e.clientY-g.y;p.style.setProperty('--dx',p._x+'px');p.style.setProperty('--dy',p._y+'px')});
addEventListener('pointerup',()=>{if(g){g=null;setTimeout(()=>{moved=false},0)}});
})();

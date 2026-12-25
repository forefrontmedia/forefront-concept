(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const main=$('main');
/* one beat per screen of scroll; the shoot film holds for four */
const beats=[];
$$('.beat').forEach(sec=>{
  const shot=$('.shot',sec),n=+sec.dataset.steps||1,name=($('h1,h2,h3,.l,blockquote,.cap b,strong',sec)||sec).textContent.trim();
  let at=sec;
  for(let i=0;i<n;i++){
    if(i){const x=document.createElement('div');x.className='beat';at.after(x);at=x}
    const li=n>1?$$('li',shot):null,md=n>1?[...$('.pic',shot).children]:null,ths=sec.dataset.t.split(/,(?=m\/|https)/);
    beats.push({el:at,shot,li,md,step:i,name:li?$('h3',li[i]).textContent:name,thumb:n>1?ths[i]:sec.dataset.t,g:!i&&'g' in sec.dataset});
  }
});
/* timeline */
const tl=$('#tl'),track=$('#track'),clips=$('#clips'),ph=$('#ph'),pp=$('#pp');
tl.hidden=false;
beats.forEach(b=>{b.clip=document.createElement('i');b.clip.style.backgroundImage=`url("${b.thumb}")`;if(b.g)b.clip.className='g';clips.append(b.clip)});
track.setAttribute('aria-valuemax',beats.length);
let cur=-1,paused=still;
const H=()=>beats[0].el.offsetHeight;
const roll=()=>{const on=beats[cur].shot,vs=$$('video',on).filter(v=>!beats[cur].md||v.classList.contains('on'));
  $$('main video').forEach(v=>{if(!vs.includes(v))v.pause()});
  vs.forEach(v=>{if(paused||$('#box').open)v.pause();else{v.muted=true;v.play().catch(()=>{})}});
  pp.classList.toggle('none',!vs.length);pp.classList.toggle('off',paused);pp.setAttribute('aria-label',paused?'Play film':'Pause film')};
const cut=i=>{
  if(i===cur)return;const was=beats[cur]&&beats[cur].shot;cur=i;const b=beats[i];
  const near=new Set(beats.slice(Math.max(0,i-2),i+3).map(x=>x.shot));
  beats.forEach(x=>{x.shot.classList.toggle('near',near.has(x.shot));x.shot.classList.toggle('on',x.shot===b.shot);x.clip.classList.toggle('on',x===b)});
  near.forEach(s=>$$('video',s).forEach(v=>{if(v.preload!=='auto')v.preload='auto'}));
  if(b.li)b.li.forEach((l,k)=>l.classList.toggle('on',k===b.step));
  if(b.md)b.md.forEach((m,k)=>m.classList.toggle('on',k===b.step));
  if(was!==b.shot)$$('video',b.shot).forEach(v=>{if(v.readyState)v.currentTime=0});
  track.setAttribute('aria-valuenow',i+1);track.setAttribute('aria-valuetext',b.name);roll()};
const place=()=>{const p=Math.max(0,Math.min(beats.length-1,scrollY/H()));cut(Math.round(p));
  const i=Math.min(beats.length-1,Math.floor(p)),c=beats[i].clip,n=(beats[i+1]||beats[i]).clip,mid=e=>e.offsetLeft+e.offsetWidth/2;
  ph.style.transform=`translateX(${mid(c)+(mid(n)-mid(c))*(p-i)}px)`};
let q=0;addEventListener('scroll',()=>{if(!q){q=1;requestAnimationFrame(()=>{q=0;place()})}},{passive:true});
addEventListener('resize',()=>scrollTo(0,cur*H())||place());
const go=i=>{i=Math.max(0,Math.min(beats.length-1,i));scrollTo(0,i*H())};
const at=x=>{let k=0;beats.forEach((b,i)=>{if(b.clip.getBoundingClientRect().left<=x)k=i});return k};
let drag=false;
track.addEventListener('pointerdown',e=>{drag=true;track.setPointerCapture(e.pointerId);root.classList.add('free');go(at(e.clientX))});
track.addEventListener('pointermove',e=>{if(drag)go(at(e.clientX))});
['pointerup','pointercancel'].forEach(t=>track.addEventListener(t,()=>{drag=false;root.classList.remove('free')}));
track.addEventListener('keydown',e=>{const k={ArrowRight:cur+1,ArrowUp:cur+1,ArrowLeft:cur-1,ArrowDown:cur-1,Home:0,End:beats.length-1}[e.key];if(k!==undefined){e.preventDefault();go(k)}});
pp.addEventListener('click',()=>{paused=!paused;roll()});
/* tabbing into the next shot cuts to it */
main.addEventListener('focusin',e=>{const s=e.target.closest('.shot');if(s&&!s.classList.contains('on'))go(beats.findIndex(b=>b.shot===s))});
/* links inside the page land exactly on their shot */
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const i=beats.findIndex(b=>b.el.id===a.hash.slice(1));if(i>=0){e.preventDefault();go(i)}});
/* full films */
const box=$('#box'),bv=$('video',box);
main.addEventListener('click',e=>{const a=e.target.closest('.play');if(!a)return;e.preventDefault();bv.src=a.href;box.showModal();roll();bv.play().catch(()=>{})});
box.addEventListener('click',e=>{if(e.target===box||e.target.closest('.x'))box.close()});
box.addEventListener('close',()=>{if(box.open)return;bv.pause();bv.removeAttribute('src');bv.load();roll()});
/* menu */
const nav=$('#nav'),mt=$('.mtog'),setM=o=>{nav.classList.toggle('open',o);mt.setAttribute('aria-expanded',o)};
mt.addEventListener('click',()=>setM(!nav.classList.contains('open')));
document.addEventListener('click',e=>{if(!nav.contains(e.target))setM(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setM(false);mt.focus()}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)roll()});
['touchstart','click'].forEach(t=>addEventListener(t,()=>{if(!paused&&!box.open)roll()},{once:true,passive:true}));
if(location.hash){const i=beats.findIndex(b=>b.el.id===location.hash.slice(1));if(i>0)go(i)}
place();
})();

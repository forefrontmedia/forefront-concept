(() => {
const doc = document.documentElement, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)'), wide = matchMedia('(min-width: 900px)');
doc.classList.add('js');

/* wide screens get the wide cut of a clip */
const pick = () => $$('video[data-wide]').forEach(v => {
  v.dataset.src ||= v.getAttribute('src'); v.dataset.p ||= v.getAttribute('poster');
  const s = wide.matches ? v.dataset.wide : v.dataset.src;
  if (v.getAttribute('src') !== s) { v.poster = wide.matches ? v.dataset.widep : v.dataset.p; v.src = s; }
});
pick(); wide.addEventListener('change', pick);

/* silent loops play only while on screen */
const loops = $$('video.fill'), seen = new Set(), still = $('.still');
let paused = calm.matches;
const sync = () => loops.forEach(v => { if (!paused && seen.has(v)) v.play().catch(() => {}); else v.pause(); });
const io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)); sync(); }, { rootMargin: '120px 0px' });
loops.forEach(v => io.observe(v));
still.hidden = calm.matches;
still.addEventListener('click', () => {
  paused = !paused; still.setAttribute('aria-pressed', paused);
  still.setAttribute('aria-label', paused ? 'Resume moving pictures' : 'Pause moving pictures'); sync();
});
calm.addEventListener('change', () => { paused = calm.matches; still.hidden = calm.matches; sync(); draw(); });

/* lettering: if the real font measures wider than its column (fallback font), shrink that line */
const fit = () => $$('.ln').forEach(l => {
  const box = l.closest('.win,.plain,.abc'); if (!box || !l.offsetWidth) return;
  l.style.fontSize = ''; const r = document.createRange(); r.selectNodeContents(l);
  const scale = l.closest('.lines') ? 1 : 0; if (scale) l.closest('.lines').style.transform = '';
  const w = r.getBoundingClientRect().width, max = l.parentElement.clientWidth || box.clientWidth;
  if (w > max + 1 && getComputedStyle(l).display === 'block') l.style.fontSize = parseFloat(getComputedStyle(l).fontSize) * max / w + 'px';
});

/* a word opens into the picture it was hiding: the words grow around the upright of one letter while the black lets go */
const opens = $$('.open').map(w => ({ w, type: $('.type', w), lines: $('.lines', w), ch: w.dataset.open, hold: w.closest('[data-hold]') }));
const aim = () => opens.forEach(o => {
  o.lines.style.transform = '';
  const walk = document.createTreeWalker(o.lines, NodeFilter.SHOW_TEXT); let n;
  while (n = walk.nextNode()) { const i = n.data.indexOf(o.ch); if (i < 0) continue;
    const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + 1);
    const a = r.getBoundingClientRect(), b = o.lines.getBoundingClientRect();
    o.lines.style.setProperty('--ox', a.left - b.left + a.width * .2 + 'px');
    o.lines.style.setProperty('--oy', a.top - b.top + a.height * .5 + 'px'); return; }
});
const clamp = x => Math.min(1, Math.max(0, x));
function draw() {
  const vh = innerHeight;
  opens.forEach(o => {
    let p = 0;
    if (!calm.matches) {
      if (o.hold) { const s = o.w.closest('.stage'), t = Math.min(0, vh - s.offsetHeight); o.hold.style.setProperty('--stick', t + 'px'); p = clamp((t - o.hold.getBoundingClientRect().top) / (vh * .31)); }
      else { const r = o.w.getBoundingClientRect(); p = clamp((vh * .3 - r.top) / (vh * .42)); }
    }
    if (p === o.p) return; o.p = p;
    o.lines.style.transform = p ? `scale(${Math.exp(p * 3.5)})` : '';
    o.type.style.opacity = 1 - clamp((p - .62) / .38);
  });
}
let tick = 0; const ask = () => { if (!tick) tick = requestAnimationFrame(() => { tick = 0; draw(); }); };
const lay = () => { fit(); aim(); opens.forEach(o => o.p = -1); draw(); };
addEventListener('scroll', ask, { passive: true });
let last = innerWidth; addEventListener('resize', () => { if (innerWidth !== last) { last = innerWidth; lay(); } else ask(); });
lay(); document.fonts && document.fonts.load('500 40px mongoose').then(lay, lay); addEventListener('load', lay);

/* phone menu */
const menu = $('.menu');
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.open) { menu.open = false; $('summary', menu).focus(); } });
menu.addEventListener('toggle', () => { $('summary', menu).textContent = menu.open ? 'Close' : 'Menu'; doc.style.overflow = menu.open ? 'hidden' : ''; });
wide.addEventListener('change', () => { menu.open = false; });

/* the full videos: the word opens into its own film */
const show = $('.show'), film = $('video', show), over = $('.over', show);
$$('[data-film]').forEach(a => a.addEventListener('click', e => {
  if (e.metaKey || e.ctrlKey || !show.showModal) return; e.preventDefault();
  film.poster = $('video', a).poster; film.src = a.href; show.setAttribute('aria-label', a.getAttribute('aria-label')); show.showModal(); film.play().catch(() => {});
  over.getAnimations({ subtree: true }).forEach(x => x.cancel());
  if (calm.matches) return;
  over.replaceChildren($('.ln', a).cloneNode(true));
  const o = { duration: 950, easing: 'cubic-bezier(.6,0,.3,1)' };
  over.animate([{ visibility: 'visible', opacity: 1 }, { visibility: 'visible', opacity: 1, offset: .55 }, { visibility: 'visible', opacity: 0 }], o);
  over.firstChild.animate([{ transform: 'scale(1)' }, { transform: 'scale(1)', offset: .15 }, { transform: 'scale(16)' }], o);
}));
$('.x').addEventListener('click', () => show.close());
show.addEventListener('close', () => { if (show.open) return; film.pause(); film.removeAttribute('src'); film.load(); });
})();

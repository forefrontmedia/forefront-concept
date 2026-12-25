/* Tracking (W03). Only on the live domain, so test visits never count. GA4: put the G- ID in FF_GA4 when it exists. */
const FF_PIXEL='2630840763943486',FF_GA4='';
/* The privacy policy says we honor Do Not Track, so tracking stays off for those visitors. */
const ffLive=/(^|\.)forefrontmedia\.org$/.test(location.hostname)&&navigator.doNotTrack!=='1'&&!navigator.globalPrivacyControl;
window.ffTrack=function(ev,p){try{if(!ffLive)return;window.fbq&&fbq('track',ev,p||{});window.gtag&&gtag('event',ev==='Lead'?'generate_lead':ev==='Contact'?'phone_call':ev==='Schedule'?'book_call':ev,p||{})}catch(e){}};
if(ffLive){try{!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',FF_PIXEL);fbq('track','PageView');
if(FF_GA4){const g=document.createElement('script');g.async=1;g.src='https://www.googletagmanager.com/gtag/js?id='+FF_GA4;document.head.appendChild(g);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',FF_GA4)}}catch(e){}}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a');if(!a)return;const h=a.getAttribute('href')||'';if(h.startsWith('tel:'))ffTrack('Contact');else if(h.includes('calendly.com'))ffTrack('Schedule')});
{
const VI={"hero":"5c76d07353e1426cafbbb59c8df4352c","builders":"9901493bdf7b4a7b8c3cb2cd881d5110","concrete":"97ccaede91a04714af64500a72b123da","countertops":"275917df5dd446b39f644c3d960f37f4","electrical":"c801a8d4ffd24b6b88937f49dbbbee13","hardscape":"dc070cfe953844ffac5f85a917bca4db","landscape":"f14cc538fd4048bcbf5c2127bdd7f6c2","outdoor":"b3dc78f9f69940be9a7f1a9ba740bf48","pools":"2298382e2aea42168193badf1d9c4e22","roofing":"8b521ff1795f4ceb9f4c7cd4043bac58","sitework":"1250e0b49b97462ba35d3ca1d02bcbb0","turf":"860e1cd526e148fcb21a9d06cd0a6472","windows":"c8eab5191a8f4537b8f14ee312c5b1f3"},PI={"pools-022":"fc1ffa46ecc34c508568d50be0f0e39e","pools-044":"006d18f3c8a142b5b90142976a49634a","pools-088":"115f4cd531e34109894186f700b6f4e0","pools-153":"4d21da4e3c2a4b90a8cbaf01a2b7c69f","pools-136":"de7e67ec48974a9cb7e6a5557240ed23","pools-098":"ee46fd7b4a534a9cbfe50b94f09fe9a3","outdoor-014":"445c5629669b46cc9d83d9f1490216c0","outdoor-111":"c128963b707d4812b970e34caaf7dc39","outdoor-095":"cbc36b71a6704b559c806e96cb0b4d83","outdoor-037":"8886a0b2098843a5a1018327d6398d4d","outdoor-148":"534fc8a27d8c4a28a3f056fde086553a","homes-068":"fcdc0c3ffd1143ef9c5da6cfbca394e5","homes-008":"579b7f4a12b74f80ad81c82ae693f2da","homes-087":"d605ee2aad7f4f4586295e27c00881f0","homes-100":"b9c5f3b5e2da4a44a95b5a6c20b0f693","hardscape-024":"95944c05522c43afb56da6f5d202f7ff","hardscape-023":"91466df8653b43c19e0d94b1035a0f7e","hardscape-131":"4beb9b12e2e54213adae28d56cd66a0e","homes-132":"3ad38a5a498d46278bdc7cdd4446b7fe","ryan":"a3cdac701eae4071b028c74ae8516710","pools-321":"182eab6b76034f209cc255d81a3062b2","pools-387":"083fe5dd31e04245a4683de065ad1922","pools-389":"2f8eb5c1b7fe4bf68032e514bdd0e8a9","pools-394":"78ec9ae475ed4537834d51ef3336bd1d","pools-395":"5bef065691c04638a4af840e4c02e72d","pools-482":"e5e2a2020c694bc4a23289a8ff2a803e","pools-505":"0e84c3bee25448a1befdffb8aca6f703","pools-364":"7b340ef1781c47a49e1d6bbb66961a1a","pools-375":"3dd94461dce647729a626325e3840732","pools-391":"a1847f1b344242b9836a45b7c29aad14","pools-361":"753d9f7242314c0e9aa954f28411f46f","pools-376":"246a506f738b46ac9c84b7a0633aace4","pools-515":"90c41dcc86c44208927184bacda07fdd","outdoor-336":"82934fe11bca44b4b8c8b007d5c2aa0f","outdoor-359":"5453507b6725408387926e89926ed931","outdoor-413":"952909c4d42f41f1b9324a84b407c2eb","outdoor-415":"9e930ecc07ef400a9013af699cb452d5","outdoor-483":"f81188e3a3eb4dbfb9376d95b2666900","outdoor-488":"c21f78bb77584b58be9f5284e7fb016e","outdoor-513":"7f0a9ca90e114bc79d69ad5c7b9f660d","outdoor-366":"2f9dab98362345b9b2790b47f0d712b7","outdoor-369":"0cbb37338b184487953a2c3050e93851","outdoor-427":"1db7b9d0cb714635a2460d49570a44d0","hardscape-329":"17dbd8040b3b4bd0bcc734aaeb0b69e1","hardscape-494":"5a080c6fd8e44546844122d14dfd142c","hardscape-428":"fd4d58ad5e8645c6bbc1f57f4238b591","hardscape-502":"af61f04605c141dabb14c195c021344d","hardscape-349":"c4a1874cd028463c8fa35ef42a44b6da","hardscape-374":"5cd35ee699f74a2696324b8561fe6375","homes-331":"61ce3837baaa4b83aed0cc101a6da87f","homes-356":"77247a547b3740bfb61bf3684ca96eae","homes-433":"cc5f71804a3546a3bd846e42eca30395","homes-455":"ffad960ee4f14bf782785db3e2c39929","interiors-434":"fd622a9039374414838acb2dfdf12185","interiors-437":"cb2d4d4d841c4fc689b8947343864eb9","interiors-441":"385dbcbdd4504ca3ad20fb41ff5c4c83","interiors-442":"ad7645daf01e4e5196f8a10b94012883","interiors-443":"bbee1c6319164c8ab603a5f3ff7444aa","interiors-444":"7ca44907ff0b4c9dbc356fd662f1d875","interiors-445":"427d2af409a848db8624ddd0359b5b9e","interiors-201":"6067bb1301864e0a9fef22482e2f8ea4","interiors-202":"75f691d099d249e289f5c5ee0fad2fb1","interiors-203":"1872724b58b44607848e367a71410521","interiors-204":"f3b52dd9705e4f61a1cecc4470fb9b85","interiors-205":"7e5820ad3b124e88ac8723c66e56fff6","interiors-206":"143d8ed2238448ffab732137cde52956","interiors-208":"d38bdae71327422e8e3ea103df4c71be","interiors-209":"ea0d53d0dc1849889ac81115a8b3740b","interiors-210":"ba1678a7f2394aed95a7b33c9f0e6e9e","interiors-212":"6358e690767c4b56a22ff3de0a9a8fb0","interiors-214":"20d36f8ec2584ca684e5cf93da62b5b9","interiors-215":"fae874cd16d44441b3b65182545197d0","homes-213":"da331ea39d10443dab25451ec5f3b409"},W='https://static.wixstatic.com/media/889e65_',V=Object.fromEntries(Object.entries(VI).map(([k,v])=>[k,'https://video.wixstatic.com/video/889e65_'+v+'/file'])),P=Object.fromEntries(Object.entries(VI).map(([k,v])=>[k,W+v+'f001.jpg'])),pu=(k,w)=>W+PI[k]+'~mv2.jpg/v1/fit/w_'+w+',h_'+w+',q_82/'+k+'.jpg',PH=Object.fromEntries(Object.keys(PI).map(k=>[k,pu(k,900)])),PHL=Object.fromEntries(Object.keys(PI).map(k=>[k,pu(k,1800)]));
const trades=['Pools','Turf','Roofing','Electrical','Hardscape','Site work','Concrete','Windows','Custom homes','Landscape','Countertops','Outdoor living'],still=matchMedia('(prefers-reduced-motion: reduce)').matches;
try{
const work=[
 ['pools','Pools','Finished pool and turf backyard','outdoor'],
 ['outdoor','Outdoor living','Pool, fireplace and landscape reveal','outdoor'],
 ['turf','Sports turf','Football field turf replacement','outdoor'],
 ['electrical','Electrical','Custom home electrical','trades'],
 ['hardscape','Hardscape','Boulder wall install','outdoor'],
 ['sitework','Site work','Land clearing and site prep','build'],
 ['builders','Custom homes','ICF home build','build'],
 ['windows','Windows','Window install day','trades'],
 ['concrete','Concrete','Concrete pump day','build'],
 ['roofing','Siding','Condo siding project','trades'],
 ['countertops','Countertops','Cabinet and countertop shop film','trades'],
 ['landscape','Landscape','Turf at a modernist home','outdoor']];
const cats=[['all','All work'],['outdoor','Outdoor living'],['build','Building and site'],['trades','Trades']];
const grid=document.getElementById('grid'),chips=document.getElementById('chips');
/* Clips with a full version that was checked for client names. Tap opens it. */
const FULL={pools:'c99a26e378b9454e962f3221986c6b0d',outdoor:'e96ba38c8f114c9e973024a2447c599e',electrical:'01df082b3fe44c7e91cb3999f161c864',sitework:'46def293952746888d58db2e004cd355',builders:'a9a3b8a0303f432283cca5d1b683d347'};
grid.innerHTML=work.map((w,i)=>`<figure class="card" data-c="${w[3]}" style="margin:0"><video muted loop playsinline preload="none" poster="${P[w[0]]}" src="${V[w[0]]}"></video><figcaption class="tag"><b>${w[1]}</b><span>${w[2]}</span></figcaption>${FULL[w[0]]?`<button class="full" type="button" data-f="${w[0]}" aria-label="Play full video: ${w[2]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button>`:''}</figure>`).join('');
const vb=document.createElement('dialog');vb.id='vb';vb.setAttribute('aria-label','Full video');vb.innerHTML='<button class="x" type="button" aria-label="Close">×</button><video controls muted playsinline></video>';document.body.append(vb);
const vv=vb.querySelector('video');
grid.addEventListener('click',e=>{const b=e.target.closest('.full');if(!b)return;const k=b.dataset.f;vv.poster=P[k];vv.src='https://video.wixstatic.com/video/889e65_'+FULL[k]+'/1080p/mp4/file.mp4';vb.showModal();vv.play().catch(()=>{})});
vb.addEventListener('click',e=>{if(e.target==vb||e.target.classList.contains('x'))vb.close()});
vb.addEventListener('close',()=>{if(vb.open)return;vv.pause();vv.removeAttribute('src');vv.load()});
chips.innerHTML=cats.map((c,i)=>`<button type="button" data-c="${c[0]}" aria-pressed="${i==0}">${c[1]}</button>`).join('');
chips.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 chips.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x==b));
 grid.querySelectorAll('.card').forEach(c=>c.classList.toggle('hide',b.dataset.c!='all'&&c.dataset.c!=b.dataset.c));});
}catch(e){}
try{
const _s=matchMedia('(prefers-reduced-motion: reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting&&!still){v.play().catch(()=>{})}else v.pause()}),{threshold:.35});
document.querySelectorAll('video:not(#vb video)').forEach(v=>{const hero=v.closest('.hero');if(still&&!hero){v.removeAttribute('autoplay');v.pause()}if(!hero)io.observe(v)});
const hv=document.querySelector('.hero video');if(hv){if(innerWidth<=760&&hv.src.includes('video.wixstatic.com')){hv.poster='m/hero-phone.jpg';hv.src='m/hero-phone.mp4'}hv.muted=true;if(still){hv.removeAttribute('autoplay');hv.pause()}const go=()=>{if(!still)hv.play().catch(()=>{})};go();hv.addEventListener('canplay',go,{once:true});['touchstart','scroll','click'].forEach(t=>addEventListener(t,go,{once:true,passive:true}));document.addEventListener('visibilitychange',()=>{if(!document.hidden)go()})}
}catch(e){}
try{
const steps=[
 ['Free call','15 minutes on your business, your area and the jobs you want more of.'],
 ['Shoot day','We come to your job site and film for around 2 hours while your crew works.'],
 ['We post','Edited videos, photos and captions go out on your pages. You stay on the job.'],
 ['Leads land','Lead form ads run in your service area and the leads come straight to you.']];
const st=document.getElementById('steps');
st.innerHTML=steps.map(s=>`<div><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('');
}catch(e){}
try{
document.getElementById('trade').insertAdjacentHTML('beforeend',[...trades,'Other'].map(x=>`<option>${x}</option>`).join(''));
const FF={client:'c56d4651-3b56-4e1e-8e23-e3499deec2aa',form:'c10c69bd-98fd-480a-a1cd-caf946f0b0a7'};
const fm=document.getElementById('f'),dn=document.getElementById('done');
const MSG={trade:'Pick your trade from the list.',nm:'Add your name.',biz:'Add your business name.',area:'Add the towns or counties you work in.',ph:'Add a 10 digit mobile number, like (865) 555-0100.',em:'Check this email address, or leave it blank.'};
const need=Object.keys(MSG).map(i=>document.getElementById(i));
const okField=x=>{const v=x.value.trim();if(x.id==='em')return !v||x.checkValidity();if(!v)return false;if(x.id==='ph'){const d=v.replace(/\D/g,'');return d.length===10||(d.length===11&&d[0]==='1')}return true};
const check=x=>{const ok=okField(x);let p=document.getElementById(x.id+'-err');if(ok){if(p)p.remove();x.removeAttribute('aria-invalid');x.removeAttribute('aria-describedby')}else{if(!p){p=document.createElement('span');p.className='err';p.id=x.id+'-err';p.textContent=MSG[x.id];x.after(p)}x.setAttribute('aria-invalid','true');x.setAttribute('aria-describedby',p.id)}return ok};
need.forEach(x=>['input','change'].forEach(t=>x.addEventListener(t,()=>{if(x.hasAttribute('aria-invalid'))check(x)})));
fm.addEventListener('submit',async e=>{e.preventDefault();const g=i=>document.getElementById(i).value.trim();
const bad=need.filter(x=>!check(x));if(bad.length){bad[0].focus({preventScroll:true});bad[0].scrollIntoView({block:'center'});return}
const want='A free call with Ryan';
const sub={trade_a1:g('trade'),name_a2:g('nm'),business_a3:g('biz'),service_area_a4:g('area'),phone_a5:(d=>d.length==10?'+1'+d:d.length==11&&d[0]=='1'?'+'+d:'+'+d)(g('ph').replace(/\D/g,'')),want_a7:want,sms_transactional_a9:document.getElementById('sms1').checked,sms_marketing_b1:document.getElementById('sms2').checked};
if(g('em'))sub.email_a6=g('em');
const btn=fm.querySelector('button');btn.disabled=true;btn.textContent='Sending';
if(!/(^|\.)forefrontmedia\.org$/.test(location.hostname)){btn.disabled=false;btn.textContent='Send to Ryan';dn.innerHTML='This is a preview, so nothing was sent. The form works on <a href="https://www.forefrontmedia.org/contact.html">forefrontmedia.org</a>.';dn.style.display='block';return}
try{const t=await fetch('https://www.wixapis.com/oauth2/token',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({clientId:FF.client,grantType:'anonymous'})}).then(r=>r.json());
const r=await fetch('https://www.wixapis.com/form-submission-service/v4/submissions',{method:'POST',headers:{'Content-Type':'application/json',Authorization:t.access_token},body:JSON.stringify({submission:{formId:FF.form,submissions:sub}})});
if(!r.ok)throw new Error(r.status);
fm.querySelectorAll('label,fieldset,button,.form-note').forEach(x=>x.style.display='none');
dn.textContent='Got it. Ryan will call or text you, Monday to Friday. Need him sooner? Call (865) 964-3939.';dn.style.display='block';
window.ffTrack&&ffTrack('Lead',{content_name:want});
setTimeout(()=>{location.href='/thank-you.html'},500);
}catch(err){btn.disabled=false;btn.textContent='Send to Ryan';
dn.innerHTML='That did not go through. Please call or text Ryan at <a href="tel:+18659643939">(865) 964-3939</a>.';dn.style.display='block'}});
}catch(e){}
try{
const photos=[
 ['homes-008','interiors','Custom kitchen with timber beams',599],
 ['pools-022','pools','Pool at dusk with stepping pavers through turf',600],
 ['outdoor-014','outdoor','Timber pavilion with outdoor kitchen beside the pool',600],
 ['hardscape-024','hardscape','Stacked stone steps between retaining walls',600],
 ['homes-068','homes','Mountain home lit up at dusk',1201],
 ['homes-087','interiors','Stone fireplace wall in a new build',675],
 ['pools-044','pools','Aerial of a lit pool and patio at sunset',674],
 ['outdoor-095','outdoor','Outdoor kitchen with pizza oven and grill',720],
 ['interiors-201','interiors','White kitchen with a stone topped island',600],
 ['pools-088','pools','Pool deck with grass joints between pavers',600],
 ['outdoor-037','outdoor','Fire table patio below a lit home at night',1125],
 ['interiors-434','interiors','Vaulted great room with a wall of windows',1356],
 ['hardscape-023','hardscape','Aerial of terraced lawns and garden walks',674],
 ['pools-136','pools','Aerial of a pool and turf lawn',674],
 ['homes-100','homes','Stone and brick custom home exterior',599],
 ['interiors-202','interiors','Granite vanity top with undermount sink',600],
 ['outdoor-111','outdoor','Timber frame pavilion with outdoor kitchen',600],
 ['interiors-437','interiors','Kitchen with a dark wood hood and glass pendants',675],
 ['hardscape-131','hardscape','Lit stone stairway at night',1350],
 ['pools-098','pools','Infinity edge pool with fall color',720],
 ['outdoor-148','outdoor','Lit steps leading down to a pool at dusk',600],
 ['interiors-203','interiors','Great room with wood floors and iron stair rail',600],
 ['homes-132','homes','Aerial of a home with pool and formal lawn',674],
 ['pools-321','pools','Pool with travertine deck and stone cabana',600],
 ['interiors-441','interiors','Home bar with floating shelves and mountain views',599],
 ['outdoor-336','outdoor','Fire pit patio inside a curved stone wall',599],
 ['hardscape-329','hardscape','Natural stone steps up a hillside',599],
 ['pools-387','pools','Boulder waterfall over a pool at sunset',722],
 ['interiors-204','interiors','Wood kitchen with a curved stone island',600],
 ['outdoor-359','outdoor','Sunken fire table seating area',599],
 ['homes-331','homes','Stone and brick home with paver walk',599],
 ['pools-389','pools','Pool with fire bowls and stone deck',722],
 ['interiors-442','interiors','Primary bedroom with black trim',599],
 ['pools-153','pools','Pool and pool house at dusk',600],
 ['pools-394','pools','Pool with deck jets and raised spa in fall',1125],
 ['outdoor-413','outdoor','Loungers on turf beside a pool',599],
 ['interiors-205','interiors','White kitchen with a dark island and four stools',600],
 ['hardscape-494','hardscape','Block retaining walls and wide steps',599],
 ['interiors-443','interiors','Freestanding soaking tub below a window',1356],
 ['pools-395','pools','Pool with a fire feature at the water\'s edge',1125],
 ['homes-356','homes','Stone home with ivy covered entry',599],
 ['outdoor-415','outdoor','Lakeside seating at sunset',600],
 ['interiors-206','interiors','Open kitchen and living room with black framed doors',600],
 ['pools-482','pools','Pool slide built into a rock hillside',599],
 ['hardscape-428','hardscape','Curved stone steps through a garden',600],
 ['outdoor-483','outdoor','Timber pavilion and stone fire pit',1350],
 ['interiors-444','interiors','Double vanity with arched mirrors',599],
 ['pools-505','pools','Timber pavilion behind a pool at sunset',600],
 ['homes-433','homes','Aerial of a new custom home beside the water',505],
 ['interiors-208','interiors','Entry hall with wood floors and arched door',1350],
 ['outdoor-488','outdoor','Outdoor kitchen under a timber pavilion',600],
 ['pools-364','pools','Aerial of a freeform pool with red umbrellas',675],
 ['hardscape-502','hardscape','Paver patio with a fire pit and stone walls',599],
 ['interiors-445','interiors','Walk in shower with green tile',1356],
 ['pools-375','pools','Aerial of a pool with turf and paver grid',1125],
 ['outdoor-513','outdoor','Outdoor fireplace and seating under a covered porch',599],
 ['interiors-209','interiors','Herringbone tile shower with brass fixtures',1350],
 ['homes-455','homes','Stone gable with black framed French doors',1356],
 ['pools-391','pools','Backyard pool at sunset',722],
 ['outdoor-366','outdoor','Garden gate with a vine covered arch',599],
 ['interiors-210','interiors','Great room with timber beams and gable windows',600],
 ['hardscape-349','hardscape','Natural stone retaining wall',599],
 ['pools-361','pools','Aerial of a pool and spa behind a white stone home',1200],
 ['interiors-212','interiors','Two story foyer with staircase and front door',600],
 ['outdoor-369','outdoor','Fire bowl on a stone patio in fall',1125],
 ['pools-376','pools','Lakeside pool with loungers',599],
 ['interiors-214','interiors','Kitchen with dark cabinets and pendant lights',1350],
 ['homes-213','homes','Stone entry with a wood and glass front door',600],
 ['hardscape-374','hardscape','Boulder steps up to a hillside home',1125],
 ['outdoor-427','outdoor','Stone fountain and lawn between shade trees',599],
 ['pools-515','pools','Aerial of a large pool, lazy river and stone walks',673],
 ['interiors-215','interiors','Living room with fireplace and lit niches',600]];
const pc=[['all','All photos'],['pools','Pools'],['outdoor','Outdoor living'],['hardscape','Hardscape'],['homes','Homes'],['interiors','Kitchens and interiors']];
const pg=document.getElementById('pgrid'),pch=document.getElementById('pchips'),lb=document.getElementById('lb');
const FIRST=24,pg2=document.createElement('div'),more=document.createElement('button');pg2.className='pgrid';more.type='button';more.className='btn pmore';more.textContent='Show all '+photos.length+' photos';pg.after(pg2);pg2.after(more);
const ph=a=>a.map(x=>`<button type="button" data-f="${x[0]}"><img src="${PH[x[0]]}" width="900" height="${x[3]}" alt="${x[2]}, East Tennessee, photographed by Forefront Media" loading="lazy" decoding="async"></button>`).join('');
let pall=false;const draw=c=>{const l=c=='all'?photos:photos.filter(x=>x[1]==c),s=c=='all';pg.innerHTML=ph(s?l.slice(0,FIRST):l);pg2.innerHTML=s&&pall?ph(l.slice(FIRST)):'';more.hidden=!s||pall};draw('all');
more.addEventListener('click',()=>{pall=true;draw('all');const b=pg2.querySelector('button');if(b)b.focus({preventScroll:true})});
pch.innerHTML=pc.map((c,i)=>`<button type="button" data-c="${c[0]}" aria-pressed="${i==0}">${c[1]}</button>`).join('');
pch.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;pch.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x==b));draw(b.dataset.c)});
[pg,pg2].forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const im=b.querySelector('img');document.getElementById('lbi').src=PHL[b.dataset.f];document.getElementById('lbi').alt=im.alt;lb.showModal()}));
lb.addEventListener('click',e=>{if(e.target==lb||e.target.classList.contains('x'))lb.close()});
}catch(e){}
try{
const posts=[
 ['2026-12-17','What actually happens when a videographer comes to my job site?','Less than you probably think, at least from your side of it. We show up while your crew is working and film the job as it happens.','what-actually-happens-when-a-videographer-comes-to-my-job-site'],
 ['2026-12-15','Do Facebook and Instagram lead ads actually work for contractors?','Yes, when the ad shows your real work, only reaches people in your service area, and someone calls the lead back fast.','do-facebook-and-instagram-lead-ads-actually-work-for-contractors'],
 ['2026-11-06','Does having a blog help my contracting website rank better?','Yes, but only if the blog is built around real questions your customers ask, not generic filler.','does-having-a-blog-help-my-contracting-website-rank-better'],
 ['2026-10-31','What keywords should contractors actually target?','Keywords are the words people type into Google when they need what you do. Most contractors chase the wrong ones.','what-keywords-should-contractors-actually-target'],
 ['2026-10-23','How long does it take to see SEO results for a contractor website?','Longer than most people want to hear. Three to six months is a realistic window before you see a real shift.','how-long-does-it-take-to-see-seo-results-for-a-contractor-website'],
 ['2026-10-07','Should I outsource editing even if I shoot my own content?','If shooting is something you enjoy but editing eats hours of your week, handing it off usually pays for itself.','should-i-outsource-editing-even-if-i-shoot-my-own-content']];
const fmt=d=>new Date(d+'T12:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
document.getElementById('posts').innerHTML=posts.map(x=>`<a href="https://www.forefrontmedia.org/post/${x[3]}.html"><time datetime="${x[0]}">${fmt(x[0])}</time><h3>${x[1]}</h3><p>${x[2]}</p><b>Read the article</b></a>`).join('');
}catch(e){}
try{
const nav=document.getElementById('nav');
addEventListener('scroll',()=>nav.classList.toggle('solid',scrollY>40),{passive:true});
const mt=nav.querySelector('.mtog');if(mt){const setM=o=>{nav.classList.toggle('open',o);mt.setAttribute('aria-expanded',o)};
mt.addEventListener('click',()=>setM(!nav.classList.contains('open')));
nav.querySelectorAll('.links a').forEach(a=>a.addEventListener('click',()=>setM(false)));
document.addEventListener('click',e=>{if(!nav.contains(e.target))setM(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setM(false);mt.focus()}})}
}catch(e){}
}

try{
const mb=document.getElementById('mbar'),bk=document.getElementById('book')||document.querySelector('.book');
if(mb&&'IntersectionObserver' in window){const hero=document.querySelector('.hero')||document.querySelector('.phead');const vis=new Map();const upd=()=>mb.classList.toggle('off',[...vis.values()].some(Boolean));
const io=new IntersectionObserver(es=>{es.forEach(e=>vis.set(e.target,e.isIntersecting));upd();},{threshold:.15});
[hero,bk].forEach(el=>{if(el){vis.set(el,true);io.observe(el);}});upd();}
}catch(e){}

/* Free-plan Wix banner sits at the bottom on the test address: lift the phone Call/Book bar above it (the banner itself stays). */
try{const lift=()=>{const b=document.getElementById('wixheadless-banner-container'),m=document.getElementById('mbar');if(!b||!m)return false;const h=Math.max(0,Math.ceil(innerHeight-b.getBoundingClientRect().top)+6)||64;m.style.bottom=h+'px';if(getComputedStyle(m).display!=='none')document.body.style.paddingBottom=(h+80)+'px';return true};setTimeout(lift,1500);addEventListener('resize',lift);if(!lift()){const mo=new MutationObserver(()=>{if(lift())mo.disconnect()});mo.observe(document.body,{childList:true,subtree:true});setTimeout(()=>mo.disconnect(),15000)}}catch(e){}

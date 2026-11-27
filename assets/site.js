/* =========================================================
   WANDERSTAY — shared site script (all pages)
   Every block checks its elements exist, so pages can omit any of them.
   ========================================================= */

/* ===== Font comparison (prototype only — remove once final) ===== */
(function(){
  const pick=document.getElementById('fontpick');
  let f='fraunces'; /* client's chosen default */
  try{f=new URLSearchParams(location.search).get('font')||f}catch(e){}
  document.documentElement.dataset.font=f;
  if(!pick)return;
  function set(v){
    document.documentElement.dataset.font=v;
    pick.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.font===v));
  }
  pick.querySelectorAll('button').forEach(b=>b.onclick=()=>set(b.dataset.font));
  set(f);
})();

/* ===== Room data (photos/videos mapped from the live Rooms + Gallery pages) ===== */
const U='https://wanderstayboutiquehotel.com/wp-content/uploads/';
const V=n=>U+'2026/10/'+n;
const QUEEN=['Sleeps 2','Queen bed','Private ensuite with towel warmer','43" Smart TV','Plush robe & slippers'];
const SUITE=['Sleeps 4','Queen bed + queen pullout sofa','2 private ensuite bathrooms','Two 43" Smart TVs','Separated by a door'];
const ROOMS=[
 {id:'safari-escape',n:'Safari Escape',c:'king',cat:'Spacious King Room',m:'Our only king room — and the only room with a private bathtub.',img:'2026/10/r26.webp',v:'Video__7_-_520_Sampson_St__Houston__TX_77003-optimized.mp4',size:'big',flag:'Most Requested',f:['Sleeps 2','King sized bed','Ensuite bathroom with bathtub','43" Smart TV','Plush robe & slippers']},
 {id:'black-white-art',n:'Black & White Art Room',c:'queen',cat:'Cozy Small Room',m:'Sleeps 2 · Queen Bed · Ensuite',img:'2026/10/room-1.webp',v:'Video-1-520-Sampson-St-Houston-TX-77003-optimized.mp4',f:QUEEN},
 {id:'green-garden',n:'My Green, Green Garden',c:'queen',cat:'Cozy Small Room',m:'Sleeps 2 · Queen Bed · Ensuite',img:'2026/10/r13.webp',v:'Video__2_-_520_Sampson_St__Houston__TX_77003-optimized.mp4',f:QUEEN},
 {id:'music-to-my-ears',n:'Music To My Ears',c:'suite',cat:'Double Queen Suite',m:'2 Ensuites · Queen Bed + Pullout Sofa',img:'2026/10/1-1.webp',v:'Video__6_-_520_Sampson_St__Houston__TX_77003-optimized.mp4',size:'wide',f:SUITE},
 {id:'h-town-sports',n:'H-Town Sports Room',c:'queen',cat:'Cozy Small Room',m:'Sleeps 2 · Queen Bed · Ensuite',img:'2026/10/r17.webp',v:'Video__3_-_520_Sampson_St__Houston__TX_77003-optimized.mp4',f:QUEEN},
 {id:'welcome-to-hollywood',n:'Welcome To Hollywood',c:'queen',cat:'Cozy Small Room',m:'Sleeps 2 · Queen Bed · Ensuite',img:'2026/10/4-web-or-mls-Sampson-St-Wide-61.jpg',v:'Video__4_-_520_Sampson_St__Houston__TX_77003-optimized.mp4',f:QUEEN},
 {id:'ocean-getaway',n:'Ocean Getaway',c:'suite',cat:'Double Queen Suite',m:'2 Ensuites · Queen Bed + Pullout Sofa',img:'2026/10/3-1.webp',v:'Video__5_-_520_Sampson_St__Houston__TX_77003-optimized-1.mp4',size:'wide',f:SUITE},
 {id:'desert-vibes',n:'Desert Vibes',c:'suite',cat:'Double Queen Suite',m:'2 Ensuites · Queen Bed + Pullout Sofa',img:'2026/10/r34.webp',v:'Video__8_-_520_Sampson_St__Houston__TX_77003_1-optimized.mp4',f:SUITE},
 {id:'wander-room',n:'Wander Room Suite',c:'suite',cat:'Double Queen Suite',m:'2 Ensuites · Queen Bed + Pullout Sofa',img:'2026/10/r8.webp',v:'Video__10_-_520_Sampson_St__Houston__TX_77003-optimized.mp4',f:SUITE},
 {id:'mountain-views',n:'Mountain Views Suite',c:'suite',cat:'Double Queen Suite',m:'2 Ensuites · Queen Bed + Pullout Sofa',img:'2026/10/4.webp',v:'Video__9_-_520_Sampson_St__Houston__TX_77003-optimized.mp4',size:'wide',f:SUITE},
];
const ROOM=Object.fromEntries(ROOMS.map(r=>[r.id,r]));

/* ===== Room video lightbox ===== */
const lb=document.getElementById('lb'),lbv=document.getElementById('lbv');
function openLB(r){
  if(!lb)return;
  lbv.src=V(r.v);lbv.poster=U+r.img;
  document.getElementById('lbc').textContent=r.cat;
  document.getElementById('lbt').textContent=r.n;
  document.getElementById('lbm').textContent=r.m;
  document.getElementById('lbl').innerHTML=r.f.map(x=>`<li>${x}</li>`).join('');
  lb.classList.add('open');document.body.style.overflow='hidden';lbv.play().catch(()=>{});
}
function closeLB(){if(!lb)return;lb.classList.remove('open');lbv.pause();document.body.style.overflow=''}
if(lb){
  document.getElementById('lbx').onclick=closeLB;
  lb.addEventListener('click',e=>{if(e.target===lb)closeLB()});
  addEventListener('keydown',e=>{if(e.key==='Escape')closeLB()});
}

/* ===== Header + sticky bar on scroll ===== */
(function(){
  const hdr=document.getElementById('hdr'),sticky=document.getElementById('sticky');
  const hero=document.querySelector('.hero,.phero,.post-hero');
  function onScroll(){
    const y=scrollY,top=hero?hero.offsetTop:0,h=hero?hero.offsetHeight:400;
    if(hdr)hdr.classList.toggle('fixed',y>top+160);
    if(sticky)sticky.classList.toggle('show',y>top+h-100);
    document.querySelectorAll('[data-parallax]').forEach(el=>{
      const r=el.parentElement.getBoundingClientRect();
      if(r.bottom>0&&r.top<innerHeight){el.style.transform=`translateY(${(r.top/innerHeight)*-60}px)`}
    });
  }
  addEventListener('scroll',onScroll,{passive:true});onScroll();
})();

/* ===== Mobile nav ===== */
(function(){
  const mnav=document.getElementById('mnav'),b=document.getElementById('burger'),c=document.getElementById('mclose');
  if(!mnav||!b)return;
  b.onclick=()=>{mnav.classList.add('open');document.body.style.overflow='hidden'};
  c.onclick=()=>{mnav.classList.remove('open');document.body.style.overflow=''};
})();

/* ===== Reveal on scroll + counters ===== */
function countUp(el){
  const end=parseFloat(el.dataset.count),dec=+(el.dataset.dec||0),t0=performance.now(),d=1400;
  if(!end)return;
  setTimeout(()=>{el.textContent=end.toFixed(dec)},d+150); /* final value even if rAF is throttled */
  (function step(t){const p=Math.min((t-t0)/d,1),e=1-Math.pow(1-p,3);el.textContent=(end*e).toFixed(dec);if(p<1)requestAnimationFrame(step)})(t0);
}
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  e.target.classList.add('in');io.unobserve(e.target);
  e.target.querySelectorAll('[data-count]').forEach(countUp);
  if(e.target.dataset.count!==undefined)countUp(e.target);
}),{threshold:.15,rootMargin:'0px 0px -40px 0px'});
function watchReveal(root){(root||document).querySelectorAll('.rv:not(.in)').forEach(el=>io.observe(el))}
watchReveal();

/* ===== Booking bar → Cloudbeds with dates ===== */
(function(){
  const form=document.getElementById('bookForm');if(!form)return;
  const ci=document.getElementById('ci'),co=document.getElementById('co');
  const iso=d=>d.toISOString().slice(0,10);
  const today=new Date(),tmr=new Date(Date.now()+864e5);
  ci.min=iso(today);ci.value=iso(today);co.min=iso(tmr);co.value=iso(tmr);
  ci.addEventListener('change',()=>{const n=new Date(new Date(ci.value).getTime()+864e5);co.min=iso(n);if(co.value<=ci.value)co.value=iso(n)});
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const url=`https://hotels.cloudbeds.com/reservation/Yasy9X#checkin=${ci.value}&checkout=${co.value}&adults=${document.getElementById('gu').value}`;
    window.open(url,'_blank','noopener');
  });
})();

(()=>{const L=document.documentElement.lang,t={it:'Torna su',en:'Back to top',ru:'Наверх'}[L]||'Top';
const b=document.createElement('a');b.href='#top';b.className='totop';b.setAttribute('aria-label',t);b.title=t;b.innerHTML='<svg width="22" height="26" viewBox="0 0 16 18" fill="none" stroke="#111" stroke-width="1.6" aria-hidden="true"><path d="M8 17V2M2 8l6-6 6 6"/></svg>';
b.addEventListener('click',e=>{e.preventDefault();scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});
document.body.appendChild(b);const u=()=>b.classList.toggle('on',scrollY>Math.min(700,innerHeight));addEventListener('scroll',u,{passive:true});u();})();
(()=>{const L=document.documentElement.lang;
const T={it:{b:'Contattaci',h:'Scriveteci',wa:'WhatsApp',em:'Email',msg:'Ciao! Vorrei parlare di una possibile collaborazione.'},
en:{b:'Contact us',h:'Write to us',wa:'WhatsApp',em:'Email',msg:'Hi! I would like to talk about working together.'},
ru:{b:'Связаться',h:'Напишите нам',wa:'WhatsApp',em:'Email',msg:'Здравствуйте! Хочу обсудить сотрудничество.'}}[L]||{b:'Contact',h:'Write to us',wa:'WhatsApp',em:'Email',msg:'Hi!'};
const w=document.createElement('div');w.className='qc';
w.innerHTML=`<div class="qc-m" id="qc-m" role="menu"><p class="h">${T.h}</p>
<a role="menuitem" href="https://wa.me/393296057559?text=${encodeURIComponent(T.msg)}" target="_blank" rel="noopener"><span class="ic"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="1.6" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1 1 8 19z"/></svg></span>${T.wa}</a>
<a role="menuitem" href="mailto:info@digitalia.site"><span class="ic"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="14"/><path d="M3 6l9 7 9-7"/></svg></span>${T.em}</a></div>
<button class="qc-b" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="qc-m" aria-label="${T.b}" title="${T.b}"><svg class="m" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke-width="1.8" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/></svg><svg class="x" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke-width="1.8" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`;
document.body.appendChild(w);const b=w.querySelector('.qc-b');
const set=o=>{w.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
b.addEventListener('click',e=>{e.stopPropagation();set(!w.classList.contains('open'))});
document.addEventListener('click',e=>{if(!w.contains(e.target))set(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){set(false);b.focus()}});})();

/* reels: mark half-visible videos; clicking them scrolls the reel instead of playing */
(function(){document.querySelectorAll('.cs-track').forEach(function(t){
function mark(){var tr=t.getBoundingClientRect();t.querySelectorAll('figure').forEach(function(f){var r=f.getBoundingClientRect();var right=r.right>tr.right+6&&r.left<tr.right-6,left=r.left<tr.left-6&&r.right>tr.left+6;f.classList.toggle('peek',right||left);f.classList.toggle('peek-l',left&&!right);});}
t.addEventListener('scroll',function(){requestAnimationFrame(mark)},{passive:true});addEventListener('resize',mark);mark();setTimeout(mark,400);
t.addEventListener('click',function(e){var f=e.target.closest('figure');if(!f||!f.classList.contains('peek'))return;e.preventDefault();e.stopPropagation();var dir=f.classList.contains('peek-l')?-1:1;t.scrollBy({left:dir*(f.offsetWidth+20),behavior:'smooth'});},true);
});})();

/* case tease: strip peeks out twice, once per case */
(function(){if(!('IntersectionObserver' in window))return;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
document.querySelectorAll('.cs-case').forEach(function(a){var b=a.querySelector('.cs-body'),tg=a.querySelector('.cs-tog');if(!b||!tg||!b.querySelector('video'))return;
b.addEventListener('click',function(e){if(!b.classList.contains('tease')||b.classList.contains('open'))return;e.preventDefault();e.stopPropagation();b.classList.remove('tease');tg.click();},true);
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.disconnect();
[[250,1],[950,0],[1300,1],[2000,0]].forEach(function(s){setTimeout(function(){if(b.classList.contains('open'))return;b.classList.toggle('tease',!!s[1]);},s[0]);});});},{threshold:0,rootMargin:'0px 0px -35% 0px'});
io.observe(tg);});})();

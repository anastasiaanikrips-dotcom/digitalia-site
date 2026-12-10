(()=>{const L=document.documentElement.lang,t={it:'Torna su',en:'Back to top',ru:'Наверх'}[L]||'Top';
const b=document.createElement('a');b.href='#top';b.className='totop';b.setAttribute('aria-label',t);b.title=t;b.innerHTML='<svg width="16" height="18" viewBox="0 0 16 18" fill="none" stroke="#111" stroke-width="1.6" aria-hidden="true"><path d="M8 17V2M2 8l6-6 6 6"/></svg>';
b.addEventListener('click',e=>{e.preventDefault();scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});
document.body.appendChild(b);const u=()=>b.classList.toggle('on',scrollY>Math.min(700,innerHeight));addEventListener('scroll',u,{passive:true});u();})();

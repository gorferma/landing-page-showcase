// rotating quotes + preorder micro interaction
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// quote rotator
(function(){
  const rot = document.querySelector('[data-rotator]');
  if(!rot) return;
  const quotes = [...rot.querySelectorAll('.quote')];
  let i = 0;
  setInterval(()=>{ quotes[i].classList.remove('is-active'); i=(i+1)%quotes.length; quotes[i].classList.add('is-active'); }, 3500);
})();

// preorder button feedback
document.getElementById('preorder')?.addEventListener('click', (e)=>{
  const btn = e.currentTarget;
  const prev = btn.textContent;
  btn.textContent = 'Reserving…'; btn.setAttribute('disabled','true');
  setTimeout(()=>{ btn.textContent='Reserved ✓'; }, 900);
  setTimeout(()=>{ btn.textContent=prev; btn.removeAttribute('disabled'); }, 2200);
});

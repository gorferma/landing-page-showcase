// micro interaction for booking
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

document.addEventListener('submit', (e) => {
  const form = e.target;
  if (form.matches('.booking')){
    e.preventDefault();
    const btn = form.querySelector('button');
    const prev = btn.textContent;
    btn.disabled = true; btn.textContent = 'Searching…';
    setTimeout(()=>{ btn.textContent = 'Found 3 stays · View'; }, 900);
    setTimeout(()=>{ btn.disabled=false; btn.textContent = prev; }, 2200);
  }
});

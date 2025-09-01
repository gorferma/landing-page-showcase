// BlockWave small interactions
(function(){
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
  // playful jiggle on sticker hover
  document.querySelectorAll('.sticker').forEach(s=>{
    s.addEventListener('mouseenter', ()=>{
      s.style.transform += ' translate(-2px,-2px)';
    });
    s.addEventListener('mouseleave', ()=>{
      s.style.transform = s.style.transform.replace(' translate(-2px,-2px)','');
    });
  });
})();

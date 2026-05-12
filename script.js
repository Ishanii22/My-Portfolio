const obs = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); }), {threshold:0.1});
  document.querySelectorAll('.fade-in').forEach(el => obs.observe(el));
  const sb = document.getElementById('scrollTop');
  window.addEventListener('scroll', () => sb.classList.toggle('show', scrollY > 400));
  const barObs = new IntersectionObserver(es => {
    es.forEach(e => { if(e.isIntersecting) e.target.querySelectorAll('.skill-bar-fill').forEach(b => { b.style.animation='none'; b.offsetHeight; b.style.animation='barGrow 1.2s ease forwards'; }); });
  }, {threshold:0.2});
  document.querySelectorAll('.glass-card').forEach(c => barObs.observe(c));
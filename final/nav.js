// Shared navigation script
document.addEventListener('DOMContentLoaded', () => {
  // Hamburger toggle
  const btn = document.querySelector('.hamburger');
  const links = document.querySelector('.nav-links');
  if (btn && links) {
    btn.addEventListener('click', () => links.classList.toggle('open'));
  }

  // Active link highlight
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === currentPage) a.classList.add('active');
  });

  // Scroll-triggered bar animations
  const bars = document.querySelectorAll('.skill-bar-fill');
  if (bars.length) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.style.width = e.target.dataset.pct; obs.unobserve(e.target); } });
    }, { threshold: 0.2 });
    bars.forEach(b => { b.dataset.pct = b.style.getPropertyValue('--pct') || b.style.width; b.style.width = '0'; obs.observe(b); });
  }

  // Fade-in on scroll
  const fadeEls = document.querySelectorAll('.fade-in');
  if (fadeEls.length) {
    const fadeObs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
    }, { threshold: 0.1 });
    fadeEls.forEach(el => fadeObs.observe(el));
  }
});
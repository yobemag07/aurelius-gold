document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('header');
  const backToTop = document.getElementById('backToTop');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 30);
    backToTop.classList.toggle('show', window.scrollY > 600);
  };
  window.addEventListener('scroll', onScroll); onScroll();

  document.querySelector('.mobile-menu-toggle').addEventListener('click', () => document.querySelector('.nav-links').classList.toggle('open'));
  document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => document.querySelector('.nav-links').classList.remove('open')));
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  const observer = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  document.querySelectorAll('.counter').forEach(el => {
    const count = () => { const target = Number(el.dataset.target); let start = null; const tick = t => { start ??= t; const p = Math.min((t - start) / 1300, 1); el.textContent = (target * p).toFixed(target % 1 ? 1 : 0); if (p < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); };
    new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { count(); e.target.parentElement.parentElement && e.target.parentElement.parentElement; } }), { threshold: .8 }).observe(el);
  });

  document.querySelectorAll('.accordion-header').forEach(button => button.addEventListener('click', () => button.parentElement.classList.toggle('active')));
  let index = 0; const track = document.getElementById('testimonialTrack'); const cards = track.children.length;
  const move = delta => { index = (index + delta + cards) % cards; track.style.transform = `translateX(-${index * 100}%)`; };
  document.getElementById('prevBtn').addEventListener('click', () => move(-1)); document.getElementById('nextBtn').addEventListener('click', () => move(1)); setInterval(() => move(1), 7000);
  document.getElementById('contactForm').addEventListener('submit', e => { e.preventDefault(); document.getElementById('formSuccess').style.display = 'block'; e.target.reset(); });
  document.getElementById('newsletterForm').addEventListener('submit', e => { e.preventDefault(); e.target.innerHTML = '<strong class="gold-text">Thank you — you are subscribed.</strong>'; });
  document.getElementById('acceptCookies').addEventListener('click', () => document.getElementById('cookieConsent').style.display = 'none');

  if (window.Chart) {
    const gold = '#d9ad55', muted = '#8e96a3';
    const chartOptions = { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: muted }, grid: { display: false } }, y: { ticks: { color: muted }, grid: { color: 'rgba(255,255,255,.08)' } } } };
    new Chart(document.getElementById('heroMiniChart'), { type: 'line', data: { labels: ['','','','','','',''], datasets: [{ data: [2284,2290,2288,2312,2305,2332,2345], borderColor: gold, borderWidth: 2, pointRadius: 0, fill: true, backgroundColor: 'rgba(217,173,85,.08)', tension: .4 }] }, options: { ...chartOptions, scales: { x: { display: false }, y: { display: false } } } });
    new Chart(document.getElementById('performanceChart'), { type: 'line', data: { labels: ['2016','2017','2018','2019','2020','2021','2022','2023','2024','2025','2026'], datasets: [{ label: 'Gold', data: [100,108,105,118,154,148,146,168,190,212,234], borderColor: gold, borderWidth: 3, pointRadius: 2, tension: .35 }, { label: 'S&P 500', data: [100,122,116,148,175,210,170,204,246,276,284], borderColor: muted, borderWidth: 2, pointRadius: 2, tension: .35 }] }, options: { ...chartOptions, plugins: { legend: { display: false } } } });
  }
});

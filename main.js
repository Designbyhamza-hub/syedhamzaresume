// Navigation background on scroll
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 10);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Mobile menu
const menuBtn = document.getElementById('menuBtn');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('#menuPanel a').forEach(a =>
  a.addEventListener('click', () => {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  })
);

// Experience accordion
document.querySelectorAll('.job-head').forEach(head =>
  head.addEventListener('click', () => {
    const job = head.closest('.job');
    const open = job.classList.toggle('open');
    head.setAttribute('aria-expanded', String(open));
  })
);

const header = document.querySelector('.site-header');
const menu = document.querySelector('.menu-button');
const nav = document.querySelector('#main-nav');
header.dataset.enhanced = 'true';
menu.hidden = false;

function setMenuOpen(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
}

menu.addEventListener('click', () => {
  setMenuOpen(menu.getAttribute('aria-expanded') !== 'true');
});
nav.addEventListener('click', event => {
  if (event.target.closest('a')) setMenuOpen(false);
});
header.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || menu.getAttribute('aria-expanded') !== 'true') return;
  setMenuOpen(false);
  menu.focus();
});

if ('IntersectionObserver' in window) {
  const revealThreshold = 0.12;
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.intersectionRatio < revealThreshold) continue;
      if (!entry.target.contains(document.activeElement)) entry.target.dataset.revealed = '';
      reveal.unobserve(entry.target);
    }
  }, { threshold: revealThreshold });

  document.querySelectorAll('[data-reveal-once]').forEach(element => reveal.observe(element));
}

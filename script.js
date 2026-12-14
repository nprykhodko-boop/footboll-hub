const nav = document.getElementById('navigation');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page');
const toTop = document.getElementById('toTop');

// Посилання на другу HTML-сторінку сайту.
const mediaLink = document.createElement('a');
mediaLink.className = 'nav-link';
mediaLink.href = 'about.html';
mediaLink.textContent = 'Медіа та проєкт';
nav.appendChild(mediaLink);

function showPage(pageName) {
  const target = document.getElementById(pageName);
  if (!target) return;
  pages.forEach(page => page.classList.toggle('active', page.id === pageName));
  navLinks.forEach(link => link.classList.toggle('active', link.dataset.page === pageName));
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

navLinks.forEach(link => link.addEventListener('click', () => showPage(link.dataset.page)));
document.querySelectorAll('[data-go]').forEach(button => {
  button.addEventListener('click', () => showPage(button.dataset.go));
});
document.querySelectorAll('[data-page]').forEach(link => {
  if (!link.classList.contains('nav-link')) {
    link.addEventListener('click', event => {
      event.preventDefault();
      showPage(link.dataset.page);
    });
  }
});

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
window.addEventListener('scroll', () => {
  toTop.classList.toggle('visible', window.scrollY > 350);
});
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

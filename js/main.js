// Nexa Studio: mobile navigation, FAQ accordion, reveal effects and form validation.
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('nav-open');
    document.body.classList.toggle('menu-open');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('nav-open');
    document.body.classList.remove('menu-open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));
}
document.querySelectorAll('.faq-question').forEach(button => {
  button.addEventListener('click', () => {
    const item = button.closest('.faq-item');
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(row => {
      row.classList.remove('open');
      row.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      row.querySelector('.faq-question b').textContent = '+';
    });
    if (!wasOpen) {
      item.classList.add('open');
      button.setAttribute('aria-expanded', 'true');
      button.querySelector('b').textContent = '−';
    }
  });
});
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Subtle scroll reveal, with a safe fallback when IntersectionObserver is unavailable.
const revealTargets = document.querySelectorAll('.service-card, .proof-stat, .service-detail, .values-grid article, .faq-item, .story-copy');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(el => { el.classList.add('reveal'); observer.observe(el); });
} else revealTargets.forEach(el => el.classList.add('revealed'));

const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', event => {
    if (!form.checkValidity()) {
      event.preventDefault();
      form.reportValidity();
    }
  });
}

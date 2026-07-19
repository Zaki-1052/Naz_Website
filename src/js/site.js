// src/js/site.js — shared chrome behavior: mobile nav toggle + footer year fill.
document.addEventListener('DOMContentLoaded', () => {
  const burger = document.querySelector('.hamburger-menu');
  const menu = document.querySelector('nav ul');
  if (burger && menu) {
    burger.setAttribute('role', 'button');
    burger.setAttribute('tabindex', '0');
    burger.setAttribute('aria-expanded', 'false');
    const toggle = () => {
      const open = menu.classList.toggle('show');
      burger.setAttribute('aria-expanded', String(open));
    };
    burger.addEventListener('click', toggle);
    burger.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggle();
      }
    });
  }

  const year = document.getElementById('current-year');
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
});

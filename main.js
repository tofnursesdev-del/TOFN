// Mobile menu toggle
const menuBtn = document.getElementById('menu-btn');
const mobileNav = document.getElementById('mobile-nav');
const menuIcon = document.getElementById('menu-icon');

menuBtn.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('hidden') === false;
  menuBtn.setAttribute('aria-expanded', String(isOpen));
  menuIcon.setAttribute('href', isOpen ? '#i-close' : '#i-menu');
});

// Close the mobile menu after choosing a link, or when resizing to desktop
const closeMenu = () => {
  mobileNav.classList.add('hidden');
  menuBtn.setAttribute('aria-expanded', 'false');
  menuIcon.setAttribute('href', '#i-menu');
};
mobileNav.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
window.matchMedia('(min-width: 1024px)').addEventListener('change', (e) => e.matches && closeMenu());

// Scroll-reveal entry animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-in');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
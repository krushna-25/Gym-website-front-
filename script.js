/* ============================================================
   APEX GYM — script.js
   ============================================================ */

'use strict';

/* ── 1. LOADER ────────────────────────────────────────────── */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => loader.classList.add('hidden'), 1300);
});

/* ── 2. NAVBAR: scroll style + active link ───────────────── */
const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

function updateNavbar() {
  // Sticky style
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Active link highlighting
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}
window.addEventListener('scroll', updateNavbar, { passive: true });
updateNavbar();

/* ── 3. MOBILE MENU ──────────────────────────────────────── */
const hamburger   = document.getElementById('hamburger');
const navLinksEl  = document.getElementById('navLinks');

function closeMenu() {
  hamburger.classList.remove('open');
  navLinksEl.classList.remove('open');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
  const isOpen = navLinksEl.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close on link click
navLinksEl.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', closeMenu);
});

// Close on outside click
document.addEventListener('click', e => {
  if (!navbar.contains(e.target)) closeMenu();
});

/* ── 4. SMOOTH SCROLLING ─────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;
    window.scrollTo({ top: target.offsetTop - navH, behavior: 'smooth' });
  });
});

/* ── 5. SCROLL-TO-TOP BUTTON ─────────────────────────────── */
const scrollTopBtn = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('show', window.scrollY > 400);
}, { passive: true });
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ── 6. REVEAL ON SCROLL (Intersection Observer) ─────────── */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);
revealEls.forEach(el => revealObserver.observe(el));

/* ── 7. BUTTON RIPPLE EFFECT ─────────────────────────────── */
document.querySelectorAll('.ripple').forEach(btn => {
  btn.addEventListener('click', function (e) {
    this.classList.remove('active');
    // Trigger reflow so animation restarts
    void this.offsetWidth;
    this.classList.add('active');

    // Position the ripple at click point
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    this.style.setProperty('--rX', x + 'px');
    this.style.setProperty('--rY', y + 'px');
  });
});

/* ── 8. CONTACT FORM VALIDATION ──────────────────────────── */
const contactForm  = document.getElementById('contactForm');
const formSuccess  = document.getElementById('formSuccess');

function validateEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
}

function showError(inputId, msg) {
  const el = document.getElementById(inputId + 'Error');
  const input = document.getElementById(inputId);
  if (el) el.textContent = msg;
  if (input) input.style.borderColor = 'var(--clr-accent)';
}

function clearError(inputId) {
  const el = document.getElementById(inputId + 'Error');
  const input = document.getElementById(inputId);
  if (el) el.textContent = '';
  if (input) input.style.borderColor = '';
}

// Live clearing of errors
['fname', 'lname', 'email'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('input', () => clearError(id));
});

contactForm.addEventListener('submit', e => {
  e.preventDefault();
  let valid = true;

  const fname = document.getElementById('fname').value.trim();
  const lname = document.getElementById('lname').value.trim();
  const email = document.getElementById('email').value.trim();

  if (!fname) { showError('fname', 'First name is required.'); valid = false; }
  else clearError('fname');

  if (!lname) { showError('lname', 'Last name is required.'); valid = false; }
  else clearError('lname');

  if (!email) { showError('email', 'Email is required.'); valid = false; }
  else if (!validateEmail(email)) { showError('email', 'Enter a valid email address.'); valid = false; }
  else clearError('email');

  if (!valid) return;

  // Simulate submission
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  const original  = submitBtn.textContent;
  submitBtn.disabled  = true;
  submitBtn.textContent = 'Sending…';

  setTimeout(() => {
    submitBtn.disabled   = false;
    submitBtn.textContent = original;
    formSuccess.classList.add('show');
    contactForm.reset();
    setTimeout(() => formSuccess.classList.remove('show'), 5000);
  }, 1400);
});

/* ── 9. HERO PARALLAX (subtle) ───────────────────────────── */
const heroBg = document.querySelector('.hero-bg');
if (heroBg) {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      heroBg.style.transform = `scale(1.05) translateY(${scrolled * 0.2}px)`;
    }
  }, { passive: true });
}

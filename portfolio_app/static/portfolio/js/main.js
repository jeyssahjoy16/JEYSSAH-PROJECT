/* =========================================
   JEYSSAH JOY MOLEÑO — Portfolio JS
   ========================================= */

// ── CUSTOM CURSOR ──────────────────────────
const cursor      = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursorTrail');

if (cursor && cursorTrail) {
  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top  = e.clientY + 'px';
    setTimeout(() => {
      cursorTrail.style.left = e.clientX + 'px';
      cursorTrail.style.top  = e.clientY + 'px';
    }, 60);
  });
}

// ── NAV SCROLL EFFECT ──────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ── HAMBURGER TOGGLE ──────────────────────
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobClose   = document.getElementById('mobClose');

hamburger?.addEventListener('click', () => mobileMenu.classList.add('open'));
mobClose?.addEventListener('click',  () => mobileMenu.classList.remove('open'));
document.querySelectorAll('.mob-link').forEach(l =>
  l.addEventListener('click', () => mobileMenu.classList.remove('open'))
);

// ── SMOOTH SCROLL ─────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ── ACTIVE NAV LINK ───────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 110) current = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
});

// ── SKILL BARS ANIMATION ──────────────────
const skillSection = document.querySelector('.skills-section');
const spBars = document.querySelectorAll('.sp-bar');

const skillObs = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    spBars.forEach(bar => {
      bar.style.width = bar.getAttribute('data-width') + '%';
    });
    skillObs.disconnect();
  }
}, { threshold: 0.3 });

if (skillSection) skillObs.observe(skillSection);

// ── SCROLL REVEAL ─────────────────────────
const srEls = document.querySelectorAll('.sr');
const srObs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 90);
    }
  });
}, { threshold: 0.1 });

srEls.forEach(el => srObs.observe(el));

// Auto-add scroll reveal to cards
document.querySelectorAll('.skill-pill, .cert-card, .a-card, .ci-item').forEach(el => {
  el.classList.add('sr');
  srObs.observe(el);
});

// ── LIGHTBOX ─────────────────────────────
function openLightbox(src) {
  const lb    = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  lbImg.src   = src;
  lb.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
}

// Escape key closes lightbox
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
});

// ── CONTACT FORM SUBMIT STATE ─────────────
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function () {
    const btn  = this.querySelector('button[type="submit"]');
    btn.innerHTML = 'Sending… ✉';
    btn.disabled  = true;
    btn.style.opacity = '.75';
  });
}

// ── STAGGER SECTION CARDS ON LOAD ─────────
window.addEventListener('load', () => {
  document.querySelectorAll('.cert-card').forEach((el, i) => {
    el.style.animationDelay = (i * 0.1) + 's';
  });
});

// ── CONSOLE BRANDING ──────────────────────
console.log('%c ✿ Jeyssah Joy Moleño — Portfolio', 'color:#c97882;font-family:serif;font-size:16px;font-weight:bold;');
console.log('%c Built with Django 🌿', 'color:#7dab8c;font-family:monospace;font-size:11px;');

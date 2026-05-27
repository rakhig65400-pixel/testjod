/* ============================================
   JODGaming8 — Main JavaScript
   GSAP | AOS | Particles | Counters | Effects
   ============================================ */

'use strict';

/* ===== LOADER ===== */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
    initHeroAnimations();
  }, 2400);
});

document.body.style.overflow = 'hidden';

/* ===== AOS INIT ===== */
AOS.init({
  duration: 700,
  easing: 'ease-out-cubic',
  once: true,
  offset: 60,
});

/* ===== GSAP SCROLLTRIGGER ===== */
gsap.registerPlugin(ScrollTrigger);

/* ===== CUSTOM CURSOR ===== */
const cursorDot  = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');

if (window.matchMedia('(pointer: fine)').matches) {
  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left  = mouseX + 'px';
    cursorDot.style.top   = mouseY + 'px';
  });

  const animateRing = () => {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top  = ringY + 'px';
    requestAnimationFrame(animateRing);
  };
  animateRing();

  document.querySelectorAll('a, button, .gallery-item, .video-card, .social-card, .about-card, .stat-card').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
}

/* ===== PARTICLE CANVAS ===== */
const canvas  = document.getElementById('particles-canvas');
const ctx     = canvas.getContext('2d');
let particles = [];
let animFrameId;

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const PARTICLE_COUNT = window.innerWidth < 640 ? 40 : 80;

class Particle {
  constructor() { this.reset(true); }

  reset(initial = false) {
    this.x     = Math.random() * canvas.width;
    this.y     = initial ? Math.random() * canvas.height : canvas.height + 10;
    this.size  = Math.random() * 1.5 + 0.3;
    this.speedX = (Math.random() - 0.5) * 0.4;
    this.speedY = -(Math.random() * 0.5 + 0.2);
    this.opacity = Math.random() * 0.5 + 0.1;
    this.color = Math.random() > 0.6 ? '#7b2fff' : '#00f5ff';
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.opacity -= 0.0008;
    if (this.y < -10 || this.opacity <= 0) this.reset();
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = Math.max(0, this.opacity);
    ctx.fillStyle   = this.color;
    ctx.shadowBlur  = 6;
    ctx.shadowColor = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  animFrameId = requestAnimationFrame(animateParticles);
}
animateParticles();

/* ===== NAVIGATION ===== */
const navbar    = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');
const allLinks  = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  updateActiveLink();
  toggleBackToTop();
});

navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', open);
});

navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
  });
});

function updateActiveLink() {
  const scrollY = window.scrollY + 100;
  document.querySelectorAll('section[id]').forEach(section => {
    const top    = section.offsetTop;
    const height = section.offsetHeight;
    const id     = section.getAttribute('id');
    const link   = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) link.classList.toggle('active', scrollY >= top && scrollY < top + height);
  });
}

/* ===== HERO ANIMATIONS ===== */
function initHeroAnimations() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.from('.hero-badge',    { y: 30, opacity: 0, duration: 0.6 })
    .from('.hero-title .title-line', { y: 50, opacity: 0, duration: 0.7, stagger: 0.15 }, '-=0.3')
    .from('.hero-tagline',  { y: 30, opacity: 0, duration: 0.6 }, '-=0.4')
    .from('.hero-desc',     { y: 30, opacity: 0, duration: 0.6 }, '-=0.4')
    .from('.hero-buttons',  { y: 30, opacity: 0, duration: 0.6 }, '-=0.3')
    .from('.hero-socials',  { y: 20, opacity: 0, duration: 0.5 }, '-=0.3')
    .from('.hero-visual',   { scale: 0.8, opacity: 0, duration: 0.9, ease: 'elastic.out(1,0.6)' }, '-=0.9')
    .from('.scroll-indicator', { opacity: 0, duration: 0.6 }, '-=0.2');
}

/* ===== STAT COUNTERS ===== */
function formatNumber(n) {
  if (n >= 1e9) return (n / 1e9).toFixed(1) + 'B';
  if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M';
  if (n >= 1e3) return Math.round(n / 1e3) + 'K';
  return n.toLocaleString();
}

function animateCounters() {
  document.querySelectorAll('.stat-number').forEach(el => {
    const target   = parseInt(el.dataset.target, 10);
    const duration = 2200;
    const start    = performance.now();

    const tick = (now) => {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3);
      el.textContent = formatNumber(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

/* ===== SKILL BARS ===== */
function animateSkillBars() {
  document.querySelectorAll('.skill-fill').forEach(fill => {
    fill.style.width = fill.dataset.width + '%';
  });
}

/* ===== INTERSECTION OBSERVER ===== */
const statsSection = document.getElementById('stats');
const aboutSection = document.getElementById('about');

let countersTriggered  = false;
let skillsTriggered    = false;

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      if (entry.target === statsSection && !countersTriggered) {
        countersTriggered = true;
        animateCounters();
      }
      if (entry.target === aboutSection && !skillsTriggered) {
        skillsTriggered = true;
        setTimeout(animateSkillBars, 600);
      }
    }
  });
}, { threshold: 0.2 });

if (statsSection) observer.observe(statsSection);
if (aboutSection) observer.observe(aboutSection);

/* ===== GSAP PARALLAX ===== */
gsap.to('.hero-glow', {
  yPercent: 20,
  ease: 'none',
  scrollTrigger: { trigger: '.hero-section', start: 'top top', end: 'bottom top', scrub: true },
});

gsap.to('.hero-bg-grid', {
  yPercent: 10,
  ease: 'none',
  scrollTrigger: { trigger: '.hero-section', start: 'top top', end: 'bottom top', scrub: true },
});

/* ===== GALLERY LIGHTBOX ===== */
const lightbox      = document.getElementById('lightbox');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxImg   = document.getElementById('lightboxImg');
const lightboxCap   = document.getElementById('lightboxCaption');

const galleryData = {
  1: { bg: 'linear-gradient(135deg,#0d1b2a,#1a3050,#0a2a4a)', caption: 'Victory Royale' },
  2: { bg: 'linear-gradient(135deg,#2a0a2a,#4a1a5a,#1a0030)', caption: 'Clutch Play' },
  3: { bg: 'linear-gradient(135deg,#001a1a,#0a3a3a,#004040)', caption: 'Epic Setup' },
  4: { bg: 'linear-gradient(135deg,#2a1a00,#4a3010,#3a2000)', caption: 'Tournament Win' },
  5: { bg: 'linear-gradient(135deg,#1a0020,#2a1050,#100040)', caption: 'Live Stream' },
  6: { bg: 'linear-gradient(135deg,#002a10,#0a4a20,#003020)', caption: 'Gaming Highlights' },
};

document.querySelectorAll('.gallery-item[data-lightbox]').forEach(item => {
  item.addEventListener('click', () => {
    const id   = item.dataset.lightbox;
    const data = galleryData[id];
    if (!data) return;
    lightboxImg.style.background = data.bg;
    lightboxCap.textContent      = data.caption;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

/* ===== CONTACT FORM ===== */
const contactForm   = document.getElementById('contactForm');
const formSuccess   = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const btn = contactForm.querySelector('button[type="submit"]');
  btn.disabled    = true;
  btn.innerHTML   = '<i class="fas fa-spinner fa-spin"></i> Sending...';

  setTimeout(() => {
    contactForm.reset();
    btn.disabled  = false;
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    formSuccess.classList.add('visible');
    setTimeout(() => formSuccess.classList.remove('visible'), 5000);
  }, 1500);
});

/* ===== BACK TO TOP ===== */
const backToTop = document.getElementById('backToTop');

function toggleBackToTop() {
  backToTop.classList.toggle('visible', window.scrollY > 400);
}

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ===== SMOOTH SCROLL FOR NAV LINKS ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ===== VIDEO CARD HOVER TILT ===== */
document.querySelectorAll('.video-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect   = card.getBoundingClientRect();
    const x      = e.clientX - rect.left;
    const y      = e.clientY - rect.top;
    const cx     = rect.width  / 2;
    const cy     = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -4;
    const rotateY = ((x - cx) / cx) *  4;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ===== STAT CARD GLINT ===== */
document.querySelectorAll('.stat-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    gsap.to(card, { boxShadow: '0 20px 60px rgba(0,245,255,0.15)', duration: 0.3 });
  });
  card.addEventListener('mouseleave', () => {
    gsap.to(card, { boxShadow: 'none', duration: 0.3 });
  });
});

/* ===== ABOUT CARDS GLOW ===== */
document.querySelectorAll('.about-card, .social-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x    = e.clientX - rect.left;
    const y    = e.clientY - rect.top;
    card.style.setProperty('--mx', x + 'px');
    card.style.setProperty('--my', y + 'px');
  });
});

/* ===== NAV SCROLL SPY — GSAP ===== */
gsap.utils.toArray('section[id]').forEach(section => {
  ScrollTrigger.create({
    trigger: section,
    start: 'top center',
    end: 'bottom center',
    onEnter:      () => setActiveLink(section.id),
    onEnterBack:  () => setActiveLink(section.id),
  });
});

function setActiveLink(id) {
  allLinks.forEach(l => l.classList.remove('active'));
  const active = document.querySelector(`.nav-link[href="#${id}"]`);
  if (active) active.classList.add('active');
}

/* ===== FOOTER NAV SMOOTH SCROLL ===== */
document.querySelectorAll('.footer-nav a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ===== SECTION ENTRANCE — GSAP BATCH ===== */
ScrollTrigger.batch('.video-card, .about-card, .stat-card', {
  onEnter: (els) => gsap.from(els, {
    opacity: 0,
    y: 30,
    stagger: 0.08,
    duration: 0.7,
    ease: 'power2.out',
    overwrite: true,
  }),
  start: 'top 90%',
  once: true,
});

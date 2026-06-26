/**
 * Rujal Counselling Center — App Core
 * Navigation, mobile menu, scroll reveal, utilities
 */

/* ── Navigation ── */
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const menuBackdrop = document.getElementById('menuBackdrop');

function openMenu() {
  mobileMenu.classList.add('open');
  menuBackdrop.classList.add('open');
  document.body.classList.add('menu-open');
  menuToggle.classList.add('menu-open');
  menuToggle.setAttribute('aria-expanded', 'true');
  menuToggle.setAttribute('aria-label', 'Close menu');
  mobileMenu.setAttribute('aria-hidden', 'false');
  menuBackdrop.setAttribute('aria-hidden', 'false');
}

function closeMenu() {
  mobileMenu.classList.remove('open');
  menuBackdrop.classList.remove('open');
  document.body.classList.remove('menu-open');
  menuToggle.classList.remove('menu-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open menu');
  mobileMenu.setAttribute('aria-hidden', 'true');
  menuBackdrop.setAttribute('aria-hidden', 'true');
}

function toggleMenu() {
  mobileMenu.classList.contains('open') ? closeMenu() : openMenu();
}

menuToggle?.addEventListener('click', toggleMenu);
menuBackdrop?.addEventListener('click', closeMenu);

// Close menu on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMenu();
});

// Close menu when clicking a mobile nav link
mobileMenu?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => closeMenu());
});

/* ── Scroll Reveal (IntersectionObserver) ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── Mood / Support Finder ── */
const moods = [
  { title: 'Anxiety & Stress Support', text: 'Counselling can help you slow down racing thoughts, understand your triggers, and build calmer ways to respond to daily pressure.' },
  { title: 'Low Mood Support', text: 'If your energy feels low or everything feels heavy, counselling can help you talk through your emotions and rebuild small, manageable steps.' },
  { title: 'Grief & Emotional Support', text: 'If you are carrying loss, hurt, or a difficult transition, counselling can offer a safe place to speak, process, and heal gradually.' },
  { title: 'Self-Growth Support', text: 'If you are struggling with confidence, boundaries, or self-doubt, counselling can help you understand patterns and move forward with more clarity.' }
];

const moodTitle = document.getElementById('moodTitle');
const moodText = document.getElementById('moodText');

function selectMood(index, btn) {
  document.querySelectorAll('.mood-chip').forEach(chip => {
    chip.classList.remove('active');
    chip.setAttribute('aria-selected', 'false');
  });
  btn.classList.add('active');
  btn.setAttribute('aria-selected', 'true');
  moodTitle.textContent = moods[index].title;
  moodText.textContent = moods[index].text;
}

document.querySelectorAll('.mood-chip').forEach(chip => {
  chip.addEventListener('click', () => selectMood(parseInt(chip.dataset.mood), chip));
});

/* ── Services Tabs ── */
const services = [
  {
    label: 'Anxiety & Stress Support',
    title: 'Finding steadiness when your mind feels loud.',
    text: 'Counselling can help you understand what triggers anxiety, calm your body, reduce overthinking, and respond to daily stress with more confidence.',
    items: ['Grounding and calming techniques', 'Support with worry, panic, and overthinking', 'Practical tools for everyday stress']
  },
  {
    label: 'Low Mood & Depression',
    title: 'Support when even small things feel difficult.',
    text: 'Sessions offer a safe space to talk about sadness, emotional heaviness, low motivation, and the quiet struggles that can be hard to explain.',
    items: ['Steady emotional support', 'Understanding sadness, numbness, and fatigue', 'Small steps toward routine and stability']
  },
  {
    label: 'Grief & Life Changes',
    title: 'A steady space for loss, change, and painful transitions.',
    text: 'Grief does not follow a fixed timeline. Counselling gives you room to process what has changed and move through it with care.',
    items: ['Processing loss without pressure', 'Support through major life changes', 'Learning to carry grief with compassion']
  },
  {
    label: 'Self-Growth & Confidence',
    title: 'Understanding yourself with kindness and clarity.',
    text: 'Personal growth counselling can support self-confidence, healthier boundaries, communication, self-awareness, and emotional resilience.',
    items: ['Building self-confidence', 'Improving boundaries', 'Developing healthier coping patterns']
  }
];

const serviceLabel = document.getElementById('serviceLabel');
const serviceTitle = document.getElementById('serviceTitle');
const serviceText = document.getElementById('serviceText');
const serviceList = document.getElementById('serviceList');

function showService(index, btn) {
  document.querySelectorAll('.service-tab').forEach(tab => {
    tab.classList.remove('active');
    tab.setAttribute('aria-selected', 'false');
  });
  btn.classList.add('active');
  btn.setAttribute('aria-selected', 'true');
  const s = services[index];
  serviceLabel.textContent = s.label;
  serviceTitle.textContent = s.title;
  serviceText.textContent = s.text;
  serviceList.innerHTML = s.items.map(item => `<li>${item}</li>`).join('');
}

document.querySelectorAll('.service-tab').forEach(tab => {
  tab.addEventListener('click', () => showService(parseInt(tab.dataset.service), tab));
});

/* ── Gallery scroll arrows ── */
const galleryTrack = document.getElementById('galleryTrack');
const galleryPrev = document.getElementById('galleryPrev');
const galleryNext = document.getElementById('galleryNext');

function scrollGallery(direction) {
  if (!galleryTrack) return;
  const slide = galleryTrack.querySelector('.gallery-slide');
  if (!slide) return;
  const gap = 16; // gap in px
  const distance = slide.offsetWidth + gap;
  galleryTrack.scrollBy({ left: direction * distance, behavior: 'smooth' });
}

galleryPrev?.addEventListener('click', () => scrollGallery(-1));
galleryNext?.addEventListener('click', () => scrollGallery(1));

/* ── Footer year ── */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ── Toast utility ── */
window.showToast = function(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  toast.addEventListener('animationend', () => toast.remove(), { once: true });
};

/* ── Debounce utility ── */
window.debounce = function(fn, ms = 100) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
};

/* ── Smooth scroll for anchor links ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ── FAQ keyboard toggle (enhance <details> with button) ── */
document.querySelectorAll('.faq-question').forEach(summary => {
  summary.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      summary.parentElement.toggleAttribute('open');
    }
  });
});

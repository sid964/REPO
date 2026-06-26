/**
 * Rujal Counselling Center — Gallery & Lightbox
 * Swipe, keyboard nav, lazy loading, zoom effect
 */

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const gallerySlides = document.querySelectorAll('.gallery-slide');

let currentIndex = 0;
const totalImages = gallerySlides.length;

function getImageSrc(index) {
  const img = gallerySlides[index]?.querySelector('img');
  return img?.src || '';
}

function getImageAlt(index) {
  const img = gallerySlides[index]?.querySelector('img');
  return img?.alt || '';
}

function openLightbox(index) {
  currentIndex = index;
  lightboxImg.src = getImageSrc(index);
  lightboxImg.alt = getImageAlt(index);
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  lightboxClose.focus();
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImg.src = '';
  document.body.style.overflow = '';
}

function showPrev() {
  currentIndex = (currentIndex - 1 + totalImages) % totalImages;
  lightboxImg.src = getImageSrc(currentIndex);
  lightboxImg.alt = getImageAlt(currentIndex);
}

function showNext() {
  currentIndex = (currentIndex + 1) % totalImages;
  lightboxImg.src = getImageSrc(currentIndex);
  lightboxImg.alt = getImageAlt(currentIndex);
}

// Open from gallery slides
gallerySlides.forEach(slide => {
  slide.addEventListener('click', () => {
    const index = parseInt(slide.dataset.index, 10);
    openLightbox(index);
  });
});

// Close
lightboxClose?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

// Nav
lightboxPrev?.addEventListener('click', showPrev);
lightboxNext?.addEventListener('click', showNext);

// Keyboard
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') showPrev();
  if (e.key === 'ArrowRight') showNext();
});

// Swipe support
let touchStartX = 0;
let touchEndX = 0;

lightbox?.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

lightbox?.addEventListener('touchend', (e) => {
  touchEndX = e.changedTouches[0].screenX;
  handleSwipe();
}, { passive: true });

function handleSwipe() {
  const diff = touchStartX - touchEndX;
  if (Math.abs(diff) > 50) {
    diff > 0 ? showNext() : showPrev();
  }
}

// Preload next/prev images
function preloadImage(index) {
  const src = getImageSrc(index);
  if (src) {
    const img = new Image();
    img.src = src;
  }
}

lightboxPrev?.addEventListener('click', () => preloadImage((currentIndex - 1 + totalImages) % totalImages));
lightboxNext?.addEventListener('click', () => preloadImage((currentIndex + 1) % totalImages));

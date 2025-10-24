// Simple lightbox for portfolio interactive images
document.addEventListener('DOMContentLoaded', function () {
  const interactiveImages = document.querySelectorAll('.interactive');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.querySelector('.lightbox-close');

  function openLightbox(src, caption, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt || '';
    lightboxCaption.textContent = caption || '';
    lightbox.classList.remove('hidden');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.add('hidden');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImg.src = '';
    lightboxCaption.textContent = '';
    document.body.style.overflow = '';
  }

  interactiveImages.forEach(img => {
    img.style.cursor = 'pointer';
    img.addEventListener('click', () => {
      // use a larger version if available; otherwise reuse source
      const src = img.src;
      const caption = img.dataset.caption || img.alt || '';
      openLightbox(src, caption, img.alt);
    });
  });

  // close on overlay click or close button
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target === closeBtn) closeLightbox();
  });

  // close on Esc
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.classList.contains('hidden')) closeLightbox();
  });
});

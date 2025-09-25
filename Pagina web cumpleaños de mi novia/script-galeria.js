/* =========================
   Lightbox (Galería de recuerdos)
========================= */
const track = document.querySelector('.gallery-track');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');

let index = 0;
const itemWidth = 240; // ancho estimado de cada item + margen

nextBtn.addEventListener('click', () => {
  index++;
  const maxScroll = track.scrollWidth - track.clientWidth;
  track.style.transform = `translateX(-${Math.min(index * itemWidth, maxScroll)}px)`;
});

prevBtn.addEventListener('click', () => {
  index = Math.max(index - 1, 0);
  track.style.transform = `translateX(-${index * itemWidth}px)`;
});

// Desplazamiento táctil para móviles
let startX = 0;
track.addEventListener('touchstart', (e) => {
  startX = e.touches[0].clientX;
});

track.addEventListener('touchend', (e) => {
  const endX = e.changedTouches[0].clientX;
  if (startX - endX > 50) nextBtn.click();
  if (endX - startX > 50) prevBtn.click();
});

// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const closeBtn = document.querySelector('.lightbox .close');

document.querySelectorAll('.gallery-item img').forEach(img => {
  img.addEventListener('click', () => {
    lightbox.style.display = 'block';
    lightboxImg.src = img.src;
    lightboxCaption.textContent = img.alt;
  });
});

closeBtn.addEventListener('click', () => {
  lightbox.style.display = 'none';
});
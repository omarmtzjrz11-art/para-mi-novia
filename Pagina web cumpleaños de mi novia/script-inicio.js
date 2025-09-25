/* =========================
   Slider de imágenes (Hero)
========================= */
const slides = document.querySelectorAll('.slide');
let currentSlide = 0;

function showSlide(index) {
  slides.forEach(slide => slide.classList.remove('active'));
  slides[index].classList.add('active');
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

// Mostrar la primera slide
showSlide(currentSlide);

// Cambiar cada 4 segundos
setInterval(nextSlide, 4000);


/* =========================
   Corazones flotando en Hero
========================= */
const heartsContainer = document.querySelector('.hearts-container');
const heartImage = 'img/corazon.png'; // Cambia por tu imagen

function createHeart() {
  const heart = document.createElement('img');
  heart.src = heartImage;
  heart.classList.add('heart');

  // Posición inicial horizontal aleatoria
  heart.style.left = Math.random() * window.innerWidth + 'px';
  
  // Tamaño aleatorio
  const size = 20 + Math.random() * 30; // entre 20px y 50px
  heart.style.width = size + 'px';

  // Movimiento horizontal aleatorio
  heart.style.setProperty('--x-move', (Math.random() * 100 - 50) + 'px');

  // Duración aleatoria de la animación
  const duration = 4 + Math.random() * 4; // entre 4s y 8s
  heart.style.animationDuration = duration + 's';

  heartsContainer.appendChild(heart);

  // Elimina el corazón después de que termine la animación
  setTimeout(() => {
    heart.remove();
  }, duration * 1000);
}

// Crea un corazón cada 300ms
setInterval(createHeart, 300);

/* =========================
   Texto del Hero animado (tipo escritura)
========================= */
// Hero: mensaje en dos partes
const typedText = document.getElementById('typed-text');
const messages = [
  "Feliz Cumpleaños, Amor 💖",
  "Bienvenida a tu página sorpresa, llena de amor 🌷"
];
let messageIndex = 0;
let charIndex = 0;

function typeWriterHero() {
  if (charIndex < messages[messageIndex].length) {
    typedText.innerHTML += messages[messageIndex].charAt(charIndex);
    charIndex++;
    setTimeout(typeWriterHero, 100); // velocidad de escritura
  } else {
    // Cuando termina la primera frase
    if (messageIndex < messages.length - 1) {
      messageIndex++;
      charIndex = 0;
      typedText.innerHTML += "<br>"; // salto de línea
      setTimeout(typeWriterHero, 500); // espera antes de la segunda frase
    }
  }
}

typeWriterHero();


/* =========================
   Menú hamburguesa
========================= */
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  hamburger.classList.toggle('toggle');
});

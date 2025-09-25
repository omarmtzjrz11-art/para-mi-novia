//Memorama
const container = document.querySelector('.memorama-container');
let cards = Array.from(container.querySelectorAll('.card'));

// Mezclar cartas
cards.sort(() => 0.5 - Math.random());
cards.forEach(card => container.appendChild(card));

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let parejasEncontradas = 0;
const totalParejas = 6;
const mensajeFinal = document.getElementById('mensaje-final');
const confetiContainer = document.getElementById('confeti-container');

cards.forEach(card => {
  card.addEventListener('click', () => {
    if (lockBoard || card.classList.contains('flipped')) return;

    card.classList.add('flipped');

    if (!firstCard) {
      firstCard = card;
    } else {
      secondCard = card;
      lockBoard = true;

      if (firstCard.dataset.pair === secondCard.dataset.pair) {
        firstCard = null;
        secondCard = null;
        lockBoard = false;
        parejasEncontradas++;

        // Mostrar mensaje y confeti si todas las parejas se encontraron
        if (parejasEncontradas === totalParejas) {
          mensajeFinal.style.display = 'block';
          lanzarConfeti(100); // cantidad de confeti
        }
      } else {
        setTimeout(() => {
          firstCard.classList.remove('flipped');
          secondCard.classList.remove('flipped');
          firstCard = null;
          secondCard = null;
          lockBoard = false;
        }, 1000);
      }
    }
  });
});

// Función para lanzar confeti
function lanzarConfeti(cantidad) {
  for (let i = 0; i < cantidad; i++) {
    const confeti = document.createElement('div');
    confeti.classList.add('confeti');
    confeti.style.left = Math.random() * window.innerWidth + 'px';
    confeti.style.backgroundColor = `hsl(${Math.random() * 360}, 80%, 60%)`;
    confeti.style.animationDuration = (2 + Math.random() * 2) + 's';
    confetiContainer.appendChild(confeti);

    // Eliminar confeti después de la animación
    confeti.addEventListener('animationend', () => {
      confeti.remove();
    });
  }
}
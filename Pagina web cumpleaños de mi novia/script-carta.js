/* =========================
   Animación de Carta
========================= */
const cartaTexto = `
Querida Amada Mía ❤️,

Hoy no solo celebro tu cumpleaños, sino también el regalo más grande que la vida me ha dado: tú.  
Cada instante a tu lado es un capítulo hermoso de nuestra historia, una historia que deseo seguir escribiendo contigo, día tras día, año tras año.  

Agradezco cada sonrisa que me has regalado, cada abrazo que me ha dado paz y cada palabra que ha llenado mi corazón de alegría.  
Gracias por ser esa persona increíble que transforma mis días en algo especial, por tu ternura, tu fuerza y por la forma en la que haces que todo tenga sentido cuando estás cerca.  

Hoy quiero recordarte lo mucho que te amo, lo orgulloso que me siento de ti y lo feliz que me haces.  
Eres mi confidente, mi apoyo, mi compañera y mi más grande amor.  
Si pudiera, detendría el tiempo en cada momento a tu lado para nunca dejar de sentir esta felicidad que solo tú sabes darme.

Espero que esta pequeña sorpresa refleje, aunque sea un poquito, todo el amor y agradecimiento que tengo por ti.  
Quiero que sepas que, sin importar lo que pase, siempre estaré aquí para ti, para cuidarte, apoyarte y hacerte sonreír.  

Gracias por ser tú, por existir, por ser mi lugar seguro y mi mayor sueño hecho realidad.  
Feliz cumpleaños, amor de mi vida.  
Que este nuevo año esté lleno de alegría, metas cumplidas y momentos inolvidables… y que en cada uno de ellos, yo pueda estar contigo.

Con todo mi amor,  
Tú Omar 💖
`;

const cartaElement = document.getElementById('carta-text');
let cartaIndex = 0;

function escribirCarta() {
  if (cartaIndex < cartaTexto.length) {
    cartaElement.innerHTML += cartaTexto.charAt(cartaIndex);
    cartaIndex++;
    setTimeout(escribirCarta, 50); // Velocidad de escritura
  }
}

/* Iniciar la carta cuando la sección esté visible */
window.addEventListener('scroll', () => {
  const cartaSection = document.getElementById('carta');
  const posicion = cartaSection.getBoundingClientRect().top;
  const pantalla = window.innerHeight;

  function iniciarPetalos() {
  const petalosContainer = document.querySelector('.petalos-container');
  const totalPetalos = 30; // Número de pétalos

  for (let i = 0; i < totalPetalos; i++) {
    const petalo = document.createElement('div');
    petalo.classList.add('petal');

    // Posición horizontal aleatoria
    petalo.style.left = Math.random() * 100 + 'vw';

    // Velocidad y retraso aleatorio
    petalo.style.animationDuration = (5 + Math.random() * 5) + 's';
    petalo.style.animationDelay = Math.random() * 5 + 's';

    petalosContainer.appendChild(petalo);
  }
}

  if (posicion < pantalla && cartaIndex === 0) {
    escribirCarta();
    iniciarPetalos();
  }
});
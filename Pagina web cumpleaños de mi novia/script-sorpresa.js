/* =========================
   Ramo
========================= */
function mostrarRamo() {
  const ramo = document.getElementById('ramo');
  const final = document.getElementById('final');

  // Animación del ramo
  ramo.style.opacity = 1;
  ramo.style.transform = 'scale(1.2)';

  // Mostrar mensaje final después de 1 segundo
  setTimeout(() => {
    final.style.opacity = 1;
  }, 1000);
}


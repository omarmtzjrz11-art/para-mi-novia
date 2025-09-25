  document.getElementById('play-video').addEventListener('click', () => {
    const videoWrapper = document.getElementById('video-placeholder');

    // Reemplaza el contenido por el video con autoplay
    videoWrapper.innerHTML = `
      <video id="special-video" controls autoplay style="width:100%; border-radius:12px;">
        <source src="video/nosotros.mp4" type="video/mp4">
        Tu navegador no soporta la reproducción de videos.
      </video>
    `;
  });
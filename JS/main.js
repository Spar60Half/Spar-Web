function buildCarousel() {
  const grid = document.getElementById('grid');
  if (!grid) return;
  grid.style.imageRendering = 'pixelated';
  
  const imgSrc = 'Images/SparFace.gif';
  const viewportW = window.innerWidth;
  const viewportH = window.innerHeight;
  const isMobile = viewportW <= 768;
  const cellSize = isMobile ? 80 : 120;
  const gap = isMobile ? 6 : 10;
  const cols = Math.ceil(viewportW / (cellSize + gap)) + 1;
  const rows = Math.ceil(viewportH / (cellSize + gap)) + 1;
  const totalCols = cols * 2;
  const total = totalCols * rows;
  grid.innerHTML = '';
  grid.style.gridTemplateColumns = `repeat(${totalCols}, ${cellSize}px)`;
  grid.style.gridAutoRows = `${cellSize}px`;
  for (let i = 0; i < total; i++) {
    const img = document.createElement('img');
    img.src = imgSrc;
    img.alt = '';
    grid.appendChild(img);
  }
  const halfWidth = (totalCols / 2) * (cellSize + gap);
  grid.style.setProperty('--loop-distance', `-${halfWidth}px`);
  grid.style.animation = 'none';
  void grid.offsetWidth;
  grid.style.animation = '';
}


document.addEventListener('DOMContentLoaded', () => {
  buildCarousel();

  const boton = document.getElementById('icmlink');
  const boton1 = document.getElementById('youtubelink');
  const boton2 = document.getElementById('itchlink')
  const gmail = document.getElementById("gmail")
  const sonido = document.getElementById('select');
  const sonido1 = document.getElementById('button');
  const Icm = document.getElementById('icm')
  const box = document.getElementById('opf')
  const playermusic = document.getElementById('playermusic')
  let colora = null;
  let opacitya = '0';
  if (boton && sonido) {
    boton.addEventListener('mouseenter', () => {
      sonido.currentTime = 0;
      sonido.preservesPitch = false;
      const min = 0.8;
      const max = 1.2;
      sonido.playbackRate = Math.random() * (max - min) + min;
      sonido.play().catch(error => {
        console.log("El navegador bloqueó el sonido hasta que hagas clic en la página.");
      });
      const nuevoColor = boton.getAttribute('data-color') || '#ffffff';
      const nuevaOpacidad = boton.getAttribute('data-opacity') || '0.8';
      if (nuevoColor === colora && nuevaOpacidad === opacitya) {
        return;
      }
      if (nuevoColor !== colora) {
        opf.style.setProperty('--color-flash', nuevoColor);
        colora = nuevoColor;
      }
      if (nuevaOpacidad !== opacitya) {
        opf.style.setProperty('--opacidad-flash', nuevaOpacidad);
        opacitya = nuevaOpacidad;
      }
    });
  }
  if (boton && sonido1) {
    boton.addEventListener('click', () => {
      sonido1.currentTime = 0;
      sonido1.preservesPitch = false;
      const min = 0.8;
      const max = 1.2;
      sonido1.playbackRate = Math.random() * (max - min) + min;
      sonido1.play().catch(error => {
        console.log("El navegador bloqueó el sonido hasta que hagas clic en la página.");
      });
      const nuevoColor = boton.getAttribute('data-color') || '#ffffff';
      const nuevaOpacidad = boton.getAttribute('data-opacity') || '0.8';
      if (nuevoColor === colora && nuevaOpacidad === opacitya) {
        return;
      }
      if (nuevoColor !== colora) {
        opf.style.setProperty('--color-flash', nuevoColor);
        colora = nuevoColor;
      }
      if (nuevaOpacidad !== opacitya) {
        opf.style.setProperty('--opacidad-flash', nuevaOpacidad);
        opacitya = nuevaOpacidad;
      }
    });
  }
  if (boton1 && sonido) {
    boton1.addEventListener('mouseenter', () => {
      sonido.currentTime = 0;
      sonido.preservesPitch = false;
      const min = 0.8;
      const max = 1.2;
      sonido.playbackRate = Math.random() * (max - min) + min;
      sonido.play().catch(error => {
        console.log("El navegador bloqueó el sonido hasta que hagas clic en la página.");
      });
      const nuevoColor = boton1.getAttribute('data-color') || '#ffffff';
      const nuevaOpacidad = boton1.getAttribute('data-opacity') || '0.8';
      if (nuevoColor === colora && nuevaOpacidad === opacitya) {
        return;
      }
      if (nuevoColor !== colora) {
        opf.style.setProperty('--color-flash', nuevoColor);
        colora = nuevoColor;
      }
      if (nuevaOpacidad !== opacitya) {
        opf.style.setProperty('--opacidad-flash', nuevaOpacidad);
        opacitya = nuevaOpacidad;
      }
    });
  }
  if (boton1 && sonido1) {
    boton1.addEventListener('click', () => {
      sonido1.currentTime = 0;
      sonido1.preservesPitch = false;
      const min = 0.8;
      const max = 1.2;
      sonido1.playbackRate = Math.random() * (max - min) + min;
      sonido1.play().catch(error => {
        console.log("El navegador bloqueó el sonido hasta que hagas clic en la página.");
      });
      const nuevoColor = boton1.getAttribute('data-color') || '#ffffff';
      const nuevaOpacidad = boton1.getAttribute('data-opacity') || '0.8';
      if (nuevoColor === colora && nuevaOpacidad === opacitya) {
        return;
      }
      if (nuevoColor !== colora) {
        opf.style.setProperty('--color-flash', nuevoColor);
        colora = nuevoColor;
      }
      if (nuevaOpacidad !== opacitya) {
        opf.style.setProperty('--opacidad-flash', nuevaOpacidad);
        opacitya = nuevaOpacidad;
      }
    });
  }
  if (boton2 && sonido) {
    boton2.addEventListener('mouseenter', () => {
      sonido.currentTime = 0;
      sonido.preservesPitch = false;
      const min = 0.8;
      const max = 1.2;
      sonido.playbackRate = Math.random() * (max - min) + min;
      sonido.play().catch(error => {
        console.log("El navegador bloqueó el sonido hasta que hagas clic en la página.");
      });
      const nuevoColor = boton2.getAttribute('data-color') || '#ffffff';
      const nuevaOpacidad = boton2.getAttribute('data-opacity') || '0.8';
      if (nuevoColor === colora && nuevaOpacidad === opacitya) {
        return;
      }
      if (nuevoColor !== colora) {
        opf.style.setProperty('--color-flash', nuevoColor);
        colora = nuevoColor;
      }
      if (nuevaOpacidad !== opacitya) {
        opf.style.setProperty('--opacidad-flash', nuevaOpacidad);
        opacitya = nuevaOpacidad;
      }
    });
  }
  if (boton2 && sonido1) {
    boton2.addEventListener('click', () => {
      sonido1.currentTime = 0;
      sonido1.preservesPitch = false;
      const min = 0.8;
      const max = 1.2;
      sonido1.playbackRate = Math.random() * (max - min) + min;
      sonido1.play().catch(error => {
        console.log("El navegador bloqueó el sonido hasta que hagas clic en la página.");
      });
      const nuevoColor = boton2.getAttribute('data-color') || '#ffffff';
      const nuevaOpacidad = boton2.getAttribute('data-opacity') || '0.8';
      if (nuevoColor === colora && nuevaOpacidad === opacitya) {
        return;
      }
      if (nuevoColor !== colora) {
        opf.style.setProperty('--color-flash', nuevoColor);
        colora = nuevoColor;
      }
      if (nuevaOpacidad !== opacitya) {
        opf.style.setProperty('--opacidad-flash', nuevaOpacidad);
        opacitya = nuevaOpacidad;
      }
    });
  }
  if (gmail && sonido) {
    gmail.addEventListener('mouseenter', () => {
      sonido.currentTime = 0;
      sonido.preservesPitch = false;
      const min = 0.8;
      const max = 1.2;
      sonido.playbackRate = Math.random() * (max - min) + min;
      sonido.play().catch(error => {
        console.log("El navegador bloqueó el sonido hasta que hagas clic en la página.");
      });
      const nuevoColor = gmail.getAttribute('data-color') || '#ffffff';
      const nuevaOpacidad = gmail.getAttribute('data-opacity') || '0.8';
      if (nuevoColor === colora && nuevaOpacidad === opacitya) {
        return;
      }
      if (nuevoColor !== colora) {
        opf.style.setProperty('--color-flash', nuevoColor);
        colora = nuevoColor;
      }
      if (nuevaOpacidad !== opacitya) {
        opf.style.setProperty('--opacidad-flash', nuevaOpacidad);
        opacitya = nuevaOpacidad;
      }
    });
  }
  if (Icm && sonido) {
    Icm.addEventListener('mouseenter', () => {
      sonido.currentTime = 0;
      sonido.preservesPitch = false;
      const min = 0.8;
      const max = 1.2;
      sonido.playbackRate = Math.random() * (max - min) + min;
      sonido.play().catch(error => {
        console.log("El navegador bloqueó el sonido hasta que hagas clic en la página.");
      });
      const nuevoColor = Icm.getAttribute('data-color') || '#ffffff';
      const nuevaOpacidad = Icm.getAttribute('data-opacity') || '0.8';
      if (nuevoColor === colora && nuevaOpacidad === opacitya) {
        return;
      }
      if (nuevoColor !== colora) {
        opf.style.setProperty('--color-flash', nuevoColor);
        colora = nuevoColor;
      }
      if (nuevaOpacidad !== opacitya) {
        opf.style.setProperty('--opacidad-flash', nuevaOpacidad);
        opacitya = nuevaOpacidad;
      }
    });
  }
  if (playermusic && sonido) {
    playermusic.addEventListener('mouseenter', () => {
      sonido.currentTime = 0;
      sonido.preservesPitch = false;
      const min = 0.8;
      const max = 1.2;
      sonido.playbackRate = Math.random() * (max - min) + min;
      sonido.play().catch(error => {
        console.log("El navegador bloqueó el sonido hasta que hagas clic en la página.");
      });
      const nuevoColor = playermusic.getAttribute('data-color') || '#ffffff';
      const nuevaOpacidad = playermusic.getAttribute('data-opacity') || '0.8';
      if (nuevoColor === colora && nuevaOpacidad === opacitya) {
        return;
      }
      if (nuevoColor !== colora) {
        opf.style.setProperty('--color-flash', nuevoColor);
        colora = nuevoColor;
      }
      if (nuevaOpacidad !== opacitya) {
        opf.style.setProperty('--opacidad-flash', nuevaOpacidad);
        opacitya = nuevaOpacidad;
      }
    });

  }
});


window.addEventListener('resize', buildCarousel);
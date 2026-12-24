// Animación simple al cargar la página
document.addEventListener("DOMContentLoaded", () => {
    const contenedor = document.querySelector(".contenedor");
    contenedor.classList.add("animar");
  
    // Ejemplo de pequeña interactividad:
    // mostrar un mensaje emergente al pasar por la foto
    const foto = document.querySelector(".foto-perfil");
    foto.addEventListener("mouseenter", () => {
      foto.style.transform = "scale(1.05)";
    });
    foto.addEventListener("mouseleave", () => {
      foto.style.transform = "scale(1)";
    });
  });
// Efecto de animación al cargar
document.addEventListener("DOMContentLoaded", () => {
    const contenedor = document.querySelector(".contenedor");
    contenedor.classList.add("animar");
  
    // Efecto al pasar por la foto
    const foto = document.querySelector(".foto-perfil");
    foto.addEventListener("mouseenter", () => {
      foto.style.transform = "scale(1.05)";
    });
    foto.addEventListener("mouseleave", () => {
      foto.style.transform = "scale(1)";
    });
  
    // --- INTERACTIVIDAD DEL ACORDEÓN ---
    const botones = document.querySelectorAll(".acordeon-btn");
  
    botones.forEach(btn => {
      btn.addEventListener("click", () => {
        const contenido = btn.nextElementSibling;
  
        // Cerrar los demás acordeones
        document.querySelectorAll(".acordeon-contenido").forEach(c => {
          if (c !== contenido) {
            c.classList.remove("activo");
          }
        });
  
        // Alternar visibilidad del actual
        contenido.classList.toggle("activo");
      });
    });
  });

  // Cambiar entre Jardín, Primaria y Secundaria
function abrirEtapa(evento, nombreEtapa) {
  const contenidos = document.querySelectorAll(
    '.trayectoria-tabs .tab-content'
  );

  contenidos.forEach(contenido => {
    contenido.classList.remove('active');
  });

  const botones = document.querySelectorAll(
    '.trayectoria-tabs .tab-btn'
  );

  botones.forEach(boton => {
    boton.classList.remove('active');
  });

  document.getElementById(nombreEtapa).classList.add('active');
  evento.currentTarget.classList.add('active');
}

// CARRUSEL: MI CAMINO A LA ESCUELA
document.addEventListener('DOMContentLoaded', () => {
  const carrusel = document.querySelector('.camino-carrusel');

  if (!carrusel) return;

  const fotos = carrusel.querySelectorAll('.camino-slide');
  const anterior = carrusel.querySelector('.camino-prev');
  const siguiente = carrusel.querySelector('.camino-next');

  let fotoActual = 0;

  function mostrarFoto(numero) {
    fotos[fotoActual].classList.remove('active');

    fotoActual = (numero + fotos.length) % fotos.length;

    fotos[fotoActual].classList.add('active');
  }

  anterior.addEventListener('click', () => {
    mostrarFoto(fotoActual - 1);
  });

  siguiente.addEventListener('click', () => {
    mostrarFoto(fotoActual + 1);
  });

  setInterval(() => {
    mostrarFoto(fotoActual + 1);
  }, 5000);
});
    
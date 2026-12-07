// ===== Configuración =====
const CORREO = "pabloquiroga0987@gmail.com";

// ===================================================
// 1. Menú para celular (botón hamburguesa)
// ===================================================
const menuBoton = document.getElementById("menu-boton");
const menuEnlaces = document.getElementById("menu-enlaces");

menuBoton.addEventListener("click", () => {
  const abierto = menuEnlaces.classList.toggle("abierto");
  menuBoton.classList.toggle("abierto", abierto);
  menuBoton.setAttribute("aria-expanded", abierto);
});

// Cierra el menú al tocar un enlace
menuEnlaces.querySelectorAll("a").forEach((enlace) => {
  enlace.addEventListener("click", () => {
    menuEnlaces.classList.remove("abierto");
    menuBoton.classList.remove("abierto");
    menuBoton.setAttribute("aria-expanded", false);
  });
});

// ===================================================
// 2. Resaltar en el menú la sección que se está viendo
// ===================================================
const secciones = document.querySelectorAll("header[id], section[id]");
const enlacesMenu = document.querySelectorAll('.menu-enlaces a[href^="#"]');

const observadorMenu = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        enlacesMenu.forEach((a) => {
          a.classList.toggle("activo", a.getAttribute("href") === "#" + entrada.target.id);
        });
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);

secciones.forEach((seccion) => observadorMenu.observe(seccion));

// ===================================================
// 3. Animación de las secciones al bajar
// ===================================================
const observadorRevelar = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visible");
        observadorRevelar.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".revelar").forEach((el) => observadorRevelar.observe(el));

// ===================================================
// 4. Formulario de contacto (abre el correo con el mensaje listo)
// ===================================================
const formulario = document.getElementById("form-contacto");
const campoNombre = document.getElementById("nombre");
const campoCorreo = document.getElementById("correo");
const campoMensaje = document.getElementById("mensaje");
const aviso = document.getElementById("form-aviso");

function marcar(campo, malo) {
  campo.classList.toggle("invalido", malo);
  return malo;
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nombre = campoNombre.value.trim();
  const correo = campoCorreo.value.trim();
  const mensaje = campoMensaje.value.trim();

  const errores = [
    marcar(campoNombre, nombre.length < 3),
    marcar(campoCorreo, !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)),
    marcar(campoMensaje, mensaje.length < 10),
  ];

  if (errores.some(Boolean)) {
    aviso.className = "form-aviso";
    aviso.textContent = "Revisa los campos en rojo: nombre, correo válido y un mensaje de al menos 10 letras.";
    return;
  }

  const asunto = `Contacto desde el portafolio - ${nombre}`;
  const cuerpo = `${mensaje}\n\n— ${nombre}\n${correo}`;
  window.location.href =
    `mailto:${CORREO}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;

  aviso.className = "form-aviso ok";
  aviso.textContent = "¡Listo! Se abrió tu aplicación de correo con el mensaje.";
  formulario.reset();
});

// ===================================================
// 5. Año actual en el pie de página
// ===================================================
document.getElementById("anio").textContent = new Date().getFullYear();

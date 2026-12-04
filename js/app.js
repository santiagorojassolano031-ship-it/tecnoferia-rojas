const API_URL = "http://127.0.0.1:5000";

document.addEventListener("DOMContentLoaded", () => {
  configurarMenuMovil();
  cargarAgendaDesdeAPI();
  configurarFormulario();
});


function configurarMenuMovil() {
  const btnMenu = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  const enlaces = navMenu.querySelectorAll("a");

  btnMenu.addEventListener("click", () => {
    const abierto = navMenu.classList.toggle("activo");
    btnMenu.setAttribute("aria-expanded", String(abierto));
  });

  enlaces.forEach((enlace) => {
    enlace.addEventListener("click", () => {
      navMenu.classList.remove("activo");
      btnMenu.setAttribute("aria-expanded", "false");
    });
  });
}


async function cargarAgendaDesdeAPI() {
  const contenedorAgenda = document.getElementById("agenda-lista");
  const selectCharla = document.getElementById("charla");

  try {
    const respuesta = await fetch(`${API_URL}/charlas`);
    if (!respuesta.ok) {
      throw new Error("No se pudo obtener la agenda desde el servidor");
    }

    const charlas = await respuesta.json();

    contenedorAgenda.innerHTML = charlas
      .map(
        (charla) => `
        <article class="tarjeta-charla">
          <div class="charla-info">
            <h3>${charla.titulo}</h3>
            <p class="ponente">Ponente: ${charla.ponente}</p>
            <p class="horario">${charla.hora} &bull; ${charla.sala}</p>
          </div>
          <img src="${charla.imagen}" alt="Ilustración de ${charla.titulo}" class="charla-img">
        </article>
      `
      )
      .join("");

    selectCharla.innerHTML =
      '<option value="">Seleccione una charla de la agenda</option>' +
      charlas
        .map(
          (charla) =>
            `<option value="${charla.titulo}">${charla.titulo}</option>`
        )
        .join("");
  } catch (error) {
    console.warn("JSON-Server apagado, usando agenda estática:", error.message);
  }
}


function configurarFormulario() {
  const formulario = document.getElementById("form-inscripcion");
  const mensajeEstado = document.getElementById("mensaje-formulario");

  formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    limpiarErrores();

    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const programa = document.getElementById("programa").value;
    const charla = document.getElementById("charla").value;
    const aceptaDatos = document.getElementById("datos").checked;

    let esValido = true;

    const regexNombre = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{3,}$/;
    if (!nombre) {
      mostrarError("error-nombre", "El nombre completo es obligatorio.");
      esValido = false;
    } else if (!regexNombre.test(nombre)) {
      mostrarError("error-nombre", "Ingrese un nombre válido (mínimo 3 letras).");
      esValido = false;
    }

    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!correo) {
      mostrarError("error-correo", "El correo electrónico es obligatorio.");
      esValido = false;
    } else if (!regexCorreo.test(correo)) {
      mostrarError("error-correo", "Ingrese un correo electrónico válido.");
      esValido = false;
    }

    if (!programa) {
      mostrarError("error-programa", "Seleccione su programa académico.");
      esValido = false;
    }

    if (!charla) {
      mostrarError("error-charla", "Seleccione una charla de la agenda.");
      esValido = false;
    }

    if (!aceptaDatos) {
      mostrarError("error-datos", "Debe aceptar la política de tratamiento de datos.");
      esValido = false;
    }

    if (!esValido) {
      return;
    }

    const nuevaInscripcion = {
      nombre,
      correo,
      programa,
      charla,
      aceptaDatos,
      fechaRegistro: new Date().toISOString()
    };

    try {
      const respuesta = await fetch(`${API_URL}/inscripciones`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(nuevaInscripcion)
      });

      if (!respuesta.ok) {
        throw new Error("Error al guardar la inscripción.");
      }

      mensajeEstado.textContent = `¡Inscripción confirmada para ${nombre} en "${charla}"!`;
      mensajeEstado.className = "mensaje-estado exito";
      formulario.reset();
    } catch (error) {
      mensajeEstado.textContent =
        "No se pudo conectar con JSON-Server. Ejecútalo en la terminal en el puerto 3000.";
      mensajeEstado.className = "mensaje-estado error";
    }
  });
}

function mostrarError(idElemento, texto) {
  document.getElementById(idElemento).textContent = texto;
}

function limpiarErrores() {
  document.querySelectorAll(".error-msg").forEach((span) => {
    span.textContent = "";
  });

  const mensajeEstado = document.getElementById("mensaje-formulario");
  mensajeEstado.textContent = "";
  mensajeEstado.className = "mensaje-estado";
}
// ==========================================
// VALIDACIÓN DEL FORMULARIO (registro.html)
// ==========================================

const FORMATO_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Muestra un error debajo del campo y lo marca en rojo
function mostrarError(idCampo, mensaje) {
    const aviso = document.getElementById("error-" + idCampo);
    aviso.textContent = mensaje;

    const contenedor = aviso.closest(".campo");
    if (contenedor) {
        contenedor.classList.remove("campo-valido");
        contenedor.classList.add("campo-invalido");
    }
}

// Marca el campo en verde y muestra un mensaje de campo válido
function mostrarValido(idCampo, mensaje) {
    const aviso = document.getElementById("error-" + idCampo);
    aviso.textContent = mensaje;

    const contenedor = aviso.closest(".campo");
    if (contenedor) {
        contenedor.classList.remove("campo-invalido");
        contenedor.classList.add("campo-valido");
    }
}

// Quita todos los mensajes y los colores de los campos
function limpiarMensajes() {
    document.querySelectorAll(".mensaje-error").forEach(function (aviso) {
        aviso.textContent = "";
    });

    document.querySelectorAll(".campo-invalido, .campo-valido").forEach(function (campo) {
        campo.classList.remove("campo-invalido", "campo-valido");
    });

    const caja = document.getElementById("mensaje-confirmacion");
    caja.textContent = "";
    caja.className = "";
}

// Muestra el mensaje general (tipo: "exito" o "error")
function mostrarMensajeGeneral(texto, tipo) {
    const caja = document.getElementById("mensaje-confirmacion");
    caja.textContent = texto;
    caja.className = tipo;
}

// Valida cada campo y devuelve true si todos son correctos
function validarFormulario(datos) {
    let valido = true;

    // Tipo de movimiento
    if (!datos.tipo) {
        mostrarError("tipo", "Seleccione Ingreso o Gasto.");
        valido = false;
    }

    // Monto
    if (datos.monto === "") {
        mostrarError("monto", "El monto es obligatorio.");
        valido = false;
    } else if (!Number.isFinite(Number(datos.monto)) || Number(datos.monto) <= 0) {
        mostrarError("monto", "El monto debe ser un número mayor que cero.");
        valido = false;
    } else {
        mostrarValido("monto", "Monto válido.");
    }

    // Descripción
    if (datos.descripcion === "") {
        mostrarError("descripcion", "La descripción es obligatoria.");
        valido = false;
    } else {
        mostrarValido("descripcion", "Descripción válida.");
    }

    // Correo electrónico
    if (datos.correo === "") {
        mostrarError("correo", "El correo electrónico es obligatorio.");
        valido = false;
    } else if (!FORMATO_CORREO.test(datos.correo)) {
        mostrarError("correo", "Formato de correo inválido.");
        valido = false;
    } else {
        mostrarValido("correo", "Correo válido.");
    }

    // Categoría
    if (datos.categoria === "") {
        mostrarError("categoria", "Seleccione una categoría.");
        valido = false;
    } else {
        mostrarValido("categoria", "Categoría seleccionada.");
    }

    // Fecha
    if (datos.fecha === "") {
        mostrarError("fecha", "La fecha es obligatoria.");
        valido = false;
    } else if (Number.isNaN(new Date(datos.fecha + "T00:00:00").getTime())) {
        mostrarError("fecha", "Introduzca una fecha válida.");
        valido = false;
    } else {
        mostrarValido("fecha", "Fecha válida.");
    }

    return valido;
}

document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("form-registro");

    // Si la página no tiene el formulario, no hacemos nada.
    if (!formulario) {
        return;
    }

    formulario.addEventListener("submit", function (event) {

        event.preventDefault();
        limpiarMensajes();

        const tipo = document.querySelector('input[name="tipo"]:checked');

        const datos = {
            tipo: tipo ? tipo.value : "",
            monto: document.getElementById("monto").value.trim(),
            descripcion: document.getElementById("descripcion").value.trim(),
            correo: document.getElementById("correo").value.trim(),
            categoria: document.getElementById("categoria").value,
            fecha: document.getElementById("fecha").value
        };

        if (validarFormulario(datos)) {
            if (typeof crearMovimiento === "function") {
                try {
                    const creado = crearMovimiento(datos);
                    formulario.reset();
                    limpiarMensajes();
                    mostrarMensajeGeneral(
                        `¡Movimiento #${creado.id} guardado correctamente! Puedes consultarlo en el Resumen Financiero.`,
                        "exito"
                    );
                } catch (error) {
                    mostrarMensajeGeneral(error.message || "No se pudo guardar el movimiento.", "error");
                }
            } else {
                mostrarMensajeGeneral("Todos los datos son válidos.", "exito");
            }
        } else {
            mostrarMensajeGeneral("Revisa los campos marcados en rojo.", "error");
        }
    });

    // Al limpiar el formulario se borran también los mensajes
    formulario.addEventListener("reset", limpiarMensajes);

});

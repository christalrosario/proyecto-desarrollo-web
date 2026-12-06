

// VALIDACIÓN DEL FORMULARIO

document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("form-registro");

    if (!formulario) {
        return;
    }

    formulario.addEventListener("submit", function (event) {

        event.preventDefault();

        const tipo = document.querySelector('input[name="tipo"]:checked');
        const monto = document.getElementById("monto").value.trim();
        const descripcion = document.getElementById("descripcion").value.trim();
        const correo = document.getElementById("correo").value.trim();
        const categoria = document.getElementById("categoria").value;
        const fecha = document.getElementById("fecha").value;

        let valido = true;

        // Limpiar mensajes anteriores
        document.querySelectorAll(".mensaje-error").forEach(function (mensaje) {
            mensaje.textContent = "";
        });

        const confirmacion = document.getElementById("mensaje-confirmacion");
        confirmacion.textContent = "";

        // Validar tipo de movimiento
        if (!tipo) {
            document.getElementById("error-tipo").textContent =
                "Seleccione Ingreso o Gasto.";
            valido = false;
        }

        // Validar monto
        if (monto === "" || !Number.isFinite(Number(monto)) || Number(monto) <= 0) {
            document.getElementById("error-monto").textContent =
                "El monto debe ser mayor que cero.";
            valido = false;
        }

        // Validar descripción
        if (descripcion === "") {
            document.getElementById("error-descripcion").textContent =
                "La descripción es obligatoria.";
            valido = false;
        }

        // Validar correo electrónico
        const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formatoCorreo.test(correo)) {
            document.getElementById("error-correo").textContent =
                "Introduzca un correo electrónico válido.";
            valido = false;
        }

        // Validar categoría
        if (categoria === "") {
            document.getElementById("error-categoria").textContent =
                "Seleccione una categoría.";
            valido = false;
        }

        // Validar fecha
        if (fecha === "") {
            document.getElementById("error-fecha").textContent =
                "La fecha es obligatoria.";
            valido = false;
        } else {
            const fechaSeleccionada = new Date(fecha + "T00:00:00");

            if (Number.isNaN(fechaSeleccionada.getTime())) {
                document.getElementById("error-fecha").textContent =
                    "Introduzca una fecha válida.";
                valido = false;
            }
        }

        // Mostrar confirmación
        if (valido) {
            confirmacion.textContent =
                "¡Movimiento validado correctamente! Todos los datos son válidos.";
        }

    });

    // Limpiar mensajes al reiniciar el formulario
    formulario.addEventListener("reset", function () {

        document.querySelectorAll(".mensaje-error").forEach(function (mensaje) {
            mensaje.textContent = "";
        });

        document.getElementById("mensaje-confirmacion").textContent = "";

    });

});

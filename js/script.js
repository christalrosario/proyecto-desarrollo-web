// FUNCIONES DE CÁLCULO FINANCIERO

// Calcula el balance entre ingresos y gastos
function calcularBalance(ingresos, gastos) {
    return ingresos - gastos;
}

// Calcula el total de ingresos
function calcularIngresos(listaIngresos) {
    return listaIngresos.reduce((total, ingreso) => total + Number(ingreso), 0);
}

// Calcula el total de gastos
function calcularGastos(listaGastos) {
    return listaGastos.reduce((total, gasto) => total + Number(gasto), 0);
}
// CONEXIÓN CON LA CALCULADORA HTML

document.addEventListener("DOMContentLoaded", function () {

    const campoIngresos = document.getElementById("calc-ingresos");
    const campoGastos = document.getElementById("calc-gastos");
    const botonCalcular = document.getElementById("btn-calcular");
    const resultado = document.getElementById("resultado-balance");

    if (!campoIngresos || !campoGastos || !botonCalcular || !resultado) {
        console.error("No se encontraron los elementos de la calculadora.");
        return;
    }

    botonCalcular.addEventListener("click", function () {

        const ingresos = Number(campoIngresos.value);
        const gastos = Number(campoGastos.value);

        if (campoIngresos.value === "" || campoGastos.value === "" ||
            ingresos < 0 || gastos < 0) {
            resultado.textContent = "Introduce ingresos y gastos válidos.";
            return;
        }

        const balance = calcularBalance(ingresos, gastos);

        resultado.textContent = `Balance disponible: $${balance.toFixed(2)}`;
    });

});
// Calcula el resumen financiero
function obtenerResumenFinanciero(ingresos, gastos) {
    const totalIngresos = calcularIngresos(ingresos);
    const totalGastos = calcularGastos(gastos);

    return {
        ingresos: totalIngresos,
        gastos: totalGastos,
        balance: calcularBalance(totalIngresos, totalGastos)
    };
}


// ==========================================
// VALIDACIÓN DEL FORMULARIO - LORAINE UREÑA
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("form-registro");

    // Si la página no contiene el formulario, no ejecutamos nada.
    if (!formulario) {
        return;
    }

    formulario.addEventListener("submit", function (event) {

        event.preventDefault();

        // Obtener los valores del formulario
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

        // 1. Validar tipo de movimiento
        if (!tipo) {
            document.getElementById("error-tipo").textContent =
                "Seleccione Ingreso o Gasto.";
            valido = false;
        }

        // 2. Validar monto
        if (monto === "" || !Number.isFinite(Number(monto)) || Number(monto) <= 0) {
            document.getElementById("error-monto").textContent =
                "El monto debe ser un número mayor que cero.";
            valido = false;
        }

        // 3. Validar descripción
        if (descripcion === "") {
            document.getElementById("error-descripcion").textContent =
                "La descripción es obligatoria.";
            valido = false;
        }

        // 4. Validar correo electrónico
        const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formatoCorreo.test(correo)) {
            document.getElementById("error-correo").textContent =
                "Introduzca un correo electrónico válido.";
            valido = false;
        }

        // 5. Validar categoría
        if (categoria === "") {
            document.getElementById("error-categoria").textContent =
                "Seleccione una categoría.";
            valido = false;
        }

        // 6. Validar fecha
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

        // Mostrar confirmación si todos los datos son correctos
        if (valido) {
            confirmacion.textContent =
                "¡Movimiento validado correctamente! Todos los datos son válidos.";
        }

    });

    // Limpiar mensajes al presionar el botón Limpiar
    formulario.addEventListener("reset", function () {

        document.querySelectorAll(".mensaje-error").forEach(function (mensaje) {
            mensaje.textContent = "";
        });

        document.getElementById("mensaje-confirmacion").textContent = "";

    });

});

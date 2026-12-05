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

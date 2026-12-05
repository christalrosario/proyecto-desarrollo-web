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

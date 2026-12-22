// ==========================================================================
// FinControl - Módulo de Movimientos Financieros (Agregar, Listar y Consultar)
// Aporte: Destel Matos - Programación para crear y consultar movimientos
// ==========================================================================

const STORAGE_KEY_MOVIMIENTOS = "fincontrol_movimientos";

const ETIQUETAS_CATEGORIA = {
  salario: "Salario",
  alimentacion: "Alimentación",
  servicios: "Servicios",
  transporte: "Transporte"
};

const MOVIMIENTOS_INICIALES = [
  {
    id: 1,
    fecha: "2026-11-01",
    descripcion: "Pago de nómina quincenal",
    categoria: "salario",
    tipo: "ingreso",
    monto: 22500.0,
    correo: "usuario@fincontrol.com"
  },
  {
    id: 2,
    fecha: "2026-11-04",
    descripcion: "Compra en supermercado",
    categoria: "alimentacion",
    tipo: "gasto",
    monto: 6200.0,
    correo: "usuario@fincontrol.com"
  },
  {
    id: 3,
    fecha: "2026-11-10",
    descripcion: "Factura de electricidad e internet",
    categoria: "servicios",
    tipo: "gasto",
    monto: 4850.0,
    correo: "usuario@fincontrol.com"
  },
  {
    id: 4,
    fecha: "2026-11-15",
    descripcion: "Pago de nómina quincenal",
    categoria: "salario",
    tipo: "ingreso",
    monto: 22500.0,
    correo: "usuario@fincontrol.com"
  },
  {
    id: 5,
    fecha: "2026-11-18",
    descripcion: "Combustible y transporte",
    categoria: "transporte",
    tipo: "gasto",
    monto: 3400.0,
    correo: "usuario@fincontrol.com"
  }
];

function _obtenerStorage(storagePersonalizado) {
  if (storagePersonalizado) {
    return storagePersonalizado;
  }
  if (typeof window !== "undefined" && window.localStorage) {
    return window.localStorage;
  }
  return null;
}

/**
 * Obtiene todos los movimientos almacenados en localStorage.
 * Si aún no existen datos guardados, inicializa con los registros base de ejemplo.
 */
function obtenerMovimientos(storagePersonalizado) {
  const storage = _obtenerStorage(storagePersonalizado);
  if (!storage) {
    return MOVIMIENTOS_INICIALES.map((m) => ({ ...m }));
  }

  try {
    const raw = storage.getItem(STORAGE_KEY_MOVIMIENTOS);
    if (!raw) {
      const iniciales = MOVIMIENTOS_INICIALES.map((m) => ({ ...m }));
      storage.setItem(STORAGE_KEY_MOVIMIENTOS, JSON.stringify(iniciales));
      return iniciales;
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return MOVIMIENTOS_INICIALES.map((m) => ({ ...m }));
    }

    return parsed;
  } catch (error) {
    console.error("Error al leer movimientos de localStorage:", error);
    return MOVIMIENTOS_INICIALES.map((m) => ({ ...m }));
  }
}

/**
 * Persiste la lista de movimientos en localStorage.
 */
function guardarMovimientos(listaMovimientos, storagePersonalizado) {
  const storage = _obtenerStorage(storagePersonalizado);
  if (!storage) {
    return false;
  }

  storage.setItem(STORAGE_KEY_MOVIMIENTOS, JSON.stringify(listaMovimientos));
  return true;
}

/**
 * Crea y guarda un nuevo movimiento financiero (ingreso o gasto).
 * @param {Object} datos - { tipo, monto, descripcion, categoria, fecha, correo }
 * @returns {Object} Movimiento creado y persistido
 */
function crearMovimiento(datos, storagePersonalizado) {
  if (!datos || typeof datos !== "object") {
    throw new Error("Los datos del movimiento son obligatorios.");
  }

  const tipo = String(datos.tipo || "").trim().toLowerCase();
  const monto = Number(datos.monto);
  const descripcion = String(datos.descripcion || "").trim();
  const categoria = String(datos.categoria || "").trim().toLowerCase();
  const fecha = String(datos.fecha || "").trim();
  const correo = String(datos.correo || "").trim();

  if (tipo !== "ingreso" && tipo !== "gasto") {
    throw new Error("El tipo de movimiento debe ser 'ingreso' o 'gasto'.");
  }
  if (!Number.isFinite(monto) || monto <= 0) {
    throw new Error("El monto debe ser un número mayor que cero.");
  }
  if (!descripcion) {
    throw new Error("La descripción del movimiento es obligatoria.");
  }
  if (!categoria) {
    throw new Error("La categoría del movimiento es obligatoria.");
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha) || Number.isNaN(new Date(fecha + "T00:00:00").getTime())) {
    throw new Error("La fecha debe tener un formato válido (YYYY-MM-DD).");
  }

  const lista = obtenerMovimientos(storagePersonalizado);
  const siguienteId = lista.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;

  const nuevoMovimiento = {
    id: siguienteId,
    tipo,
    monto: Number(monto.toFixed(2)),
    descripcion,
    categoria,
    fecha,
    correo
  };

  lista.push(nuevoMovimiento);
  guardarMovimientos(lista, storagePersonalizado);

  return nuevoMovimiento;
}

/**
 * Consulta y filtra los movimientos financieros registrados.
 * @param {Object} filtros - { tipo, categoria, busqueda, fechaDesde, fechaHasta }
 * @returns {Array<Object>} Lista de movimientos ordenados del más reciente al más antiguo
 */
function consultarMovimientos(filtros = {}, storagePersonalizado) {
  const lista = obtenerMovimientos(storagePersonalizado);
  const tipoFiltro = String(filtros.tipo || "").trim().toLowerCase();
  const categoriaFiltro = String(filtros.categoria || "").trim().toLowerCase();
  const busqueda = String(filtros.busqueda || "").trim().toLowerCase();
  const fechaDesde = String(filtros.fechaDesde || "").trim();
  const fechaHasta = String(filtros.fechaHasta || "").trim();

  const filtrados = lista.filter((mov) => {
    if (tipoFiltro && tipoFiltro !== "todos" && mov.tipo !== tipoFiltro) {
      return false;
    }
    if (categoriaFiltro && categoriaFiltro !== "todas" && mov.categoria !== categoriaFiltro) {
      return false;
    }
    if (busqueda) {
      const etiquetaCat = obtenerEtiquetaCategoria(mov.categoria).toLowerCase();
      const coincide =
        mov.descripcion.toLowerCase().includes(busqueda) ||
        etiquetaCat.includes(busqueda) ||
        mov.tipo.toLowerCase().includes(busqueda);
      if (!coincide) {
        return false;
      }
    }
    if (fechaDesde && mov.fecha < fechaDesde) {
      return false;
    }
    if (fechaHasta && mov.fecha > fechaHasta) {
      return false;
    }
    return true;
  });

  return filtrados.sort((a, b) => {
    if (a.fecha !== b.fecha) {
      return a.fecha < b.fecha ? 1 : -1;
    }
    return (Number(b.id) || 0) - (Number(a.id) || 0);
  });
}

/**
 * Consulta un movimiento específico por su identificador único.
 */
function obtenerMovimientoPorId(id, storagePersonalizado) {
  const lista = obtenerMovimientos(storagePersonalizado);
  return lista.find((mov) => Number(mov.id) === Number(id)) || null;
}

function obtenerEtiquetaCategoria(clave) {
  const normalizada = String(clave || "").trim().toLowerCase();
  if (ETIQUETAS_CATEGORIA[normalizada]) {
    return ETIQUETAS_CATEGORIA[normalizada];
  }
  return normalizada ? normalizada.charAt(0).toUpperCase() + normalizada.slice(1) : "Sin categoría";
}

function formatearMoneda(valor) {
  return Number(valor || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function formatearFechaVisual(fechaISO) {
  if (!fechaISO || !/^\d{4}-\d{2}-\d{2}$/.test(fechaISO)) {
    return fechaISO || "";
  }
  const [anio, mes, dia] = fechaISO.split("-");
  return `${dia}/${mes}/${anio}`;
}

/**
 * Actualiza las tarjetas del Resumen Financiero en index.html usando
 * las funciones de cálculo del proyecto.
 */
function actualizarResumenFinanciero(movimientos) {
  const ingresosMontos = movimientos
    .filter((m) => m.tipo === "ingreso")
    .map((m) => Number(m.monto));
  const gastosMontos = movimientos
    .filter((m) => m.tipo === "gasto")
    .map((m) => Number(m.monto));

  const totalIngresos =
    typeof calcularIngresos === "function"
      ? calcularIngresos(ingresosMontos)
      : ingresosMontos.reduce((acc, n) => acc + n, 0);

  const totalGastos =
    typeof calcularGastos === "function"
      ? calcularGastos(gastosMontos)
      : gastosMontos.reduce((acc, n) => acc + n, 0);

  const balance =
    typeof calcularBalance === "function"
      ? calcularBalance(totalIngresos, totalGastos)
      : totalIngresos - totalGastos;

  const elIngresos = document.getElementById("total-ingresos");
  const elGastos = document.getElementById("total-gastos");
  const elBalance = document.getElementById("total-balance");
  const elDetalleGastos = document.getElementById("detalle-gastos");

  if (elIngresos) {
    elIngresos.textContent = `+$${formatearMoneda(totalIngresos)}`;
  }
  if (elGastos) {
    elGastos.textContent = `-$${formatearMoneda(totalGastos)}`;
  }
  if (elBalance) {
    const signo = balance < 0 ? "-" : "";
    elBalance.textContent = `${signo}$${formatearMoneda(Math.abs(balance))}`;
    elBalance.classList.remove("income", "expense", "balance");
    elBalance.classList.add(balance < 0 ? "expense" : "balance");
  }
  if (elDetalleGastos) {
    if (totalIngresos > 0) {
      const porcentaje = ((totalGastos / totalIngresos) * 100).toFixed(1);
      elDetalleGastos.textContent = `${porcentaje}% de los ingresos`;
    } else {
      elDetalleGastos.textContent = "Sin ingresos registrados";
    }
  }
}

/**
 * Renderiza la lista de movimientos en la tabla HTML de index.html.
 */
function listarMovimientosEnTabla(movimientos, cuerpoTabla) {
  if (!cuerpoTabla) {
    return;
  }

  cuerpoTabla.innerHTML = "";

  if (!movimientos.length) {
    const filaVacia = document.createElement("tr");
    const celdaVacia = document.createElement("td");
    celdaVacia.colSpan = 5;
    celdaVacia.className = "tabla-vacia";
    celdaVacia.textContent = "No se encontraron movimientos con los filtros seleccionados.";
    filaVacia.appendChild(celdaVacia);
    cuerpoTabla.appendChild(filaVacia);
    return;
  }

  movimientos.forEach((mov) => {
    const fila = document.createElement("tr");

    const tdFecha = document.createElement("td");
    tdFecha.setAttribute("data-label", "Fecha");
    tdFecha.textContent = formatearFechaVisual(mov.fecha);

    const tdDescripcion = document.createElement("td");
    tdDescripcion.setAttribute("data-label", "Descripción");
    tdDescripcion.textContent = mov.descripcion;

    const tdCategoria = document.createElement("td");
    tdCategoria.setAttribute("data-label", "Categoría");
    tdCategoria.textContent = obtenerEtiquetaCategoria(mov.categoria);

    const tdTipo = document.createElement("td");
    tdTipo.setAttribute("data-label", "Tipo");
    tdTipo.textContent = mov.tipo === "ingreso" ? "Ingreso" : "Gasto";

    const tdMonto = document.createElement("td");
    tdMonto.setAttribute("data-label", "Monto");
    const esIngreso = mov.tipo === "ingreso";
    tdMonto.className = esIngreso ? "income" : "expense";
    tdMonto.textContent = `${esIngreso ? "+" : "-"}$${formatearMoneda(mov.monto)}`;

    fila.appendChild(tdFecha);
    fila.appendChild(tdDescripcion);
    fila.appendChild(tdCategoria);
    fila.appendChild(tdTipo);
    fila.appendChild(tdMonto);

    cuerpoTabla.appendChild(fila);
  });
}

// ==========================================================================
// Inicialización automática de la vista de listado/consulta (index.html)
// ==========================================================================
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", function () {
    const cuerpoTabla = document.getElementById("tabla-movimientos-body");
    if (!cuerpoTabla) {
      return;
    }

    const filtroTipo = document.getElementById("filtro-tipo");
    const filtroCategoria = document.getElementById("filtro-categoria");
    const filtroBusqueda = document.getElementById("filtro-busqueda");
    const btnLimpiarFiltros = document.getElementById("btn-limpiar-filtros");
    const contadorMovimientos = document.getElementById("contador-movimientos");

    function refrescarListado() {
      const todos = obtenerMovimientos();
      actualizarResumenFinanciero(todos);

      const filtros = {
        tipo: filtroTipo ? filtroTipo.value : "todos",
        categoria: filtroCategoria ? filtroCategoria.value : "todas",
        busqueda: filtroBusqueda ? filtroBusqueda.value : ""
      };

      const consultados = consultarMovimientos(filtros);
      listarMovimientosEnTabla(consultados, cuerpoTabla);

      if (contadorMovimientos) {
        contadorMovimientos.textContent = `Mostrando ${consultados.length} de ${todos.length} movimientos`;
      }
    }

    if (filtroTipo) {
      filtroTipo.addEventListener("change", refrescarListado);
    }
    if (filtroCategoria) {
      filtroCategoria.addEventListener("change", refrescarListado);
    }
    if (filtroBusqueda) {
      filtroBusqueda.addEventListener("input", refrescarListado);
    }
    if (btnLimpiarFiltros) {
      btnLimpiarFiltros.addEventListener("click", function () {
        if (filtroTipo) filtroTipo.value = "todos";
        if (filtroCategoria) filtroCategoria.value = "todas";
        if (filtroBusqueda) filtroBusqueda.value = "";
        refrescarListado();
      });
    }

    window.addEventListener("storage", function (event) {
      if (event.key === STORAGE_KEY_MOVIMIENTOS) {
        refrescarListado();
      }
    });

    refrescarListado();
  });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    STORAGE_KEY_MOVIMIENTOS,
    MOVIMIENTOS_INICIALES,
    obtenerMovimientos,
    guardarMovimientos,
    crearMovimiento,
    consultarMovimientos,
    obtenerMovimientoPorId,
    obtenerEtiquetaCategoria,
    formatearMoneda,
    formatearFechaVisual
  };
}

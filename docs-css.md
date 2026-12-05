# Hoja de estilos (estilos.css)

## Responsable
- **Nombre:** Carlos Grullón
- **Usuario de GitHub:** carlos grullon (colaborador en este repositorio)

## Tarea asignada
Crear la hoja de estilos externa `estilos.css` del sistema **FinControl**, definir
colores, tipografía y botones, y adaptar la visualización de `index.html` y
`registro.html` a computadoras y dispositivos móviles.

## Qué se hizo
- Se extrajeron los estilos que estaban en línea dentro de `index.html` hacia el
  archivo externo `estilos.css`, enlazado con `<link rel="stylesheet" href="estilos.css">`.
- Se completaron los estilos del formulario de `registro.html` (campos, leyenda,
  botones), que ya enlazaba a `estilos.css` pero aún no tenía reglas propias.
- Se agregó una sección de diseño adaptable (`@media (max-width: 640px)`) para que
  el encabezado, las tarjetas, la tabla de movimientos y el formulario se vean
  correctamente en pantallas pequeñas.

## Coherencia con el resto del sitio
- Se mantuvieron los mismos colores, tipografía y nombres de clases (`.btn`,
  `.card`, `.grid-3`, `.kpi-value`, etc.) ya usados por el equipo, para no romper
  el trabajo de las demás páginas.

## Estado
- [x] Terminado (Fase 1)

---

## Fase 2 — Estilos de elementos interactivos

### Tarea asignada
Mantener la línea gráfica de FinControl, diseñar los mensajes de error y
confirmación del formulario, dar estilo a la calculadora de balance y
comprobar que los nuevos componentes se adapten a celulares.

### Qué se hizo
- Estilos para `<small class="mensaje-error">` (ya agregados por Jefany en cada
  campo de `registro.html`): texto rojo, tamaño reducido y **oculto
  automáticamente mientras esté vacío** (`:empty { display: none }`), para que
  JavaScript solo tenga que escribir el texto del error sin tocar estilos.
- Clase `campo-invalido` para marcar un campo con error: si JavaScript agrega
  esta clase al `div.campo` correspondiente, el input/select se marca en rojo.
- Estilos para `#mensaje-confirmacion` (contenedor ya agregado en el formulario):
  se oculta si está vacío y muestra una caja verde (clase `exito`) o roja
  (clase `error`) según el resultado.
- Componente `.calculadora` agregado en `index.html` (sección "Calculadora de
  Balance"): tarjeta con `.calculadora-campos` (grid de inputs, reutiliza
  `.campo`), botón `.btn` y resultado `.calculadora-resultado` (variantes
  `.positivo` / `.negativo`). Por ahora muestra un balance de ejemplo ya
  calculado, igual que la sección de Resumen Financiero, mientras José conecta
  la función `calcularBalance(ingresos, gastos)` al botón `#btn-calcular`.
- Se agregaron reglas responsive para estos componentes nuevos dentro del mismo
  `@media (max-width: 640px)` ya existente.

### Pendiente (depende de otros integrantes)
- Conectar `#btn-calcular` a `calcularBalance(ingresos, gastos)` (José) para
  que el resultado deje de ser un valor de ejemplo.
- No se escribió JavaScript de validación: Loraine debe agregar/quitar la
  clase `campo-invalido`, escribir el texto de los `mensaje-error` y la clase
  `exito`/`error` en `#mensaje-confirmacion`.

### Estado
- [x] Mensajes de error y confirmación
- [x] Calculadora de balance (HTML + estilos)
- [x] Adaptación a móviles de lo anterior

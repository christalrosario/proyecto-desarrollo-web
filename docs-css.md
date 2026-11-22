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
- [x] Terminado

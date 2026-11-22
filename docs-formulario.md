# Formulario (registro.html)


## Tarea asignada
Creación de la página del formulario,¨registro.html¨. Tiene los campos para tipo
de movimiento, monto, descripción, categoría y fecha. 

## Campos del formulario
| Campo | Tipo de control HTML5 | Obligatorio |
|-------|-----------------------|-------------|
| Tipo de movimiento (Ingreso / Gasto) | `input type="radio"` | Sí |
| Monto | `input type="number"` | Sí |
| Descripción | `input type="text"` | Sí |
| Categoría | `select` | Sí |
| Fecha | `input type="date"` | Sí |

## Etiquetas HTML5 que se utilizarán
`header`, `nav`, `main`, `section`, `footer`, `form`, `fieldset`, `legend`,
`label`, `input`, `select`, `button`.

## Coherencia con el resto del sitio
- El `header`, `nav` y `footer` serán los mismos
- Las categorías del formulario coincidirán con las de la tabla de
  ejemplo de `index.html`: Salario, Alimentación, Servicios, Transporte.
- La hoja de estilos externa `estilos.css` se enlazará
  con `<link rel="stylesheet" href="estilos.css">`.

# Formulario (`registro.html`)

## Tarea asignada

Desarrollo de la página del formulario de registro de movimientos financieros (`registro.html`), permitiendo al usuario introducir los datos correspondientes a sus ingresos y gastos. También se implementa la validación de los campos mediante un archivo JavaScript externo llamado `validacion.js`.

## Campos del formulario

| Campo | Tipo de control HTML5 | Obligatorio |
|---|---|---|
| Tipo de movimiento (Ingreso / Gasto) | `input type="radio"` | Sí |
| Monto | `input type="number"` | Sí |
| Descripción | `input type="text"` | Sí |
| Correo electrónico | `input type="email"` | Sí |
| Categoría | `select` | Sí |
| Fecha | `input type="date"` | Sí |

## Etiquetas HTML5 utilizadas

`header`, `nav`, `main`, `section`, `footer`, `form`, `fieldset`, `legend`, `label`, `input`, `select`, `button` y `small`.

## Validaciones con JavaScript

Se utiliza el archivo externo `js/validacion.js` para comprobar que los datos introducidos sean correctos antes de aceptar el formulario.

Las validaciones incluyen:

- Comprobar que se seleccione el tipo de movimiento.
- Verificar que el monto sea válido y mayor que cero.
- Comprobar que la descripción no esté vacía.
- Validar que el correo electrónico tenga un formato correcto.
- Verificar que se seleccione una categoría.
- Comprobar que se introduzca una fecha.

Además, se muestran mensajes de error debajo de los campos correspondientes y un mensaje de confirmación cuando todos los datos son válidos.

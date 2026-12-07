# proyecto-desarrollo-web
Proyecto grupal de Desarrollo de Aplicaciones Web - UAPA
# Sistema de Control de Gastos Personales (FinControl)

## Descripción del proyecto
Aplicación web llamada FinControl con fines de proyecto académico desarrollado para la asignatura Desarrollo de Aplicaciones Web (ISW-306) de la Universidad Abierta para Adultos (UAPA).

Consiste en el desarrollo de una aplicación web orientada al registro, organización y consulta de ingresos y gastos personales. Su finalidad es facilitar el seguimiento de las finanzas y ayudar a los usuarios a conocer su balance disponible.

## Objetivo general
Desarrollar una aplicación web que permita gestionar ingresos y gastos personales mediante una interfaz sencilla, intuitiva y organizada.

## Objetivos específicos
- Diseñar una interfaz clara y fácil de utilizar.
- Permitir el registro de ingresos y gastos en futuras fases.
- Organizar los movimientos financieros por categorías.
- Visualizar el balance disponible.
- Facilitar el seguimiento de las finanzas personales.

## Tecnologías
### Primera fase
- HTML5: estructura y contenido de las páginas.
- CSS3: diseño y presentación visual.

### Tecnologías propuestas para fases posteriores
- JavaScript: interactividad y cálculos.
- LocalStorage: almacenamiento local inicial, sujeto a los requisitos de las próximas entregas.

## Producto Mínimo Viable (MVP)
Las funcionalidades previstas para la versión funcional inicial son:
1. Registrar ingresos.
2. Registrar gastos.
3. Consultar movimientos.
4. Visualizar el balance disponible.
5. Eliminar registros.

## Fase 1: Maquetación HTML y CSS
Esta fase contempla el desarrollo de dos páginas enlazadas:
- index.html: página principal y resumen financiero con datos de ejemplo.
- registro.html: formulario visual para registrar ingresos y gastos.
- css/estilos.css: hoja de estilos externa compartida.

  Durante esta fase no se implementará el almacenamiento de datos ni el funcionamiento del formulario.

  ## Equipo de trabajo
| Integrante | Nombre | Responsabilidad |
|---|---|---|
| 1 | Jefany | Estructura HTML y navegación |
| 2 | Destel | Página principal |
| 3 | Loraine | Formulario |
| 4 | Carlos | Diseño CSS |
| 5 | Christal | GitHub, README.md y documentación |
| 6 | Renardis | Pruebas, evidencias y validación |
| 7 | Yankaury | ClickUp, registro y seguimiento |

## Organización del proyecto
- GitHub: control de versiones y trabajo colaborativo.
- ClickUp: planificación, asignación y seguimiento de tareas.

## Estado del proyecto
Fase 1: Maquetación HTML5 y CSS3 en desarrollo.

Universidad Abierta para Adultos (UAPA)

Asignatura: Desarrollo de Aplicaciones Web (ISW-306)

## Fase 2 — Interactividad con JavaScript

En esta entrega de FinControl se incorporará interactividad del lado del cliente sobre la maquetación HTML5 y CSS3 de la primera fase.

### Requisitos

- Enlazar un archivo JavaScript externo a las páginas.
- Implementar al menos tres funciones propias con parámetros.
- Validar campos obligatorios y el formato del correo, mostrando mensajes en la página.
- Incorporar un componente dinámico funcional (el equipo propone una calculadora de balance).

### Tecnologías utilizadas en la segunda parte

- **HTML5:** Estructura de las páginas web e integración de los elementos interactivos.
- **CSS3:** Diseño visual de formularios, mensajes de error, botones y componentes dinámicos.
- **JavaScript:** Validación de campos, manejo de eventos y ejecución de funciones para realizar cálculos.

### Funcionalidades de la segunda parte

1. Validación de los campos obligatorios del formulario.
2. Verificación del formato del correo electrónico.
3. Visualización de mensajes de error directamente en la página.
4. Implementación de al menos tres funciones JavaScript que reciban parámetros.
5. Desarrollo de un componente dinámico para realizar cálculos financieros.
6. Integración de JavaScript mediante un archivo externo.

### Funciones JavaScript implementadas

Durante esta fase se desarrollaron funciones como:

- `calcularIngresos(listaIngresos)`: Calcula la suma de los ingresos.
- `calcularGastos(listaGastos)`: Calcula la suma de los gastos.
- `calcularBalance(ingresos, gastos)`: Obtiene el balance disponible restando los gastos de los ingresos.
- `obtenerResumenFinanciero(ingresos, gastos)`: Genera un resumen de los valores financieros.
- `validarFormulario(datos)`: Comprueba los datos introducidos en el formulario.
- `mostrarError(idCampo, mensaje)`: Muestra mensajes de error en los campos correspondientes.

### Equipo y tareas asignadas

| Integrante | Responsabilidad |
|---|---|
| Jefany Romero | Integración HTML/JavaScript |
| Destel Matos | Componente dinámico |
| Loraine Ureña | Validación de formulario |
| Carlos Grullón | Estilos de elementos interactivos |
| Christal Rosario | GitHub, README e informe |
| Renardis Méndez | Pruebas y correcciones |
| Yankaury Abreu | ClickUp y seguimiento |
| José Batista | Funciones JavaScript y cálculos |

### Estado

Se desarrollaron los componentes correspondientes a esta etapa, incorporando funciones JavaScript, validaciones de formulario y una calculadora financiera dinámica.




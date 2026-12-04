# Respuestas del Taller – TecnoFeria FET 2026

**Estudiante:** Santiago Rojas Solano
**Programa:** Ingeniería de Software – FET

### 1. HTML semántico y accesibilidad
Para el proyecto usé etiquetas como `<header>`, `<nav>`, `<main>`, `<section>`, `<article>` y `<footer>` en vez de llenar todo de `<div>`. Aprendí que así el navegador y los lectores de pantalla entienden mejor qué es cada parte de la página.

Sobre accesibilidad, lo que hice fue:
- Ponerle `alt` al logo y a las imágenes de las charlas.
- Conectar cada `<label for="...">` con su `<input>` o `<select>`.
- Usar ARIA en el menú hamburguesa (`aria-label`, `aria-expanded`, `aria-controls`) y `aria-live="polite"` en los mensajes del formulario, para que los lectores de pantalla avisen cuando algo cambia.

### 2. Mobile-First, Flexbox y Grid
Mobile-first es empezar a diseñar la página para el celular, con una sola columna y el menú desplegable, y después adaptarla a pantallas más grandes con `@media (min-width: 768px)`. Me pareció más ordenado porque no toca estar reescribiendo estilos.

- **Flexbox** lo usé en la barra de navegación (`.nav-contenedor`), dentro de las tarjetas de las charlas (`.tarjeta-charla`) y en las casillas de verificación.
- **Grid** lo usé en la agenda (`.agenda-grid`) y en las columnas del footer (`.footer-contenido`) cuando se ve en computador, con `grid-template-columns: repeat(2, 1fr)`.

### 3. Validación del formulario y Fetch API
Validé el formulario con JavaScript antes de enviarlo para no hacer peticiones al servidor por gusto y para avisarle al usuario de una vez si algo está mal (correo con formato incorrecto, nombre muy corto o si no aceptó el tratamiento de datos).

Con `fetch()` y `async/await` la página se comunica con el servidor sin recargarse:
- **GET `/charlas`:** trae la programación para armar las tarjetas y las opciones del selector.
- **POST `/inscripciones`:** manda los datos del participante en JSON y, si todo sale bien, muestra un mensaje de confirmación.

### 4. Python (Flask) y JSON
Hice un servidor pequeño con Flask (`app.py`) que corre en el puerto 5000 y guarda y lee la información en el archivo `data/db.json`. Así separé la parte visual (HTML, CSS y JS) de la parte donde se guardan los datos, y cada inscripción queda con un id único.

### 5. Git y despliegue
Fui haciendo commits por etapas: primero la estructura y los mockups, luego el HTML/CSS con las imágenes, después el JavaScript con el servidor en Python y al final la documentación. Con eso se puede ver el avance y devolverse si algo se daña. La parte estática la publiqué en GitHub Pages desde la rama `main`.
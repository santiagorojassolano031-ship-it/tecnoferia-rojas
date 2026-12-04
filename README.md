# TecnoFeria FET 2026

Sitio web informativo y de registro para la feria de tecnología de la **Fundación Escuela Tecnológica de Neiva (FET)**. Incluye agenda dinámica de ponencias, diseño responsivo *mobile-first*, validaciones en JavaScript y almacenamiento de inscripciones en JSON mediante un servidor en Python (Flask).

## Enlaces del proyecto
- **Diseño en Figma:** https://www.figma.com/design/FFfQjS5s5mavBRIC9cXQtq/TecnoFeria-FET?node-id=0-1&t=JlngII0VP3qEWdBv-1
- **Sitio desplegado (GitHub Pages):** https://santiagorojassolano031-ship-it.github.io/tecnoferia-rojas/

## Estructura del proyecto
```text
tecnoferia-rojas/
├── app.py              # Servidor backend en Python (Flask) para leer y guardar en db.json
├── index.html          # Estructura HTML5 semántica de la página
├── css/
│   └── styles.css      # Estilos responsive (Mobile-First, Flexbox y Grid)
├── js/
│   └── app.js          # Lógica del menú móvil, validaciones y peticiones Fetch API
├── data/
│   └── db.json         # Base de datos local con charlas e inscripciones registradas
├── img/                # Logo institucional FET e ilustraciones de las charlas
├── docs/               # Mockups exportados desde Figma (móvil y escritorio)
├── README.md           # Documentación general del proyecto
└── RESPUESTAS.md       # Respuestas teóricas del taller
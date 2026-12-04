# Respuestas del Taller - Interfaces I

## Parte 1: Git y GitHub

### 1. ¿Qué diferencia hay entre Git y GitHub?
Git es el programa de control de versiones que se instala en el computador para guardar el historial de cambios del código de forma local. GitHub es la plataforma en la nube donde subimos esos repositorios para respaldarlos, compartirlos y publicarlos en internet (como con GitHub Pages).

### 2. Explique con sus palabras qué hacen git add, git commit, git push, git pull y git status.
- **git status:** Muestra el estado actual del proyecto (qué archivos se modificaron, cuáles están listos para guardarse y en qué rama estoy).
- **git add:** Prepara los archivos modificados en el área de espera (staging) para incluirlos en la siguiente versión.
- **git commit:** Guarda de forma permanente una captura o versión de esos cambios en el historial local con un mensaje descriptivo.
- **git push:** Sube los commits locales hacia el repositorio remoto en GitHub.
- **git pull:** Descarga y actualiza en mi computador los cambios más recientes que estén en GitHub.

### 3. ¿Qué es una rama y para qué sirve trabajar con ramas?
Una rama es una línea de trabajo independiente dentro del mismo proyecto. Sirve para desarrollar partes nuevas (como el HTML, el CSS o el JavaScript) sin afectar el código que ya funciona bien en la rama principal (`main`), permitiendo probar todo antes de unirlo.

### 4. ¿Qué es un conflicto de fusión (merge conflict) y cómo se resuelve?
Ocurre cuando dos ramas modifican las mismas líneas de un mismo archivo y Git no sabe cuál cambio dejar al intentar unirlas. Se resuelve abriendo el archivo, revisando las marcas de conflicto (`<<<<<<<`, `=======`, `>>>>>>>`), dejando el código correcto, borrando esas marcas y haciendo un nuevo `git add` y `git commit`.

### 5. ¿Para qué sirve el archivo .gitignore?
Sirve para indicarle a Git qué carpetas o archivos debe ignorar para no rastrearlos ni subirlos a GitHub, como la carpeta pesada `node_modules/` o archivos privados.
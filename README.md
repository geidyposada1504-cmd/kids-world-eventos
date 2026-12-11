# Kids World Eventos – Landing Page de eventos infantiles con Bootstrap 5

Proyecto académico ADSO – Ficha 3606083 – Hecho por Geidy en la rama geidy
Aprendiz: Geidy Johana Rodríguez Posada
Proyecto asignado: **Eventos**

## Descripción
Sitio web responsivo de una empresa organizadora de fiestas y eventos para niños (cumpleaños, fiestas temáticas, recreación, shows, inflables y pintucaritas), hecho con el framework **Bootstrap 5**.

## Componentes de Bootstrap usados
Navbar, Dropdown, Modal, Cards, Carousel, Forms (con validación), Tables, Grid System, Accordion, Progress bar e íconos de Bootstrap Icons.

## Estructura
```
ProyectoWeb/
├── index.html        → Inicio (carrusel, presentación, servicios destacados)
├── nosotros.html     → Historia, misión, visión y objetivos
├── productos.html    → Servicios (cards, filtros, carrusel de paquetes, galería)
├── contacto.html     → Formulario: nombre, correo, teléfono y mensaje
├── registro.html     → Registro: nombre, documento, correo, usuario, contraseña y confirmación
├── css/estilos.css   → Estilos propios (colores, tipografías, animaciones)
├── js/funciones.js   → Login, validaciones, tabla, filtros y efectos
└── img/              → Imágenes del sitio
```

## Inicio de sesión
- Usuario de prueba: `admin` · Contraseña: `1234`
- También funcionan los usuarios creados en registro.html.
- Al ingresar se muestra la tabla con el listado de aprendices y un botón hacia el registro.

## Instalación
1. Descargar o clonar el repositorio.
2. Abrir la carpeta en Visual Studio Code.
3. Abrir `index.html` con la extensión **Live Server** (o doble clic en el archivo).
4. Se necesita internet porque Bootstrap se carga por CDN.

---

## Guía de Git y GitHub (repositorio 1: por consola)

| Paso | Comando | Para qué sirve |
|---|---|---|
| 1 | `git --version` | Verifica que Git esté instalado |
| 2 | `git config --global user.name "Geidy Rodriguez"` | Configura tu nombre |
| 3 | `git config --global user.email "tucorreo@ejemplo.com"` | Configura tu correo (el mismo de GitHub) |
| 4 | `git init` | Crea el repositorio local en la carpeta |
| 5 | `git status` | Muestra qué archivos cambiaron |
| 6 | `git add .` | Prepara todos los archivos para el commit |
| 7 | `git commit -m "Estructura inicial del sitio Fiesta Mágica"` | Guarda los cambios con un mensaje descriptivo |
| 8 | `git branch` | Verifica que la rama principal se llama main |
| 9 | `git remote add origin https://github.com/USUARIO/fiesta-magica.git` | Conecta con el repositorio de GitHub |
| 10 | `git push -u origin main` | Sube los cambios a GitHub |
| 11 | `git branch develop` y `git branch geidy` | Crea las ramas develop y la tuya |
| 12 | `git branch` | Lista las ramas |
| 13 | `git checkout geidy` (o `git switch geidy`) | Cambia a tu rama |
| 14 | *(haces cambios)* `git add .` + `git commit -m "Agrega formulario de contacto"` | Commit en tu rama |
| 15 | `git push -u origin geidy` | Sube tu rama a GitHub |
| 16 | `git checkout develop` + `git merge geidy` | Fusiona tu rama en develop |
| 17 | `git push origin develop` | Sube develop |
| 18 | `git checkout main` + `git merge develop` + `git push origin main` | Publica los cambios en la rama principal |
| 19 | `git pull origin main` | Descarga cambios de GitHub a tu equipo |
| 20 | `git clone https://github.com/USUARIO/fiesta-magica.git` | Clona el repositorio en otra carpeta |
| 21 | `git log --oneline` | Muestra el historial de commits |
| 22 | `git revert <id-del-commit>` | Revierte un commit creando uno nuevo |
| 23 | `git restore archivo.html` | Descarta cambios no guardados de un archivo |
| 24 | `git diff` | Muestra las diferencias de los cambios |

### Cómo provocar y resolver un conflicto (para la evidencia)
1. En la rama `geidy`, cambia el título de `index.html` y haz commit.
2. En la rama `develop`, cambia **la misma línea** con otro texto y haz commit.
3. Ejecuta `git merge geidy` estando en `develop` → aparece el conflicto.
4. Abre el archivo: verás `<<<<<<<`, `=======` y `>>>>>>>`. Deja el texto correcto y borra esas marcas
   (en VS Code puedes usar "Accept Current / Incoming / Both").
5. `git add index.html` y `git commit -m "Resuelve conflicto en el título"`.

## Repositorio 2: con VS Code (Control de código fuente)
1. Abre la carpeta del proyecto en VS Code.
2. Ícono **Control de código fuente** (Ctrl+Shift+G) → **Inicializar repositorio**.
3. Escribe el mensaje del commit y presiona **Confirmar (Commit)**; si pregunta, acepta preparar todos los cambios.
4. **Publicar rama** → elige repositorio público o privado en GitHub (inicia sesión si lo pide).
5. Para ramas: clic en el nombre de la rama (abajo a la izquierda) → **Crear nueva rama** (`develop`, `geidy`).
6. Para merge: menú `...` → **Rama** → **Fusionar rama**.
7. Para pull/push: menú `...` → **Extraer (Pull)** / **Insertar (Push)**, o el botón **Sincronizar cambios**.

Toma pantallazos de cada paso para el documento Word.

## Enlaces de los repositorios
- Repositorio por consola: https://github.com/geidyposada1504-cmd/kids-world-eventos
- Repositorio con VS Code: _(pegar enlace)_

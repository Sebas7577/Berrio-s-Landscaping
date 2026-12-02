# Berrio's Outdoor Services — Sitio web

Sitio web estático para **Berrio's Outdoor Services**, un negocio de Naguabo, Puerto Rico, que ofrece servicios de landscaping, lavado de techos, lavado a presión y car detailing.

## Propósito del sitio

El objetivo del sitio es presentar el negocio y facilitar que nuevos clientes lo contacten. Permite al visitante:

- Conocer los servicios que se ofrecen.
- Ver precios iniciales de cada servicio.
- Ver una galería de trabajos realizados.
- Conocer al negocio y su misión.
- Preparar una solicitud de cotización y compartirla por WhatsApp, correo u otra aplicación, o comunicarse directamente por teléfono o correo.

## Páginas

| Archivo | Contenido |
|---|---|
| `index.html` | Página de inicio: presentación, resumen de servicios, galería y llamado a la acción |
| `servicios.html` | Descripción detallada de cada servicio |
| `precios.html` | Tarifas iniciales por servicio |
| `about.html` | Quiénes somos y misión |
| `contact.html` | Datos de contacto y formulario para preparar la solicitud de cotización |

## Tecnologías utilizadas

- **HTML5** — estructura semántica de las páginas.
- **CSS3** (`style.css`) — diseño responsivo con variables CSS, Flexbox/Grid y media queries (puntos de quiebre en 850 px y 600 px). Respeta la preferencia `prefers-reduced-motion`.
- **JavaScript vanilla** (`script.js`), sin librerías ni frameworks. Se usa para:
  - Menú de navegación móvil (accesible: `aria-expanded`, cierre con `Esc` o clic fuera).
  - Galería con visor ampliado (*lightbox*) usando el elemento `<dialog>`.
  - Año actual automático en el pie de página.
  - Formulario de cotización: valida los campos, arma el mensaje y lo comparte con la Web Share API (con respaldo para copiar el texto).
  - Preselección del servicio mediante el parámetro `?servicio=` en la URL de `contact.html`.

No requiere dependencias, Node.js, gestor de paquetes ni proceso de compilación.

## Cómo instalar y ejecutar el sitio

### Opción 1: abrir directamente

1. Clona o descarga el repositorio:
   ```bash
   git clone https://github.com/<tu-usuario>/<nombre-del-repositorio>.git
   cd <nombre-del-repositorio>
   ```
2. Abre `index.html` en tu navegador (doble clic o arrastrándolo a una ventana del navegador).

### Opción 2: servidor local (recomendado)

Con un servidor local el sitio se comporta igual que en producción. Desde la carpeta del proyecto, ejecuta una de estas opciones:

```bash
# Python 3
python3 -m http.server 8000

# Node.js
npx serve .
```

Luego visita `http://localhost:8000`. También sirve la extensión **Live Server** de Visual Studio Code.

### Publicación (opcional)

Al ser un sitio estático, se puede publicar gratis en **GitHub Pages**, Netlify o Vercel. En GitHub Pages: *Settings → Pages → Deploy from a branch → `main` / `(root)`*.

## Estructura del proyecto

```
.
├── index.html
├── servicios.html
├── precios.html
├── about.html
├── contact.html
├── style.css
├── script.js
└── Img/            # Logo y fotografías de los trabajos
```

## Información adicional

- **Idioma:** español (`lang="es"`).
- **Accesibilidad:** navegación por teclado, atributos ARIA en menú y galería, indicadores de foco visibles y textos alternativos en las imágenes.
- **SEO:** etiquetas `<title>` y `meta description` por página.
- **Formulario de cotización:** no envía datos a ningún servidor. Genera un mensaje listo para compartir desde el dispositivo del usuario, por lo que no requiere backend.
- **Imágenes:** algunas fotos de la galería están en formato `.HEIC`, que no es compatible con todos los navegadores (por ejemplo, Chrome y Firefox no lo muestran). Se recomienda convertirlas a `.jpg` o `.webp` antes de publicar.

## Contacto del negocio

- **Ubicación:** Naguabo, Puerto Rico
- **Teléfono:** 787-981-2903
- **Correo:** berriossebastiane@gmail.com

## Autor

Proyecto desarrollado por Sebastian Berrios Martinez.

---

© Berrio's Outdoor Services. Todos los derechos reservados.

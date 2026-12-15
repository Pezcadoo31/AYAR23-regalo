# 🦇 Mi Draculaura — a birthday diary website

**Español** · [English](#english)

Una página web tipo diario, pensada para verse en el celular, que se revela capítulo por capítulo. Es un detalle de cumpleaños hecho con HTML, CSS y JavaScript puro: sin frameworks, sin instalar nada y gratis en GitHub Pages.

![Vista previa](docs/preview.png)

## Qué incluye

- Portada con candado y 9 capítulos que se abren con el botón "Siguiente página".
- Texto que aparece línea por línea, con pausas y auto-avance.
- Botones con forma de labios con colmillos (SVG propio).
- Fotos tipo polaroid con cinta; una de ellas aparece borrosa hasta que se toca.
- Cartas dentro de sobres que se voltean al tocarlas.
- Lista de recuerdos que se tacha, y tres murciélagos escondidos que se pueden encontrar.
- Vela que se sopla, con destellos, y un corazón final que regresa al inicio.
- Música de fondo en bucle con botón para silenciar siempre visible.

## Cómo usarlo para tu propia página

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | Textos y estructura. Cada capítulo es una `<section class="chapter">`. |
| `style.css` | Colores (variables al inicio), tipografías y diseño. |
| `app.js` | Interacciones y música. La configuración está al inicio, en `CONFIG`. |
| `assets/fotos/` | Las fotos de la página. |
| `assets/audio/` | Aquí va tu canción si usas un archivo propio. |

1. Descarga o haz un fork de este repositorio.
2. Cambia los textos en `index.html`: busca los nombres, fechas y recuerdos y reemplázalos por los tuyos.
3. Sustituye las imágenes de `assets/fotos/` conservando los nombres, o cambia las rutas en `index.html`. Si una foto no existe, su polaroid se oculta sola.
4. Ajusta la música en `CONFIG` (ver abajo).
5. Abre `index.html` en tu navegador para revisar. Con `?edit` al final del link se ven marcadores donde falte alguna foto, y `?edit&c=3&all` salta al capítulo 3.

### Música

```js
const CONFIG = {
  youtubeId: "",                           // ID del video de YouTube (lo que va después de v= o youtu.be/)
  musicFile: "assets/audio/cancion.mp3",   // alternativa: un archivo propio
  volume: 0.6
};
```

- Si pones `youtubeId`, se usa YouTube. Solo se puede probar con la página ya publicada, y en iPhone puede bloquearse o mostrar anuncios.
- La opción más segura es guardar tu canción en `assets/audio/cancion.mp3` y dejar `youtubeId: ""`.
- Si no pones ninguna, la página funciona igual, sin música y sin botón de sonido.
- La música empieza cuando se toca el candado, porque los navegadores no permiten audio sin un toque de la persona.

## Publicarla gratis con GitHub Pages

1. Crea un repositorio público y sube estos archivos a la raíz.
2. Ve a **Settings → Pages**, elige **Deploy from a branch**, rama `main`, carpeta `/ (root)` y guarda.
3. En uno o dos minutos tu página estará en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

La página lleva `noindex`, así que no aparece en buscadores, pero cualquiera con el link puede abrirla. Si el regalo es privado, usa un nombre de repositorio difícil de adivinar.

## Cómo se ve

| Portada | Botones | Sobres |
| --- | --- | --- |
| ![Portada](docs/portada.png) | ![Botones](docs/botones.png) | ![Sobres](docs/sobres.png) |

## Notas

- Las tipografías vienen de Google Fonts (Caveat, Lora y Special Elite); sin internet se usan tipografías del sistema.
- Los textos, fotos y recuerdos de este repositorio son personales. Reemplázalos por los tuyos antes de compartir tu versión.

---

## English

A mobile-first, diary-style website that unfolds chapter by chapter. It is a birthday gift built with plain HTML, CSS and JavaScript: no frameworks, nothing to install, and free to host on GitHub Pages.

![Preview](docs/preview.png)

### Features

- Cover with a lock and 9 chapters opened with a "next page" button.
- Text that appears line by line, with pauses and auto-advance.
- Fang-lips buttons (custom SVG).
- Polaroid photos with tape; one is blurred until you tap it.
- Letters inside envelopes that flip when tapped.
- A checklist of memories that can be crossed out, and three hidden bats to find.
- A candle to blow out, with sparkles, and a final heart that goes back to the start.
- Looping background music with an always-visible mute button.

### Make your own

| File | Purpose |
| --- | --- |
| `index.html` | Text and structure. Each chapter is a `<section class="chapter">`. |
| `style.css` | Colors (variables at the top), fonts and layout. |
| `app.js` | Interactions and music. Settings are at the top, in `CONFIG`. |
| `assets/fotos/` | The page photos. |
| `assets/audio/` | Put your song here if you use your own file. |

1. Download or fork this repository.
2. Edit the text in `index.html`: replace the names, dates and memories with yours.
3. Replace the images in `assets/fotos/` keeping the file names, or change the paths in `index.html`. If a photo is missing, its polaroid hides itself.
4. Set the music in `CONFIG` (see below).
5. Open `index.html` in your browser. Add `?edit` to the link to see markers where a photo is missing, and `?edit&c=3&all` to jump to chapter 3.

#### Music

- `youtubeId`: the YouTube video ID. It can only be tested once the page is online, and on iPhone it may be blocked or show ads.
- `musicFile`: your own file, for example `assets/audio/cancion.mp3`. This is the safest option; leave `youtubeId: ""`.
- With neither, the page works without music and without the sound button.
- Music starts when the lock is tapped, because browsers do not allow audio without a user tap.

### Publish for free with GitHub Pages

1. Create a public repository and upload these files to its root.
2. Go to **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
3. In a minute or two your page will be at `https://YOUR-USERNAME.github.io/REPO-NAME/`.

The page has `noindex`, so search engines skip it, but anyone with the link can open it. For a private gift, use a hard-to-guess repository name.

### Notes

- Fonts come from Google Fonts (Caveat, Lora and Special Elite); offline, system fonts are used.
- The texts, photos and memories in this repository are personal. Replace them with your own before sharing your version.

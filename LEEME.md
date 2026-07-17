# 🐝 Invitación Baby Shower · Bebé Gómez Castro

Invitación web de una sola página, elegante y responsive, lista para enviar por WhatsApp
con un enlace personalizado para cada invitado.

## 📁 Archivos

```
index.html      → estructura de la invitación
styles.css      → todo el diseño
script.js       → funcionamiento + ⭐ TODA LA INFORMACIÓN EDITABLE (arriba, en CONFIG)
datos.json      → lista de invitados (cada uno con su código)
imagenes/       → fotos del lugar (reemplázalas por las reales)
assets/         → ilustraciones (abeja, flores, panal)
```

## ✏️ ¿Qué edito y dónde?

**Casi todo se cambia en un solo lugar:** abre `script.js` y edita el bloque `CONFIG`
que está al inicio. Ahí cambias, en un momento:

- nombre del bebé y de los papás
- fecha, hora, lugar y dirección
- enlace de Waze (botón "Cómo llegar")
- montos de la cuota (adultos / niños)
- teléfono de contacto
- fecha límite de confirmación
- enlaces de las listas de regalos (Bebé Mundo y Amazon)
- lista de fotos de la galería

**Los invitados** se manejan en `datos.json` (ver más abajo).

> 💡 El botón de **Bebé Mundo** aparece desactivado hasta que pegues su enlace
> en `CONFIG.listas.bebeMundo.url`.

## 👤 Enlaces personalizados por invitado

Tienes dos formas (puedes usar la que prefieras):

**Opción A — por código (recomendada).**
Agrega a cada invitado en `datos.json`:

```json
"invitados": {
  "ABC123": { "nombre": "María Rodríguez", "adultos": 2, "ninos": 1 }
}
```

y comparte el enlace:

```
https://TU-SITIO.com/index.html?codigo=ABC123
```

**Opción B — por nombre directo en el enlace** (sin tocar `datos.json`):

```
https://TU-SITIO.com/index.html?nombre=María%20Rodríguez&adultos=2&ninos=1
```

Si el enlace no trae ningún dato, se muestra un saludo genérico ("Invitado especial").

## 📱 Publicarla (gratis)

Cualquiera de estas opciones funciona. **GitHub Pages** es la más común:

1. Crea una cuenta en github.com y un repositorio nuevo.
2. Sube todos estos archivos (arrastrándolos).
3. En **Settings ▸ Pages**, elige la rama `main` y guarda.
4. En unos minutos tendrás una dirección tipo `https://tuusuario.github.io/tu-repo/`.

También sirven **Netlify** o **Vercel**: solo arrastra la carpeta y te dan el enlace.

> ⚠️ Para probar en tu computadora, **no** abras `index.html` con doble clic
> (el navegador bloquea la lectura de `datos.json`). Publícala primero, o usa la
> extensión "Live Server" de VS Code. La personalización por `?nombre=` sí funciona
> aunque abras el archivo directamente.

## 🖼️ Cambiar las fotos del lugar

1. Guarda tus fotos dentro de `imagenes/` (por ejemplo `foto1.jpg`, `foto2.jpg`…).
2. En `script.js`, dentro de `CONFIG.galeria`, cambia la lista:

```js
galeria: [
  { src: "imagenes/foto1.jpg", alt: "El Kiosko" },
  { src: "imagenes/foto2.jpg", alt: "Jardín" }
]
```

Puedes agregar o quitar las que quieras.

## 📊 (Opcional) Guardar confirmaciones en Google Sheets

En `script.js` busca la sección **"GUARDAR EN GOOGLE SHEETS"**: ahí están los pasos
y el código listo. Solo tienes que crear la hoja, pegar el script de Apps Script y
poner la URL en `CONFIG.googleSheetsURL`. Mientras esté vacío, las confirmaciones
llegan solo por WhatsApp (que ya funciona).

---

Hecho con mucho cariño 🐝

# 🎄☁️ Calendario de Adviento Navideño · Estilo Cinnamoroll

Una página web personalizada con **24 regalos (del 1 al 24 de diciembre)** diseñada con una estética de villa invernal kawaii inspirada en Cinnamoroll y la Navidad.

---

## ✨ Qué incluye

- **Desbloqueo diario automático** del 1 al 24 de diciembre a las 00:00 (hora local) + cuenta regresiva en tiempo real.
- **6 tipos de sorpresas variadas**:
  1. 💌 **Cartas románticas** en papel crema con firma manuscrita (y un **Gran Final** especial para el 24 de diciembre con ilustración de trineo de nubes y cupón dorado).
  2. 🎟️ **Cupones canjeables** con sello interactivo `¡CANJEADO! ♥` y fecha/hora guardada.
  3. 📸 **Recuerdos Polaroid** con cinta navideña donde puedes poner sus fotos.
  4. 🎵 **Dedicatorias musicales** estilo vinilo con botón directo a Spotify o YouTube.
  5. ✨ **Sorpresas interactivas**: tarjetas *rasca y gana* reales, frasquito de razones por las que la amas, rol de canela de la fortuna y mini quiz de pareja.
  6. 🔎 **Pistas secretas** hacia regalos físicos reales (con pista extra desplegable).
- **Pantalla secreta de pareja** con pregunta/contraseña personalizada y botón de pistita.
- **Cajita de música navideña** integrada (botón para activar/silenciar) + soporte opcional para tu propio `.mp3`.
- **Mi Cuponera y Recuerdos** para revisar cupones disponibles/canjeados y volver a abrir cualquier regalo.
- **Modo Vista Previa secreto** solo para ti.

---

## 🛠️ Cómo personalizar todo en 5 minutos

Abre el único archivo de configuración:

`src/config/calendario.js`

Ahí puedes editar:
1. `nombreNovia` y `nombreTuyo`.
2. `pantallaSecreta`: la pregunta de pareja, respuestas válidas y pistita (o cambiar `activa: false` si prefieres entrada libre).
3. `REGALOS_24_DIAS`: los 24 regalos ya vienen redactados con ideas románticas y variadas para que solo ajustes textos, enlaces de Spotify/YouTube, pistas físicas o fotos.

### 📸 Cómo añadir sus fotos reales
1. Copia sus fotos a la carpeta `public/fotos/` (por ejemplo `public/fotos/nosotros-1.jpg`).
2. En `src/config/calendario.js`, cambia `imagen: './images/...'` por `imagen: './fotos/nosotros-1.jpg'`.

### 🎵 Cómo poner una canción MP3 propia (opcional)
1. Copia tu archivo a `public/audio/cancion.mp3`.
2. En `src/config/calendario.js`, cambia `archivoPersonalizado: './audio/cancion.mp3'`.

---

## 👀 Cómo usar TU Modo Vista Previa secreto

Para probar los 24 días antes del 24 de diciembre sin esperar a que pase cada fecha, tienes **3 formas secretas**:

1. **Por URL**: añade `?preview=cinnamoroll` al final del enlace (ej. `https://tu-sitio.vercel.app/?preview=cinnamoroll`).
2. **Atajo de teclado**: presiona `Ctrl + Shift + P` e ingresa `cinnamoroll`.
3. **Toque secreto**: haz **5 clics seguidos** en el botón de la estrellita `Navidad 2026` al final de la página.

Desde esa barra inferior podrás desbloquear los 24 días, simular fechas (`1 dic`, `12 dic`, `24 dic`), volver a probar la pantalla de contraseña o reiniciar el progreso.

---

## 🚀 Cómo ejecutarlo en tu PC y publicarlo gratis

### En tu computadora (PowerShell en Windows):
```powershell
npm.cmd install
npm.cmd run dev
```

### Publicar gratis en internet (en 2 minutos):
- **Vercel** o **Netlify**: sube esta carpeta a GitHub e impórtala en Vercel/Netlify (detectan Vite automáticamente; comando de build: `npm run build`, carpeta de salida: `dist`).
- **Netlify Drop (sin Git)**: ejecuta `npm.cmd run build` y arrastra la carpeta `dist/` directamente a [app.netlify.com/drop](https://app.netlify.com/drop).

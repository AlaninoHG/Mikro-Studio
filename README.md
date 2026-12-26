# Mikro Studio — Portafolio de Alan Castillo

Sitio estático (HTML + CSS + JavaScript, sin frameworks ni build) de **Mikro Studio**, el estudio independiente fundado por Alan Castillo. Claim: «Lo pequeño, bien hecho.» / «Small things, done right.» Incluye:

- Marca propia: logotipo SVG transparente (una M afilada con una chispa) reutilizado en favicon, cabecera, portada, placa «Sobre mí» y pie.
- Portada con nombre de la marca, propuesta («Soluciones grandes a pequeños problemas»), roles con máquina de escribir y el logotipo como pieza central, rodeado por tres pestañas que orbitan a su alrededor («Vanni Check», «3 proyectos» y «RD → Mundo»). Al pulsar una pestaña se pausa la órbita y se abre una ficha con información y un botón para ir al caso, a los proyectos o al contacto.
- Fondo dinámico: columnas de fragmentos de código en movimiento sobre una aurora lenta, con paleta propia para el tema claro y el oscuro.
- Tres proyectos: **Vanni Check** (app móvil, con descarga del APK), **Pulso** (control de gastos) y **Ritmo** (temporizador de enfoque). Pulso y Ritmo son demos funcionales con una etapa de prueba de 5 minutos.
- Sobre mí con placa de marca (fundador), habilidades, contacto (correo, WhatsApp y formulario que abre la app con el mensaje listo).
- Sección **Opiniones**: muro de reseñas publicadas y formulario para que cualquier visitante deje la suya (estrellas + texto) y la envíe por WhatsApp o correo.
- Modo oscuro por defecto con cambio a claro (se recuerda la elección) e idioma ES / EN (también se recuerda).

## Estructura

```
index.html                  Página principal (portada, proyectos, sobre mí, opiniones, contacto)
proyectos/
  vanni-check.html          Caso de estudio de Vanni Check
  demo-trial.js             Etapa de prueba de las demos (5 min de uso + 24 h de descanso)
  pulso/index.html          Demo «Pulso» (control de gastos) + pulso.css + pulso.js
  ritmo/index.html          Demo «Ritmo» (enfoque 25/5) + ritmo.css + ritmo.js
css/styles.css              Estilos del sitio (cristal ligero, luz ambiental, órbita de pestañas y panel del hero)
js/main.js                  Tema, idioma, animaciones, fondo de código, pestañas orbitantes, menú móvil, copiar correo, formulario, opiniones
js/i18n.js                  Todos los textos en español e inglés (objeto AC_I18N)
js/opinions.js              Lista de opiniones publicadas que se muestra en el muro
assets/
  downloads/Vanni-Check-v1.0.1.apk   APK descargable (61.8 MB)
  fonts/                    Fuentes locales (Space Grotesk, Inter, JetBrains Mono, Fraunces)
  img/                      Vistas previas de proyectos y og-cover.jpg (1200×630 para redes)
favicon.svg                 Logotipo de Mikro Studio (SVG sin fondo)
```

## Ver en local

- Abre `index.html` directamente en el navegador; todo funciona sin servidor.
- Si prefieres servirlo: `npx serve .` o `python -m http.server` dentro de esta carpeta.
- En `file://` el botón «Copiar» del correo usa el método alternativo; todo lo demás (demos, prueba de 5 minutos, idioma, tema) funciona igual que con servidor.

## Publicar

Sube la carpeta completa a cualquier hosting estático: GitHub Pages, Netlify, Vercel, Cloudflare Pages. No hay configuración especial; las rutas son relativas.

## Qué puedes añadir o editar

### 1. Etapa de prueba y descanso de las demos
Pulso y Ritmo cargan `proyectos/demo-trial.js`, que da a cada visitante **5 minutos de uso en total** (el tiempo corre solo con la pestaña visible y se comparte entre ambas demos). Mientras queda tiempo se ve una píldora abajo a la izquierda con la cuenta atrás. Al agotarse, la demo se bloquea y solo queda un botón para volver a la portada de Mikro Studio; el bloqueo dura **24 horas** y muestra cuánto falta. Pasado ese tiempo la prueba se reinicia sola.

- Constantes en `proyectos/demo-trial.js`: `TRIAL_MS` (5 min) y `COOLDOWN_MS` (24 h).
- Estado en `localStorage`, clave `ac-demo-trial` (`{used, last, until}`).
- Los textos del aviso y del bloqueo (ES / EN) están en `TXT`, dentro del mismo archivo.
- Si prefieres un cupo independiente por demo, cambia la clave por una basada en `location.pathname`.
- Al ser un sitio estático, borrar los datos del navegador reinicia la prueba.

### 2. Redes (LinkedIn, GitHub, Behance)
Aún no están enlazadas. En `index.html`, dentro de `.contact-cards` (sección `#contacto`), duplica una `.contact-card` y cambia el icono, el texto y el `href`. Para añadirlas al pie, agrega un `<li><a href="…" target="_blank" rel="noopener">LinkedIn</a></li>` en la columna «Contacto» del footer (`.footer-col`).

### 3. Textos e idioma
Todo el texto visible está en `js/i18n.js` bajo `es` y `en`. Si cambias una clave en un idioma, cámbiala también en el otro. Los títulos y descripciones de pestaña salen de `meta.home.*`, `meta.vanni.*`, etc., según `data-page` en `<body>`. Las opiniones usan las claves `op.*`.

### 4. Datos de contacto
- Correo: `astronom.ycasd@gmail.com` (en `index.html`, `js/main.js` y `js/i18n.js`).
- WhatsApp: `https://wa.me/18498768714` (en `index.html`, `js/main.js` y `proyectos/vanni-check.html`).

### 5. Opiniones
El sitio es estático, sin base de datos ni servidor propio, así que las opiniones funcionan así:

1. El visitante elige estrellas (1–5), escribe su nombre, relación (opcional) y opinión, y pulsa «Enviar por WhatsApp» o «Enviar por correo». Se abre la app con el mensaje ya redactado.
2. En su propio dispositivo la opinión queda como «Pendiente de publicar» (se guarda en `localStorage`, clave `ac-opinions`, máximo 30) y puede borrarla. Los demás visitantes no la ven.
3. Tú recibes la opinión por WhatsApp o correo. Si la apruebas, la añades a `js/opinions.js`:

```js
window.AC_OPINIONS = {
  published: [
    { name: 'María P.', role: 'Cliente · Tienda online', rating: 5, date: '2026-12-20', text: 'Opinión…' },
  ]
};
```

`rating` es un entero de 1 a 5, `date` va en formato `AAAA-MM-DD` y `role` es opcional. El muro se ordena por fecha (más reciente primero) y el contador se actualiza solo. Si un visitante pendiente coincide con una publicada (mismo nombre y texto), no se muestra duplicado.

### 6. Capturas reales de Vanni Check
Las tarjetas de proyecto usan `assets/img/pulso-preview.jpg` y `assets/img/ritmo-preview.jpg`. Para Vanni Check se puede añadir una captura real en `assets/img/` y una galería en `proyectos/vanni-check.html`.

### 7. Estadísticas
Las cifras de cada proyecto (peso del APK, tamaño de las demos, número de proyectos, etc.) están escritas directamente en el HTML. Si cambias una, actualízala también en `js/i18n.js` si aparece en una traducción.

### 8. Imagen para redes (og-cover.jpg)
`assets/img/og-cover.jpg` (1200×630) es la vista previa que muestran WhatsApp, X y demás redes al compartir el enlace. Si cambias la portada, sustituye el archivo manteniendo esas medidas.

## Notas técnicas

- Las demos Pulso y Ritmo guardan sus datos en `localStorage` y comparten con el portafolio las claves `ac-theme`, `ac-lang` y `ac-demo-trial`, así que el idioma, el tema y el tiempo de prueba se mantienen al navegar entre páginas.
- Las animaciones (aurora de fondo, columnas de código del `<canvas id="bgCanvas">`, órbita de las pestañas, brillos, etc.) respetan `prefers-reduced-motion`: con esa preferencia activa el fondo se dibuja en un solo fotograma fijo y las pestañas quedan quietas en su sitio.
- El canvas del fondo se pausa solo cuando la pestaña del navegador no está visible y recalcula su tamaño con un pequeño retardo al redimensionar la ventana.
- Para que la página se sienta fluida, el desenfoque (`backdrop-filter`) se usa solo en la barra fija de la cabecera al hacer scroll; el resto de superficies de cristal son fondos semitransparentes y los brillos que siguen al cursor se mueven con `transform` (sin repintar fondos).
- Las pestañas del hero y su ficha se traducen con las claves `hero.tabs.aria`, `hero.tab.*`, `hero.tab.close` de `js/i18n.js`; los destinos de cada botón están en `heroTabs`, dentro de `js/main.js`.
- El portafolio y la página de Vanni Check muestran su contenido sin animaciones si JavaScript está desactivado (`<noscript>`). Pulso y Ritmo son herramientas interactivas y necesitan JavaScript.

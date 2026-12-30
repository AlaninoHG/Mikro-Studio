# Mikro Studio — Portafolio de Alan Castillo

Sitio estático (HTML + CSS + JavaScript, sin frameworks ni build) de **Mikro Studio**, el estudio independiente fundado por Alan Castillo. Propuesta: «Soluciones digitales bien hechas.» / «Digital solutions, done right.» Incluye:

- Marca propia: logotipo de **M afilada con chispa en rombo** («M angular + destello»): una M angular de trazos rectos y vértices agudos en degradado lavanda a violeta (de `#ecdcff` a `#7c3aed` en oscuro y de `#8b5cf6` a `#4c1d95` en claro), con una chispa en forma de rombo sobre el valle central; **plana**, sin contorno ni facetado (un solo trazo con el degradado), como en la pantalla de carga; sin fondo. Se define en el `viewBox="0 0 64 64"` con el degradado compartido `#mk-grad` (`.mk-s1`, `.mk-s2`, `.mk-s3`), `#mk-grad-dark` para superficies siempre oscuras (el pie) y `#mk-facet` (que solo usa la animación de la pantalla de carga), dentro de `.logo-defs` —reutilizado en el favicon, la cabecera, la portada, la placa «Sobre mí», el pie, la pantalla de carga y la página de Vanni Check (donde la pieza social p5 lo usa en lavanda plano con `currentColor`)—. En la portada el logotipo flota solo, sin tarjeta ni halo de fondo, con una sombra lavanda. El **subcolor de marca** es un morado claro (lavanda): `#8b6ff0` en tema claro y `#c4b5fd` en oscuro, con variantes `--sub`, `--sub-2`, `--sub-text`, `--sub-soft`, `--sub-line`, `--sub-glow`, `--aura-sub` y `--aura-cool` en `css/styles.css`.
- Pantalla de carga estilizada al entrar (`#preloader`): en la portada dura unos **3,5 s** (en Vanni Check, lo mínimo para no parpadear). Sobre una aurora muestra un anillo cónico que gira con un halo, el contorno de la M afilada que se dibuja, la M en degradado que aparece con su facetado y la chispa en rombo que surge, el nombre «Mikro Studio» que sube escalonado, el lema traducido, el estado «Cargando» con punto pulsante, un porcentaje grande con degradado y una barra degradada lavanda con brillo; después se desvanece para que el sitio aparezca completo y sin saltos. Con `prefers-reduced-motion` se salta al instante.
- Portada con nombre de la marca, propuesta, roles con máquina de escribir y el logotipo como pieza central, rodeado por tres pestañas que orbitan a su alrededor («Vanni Check», «5 proyectos» y «RD → Mundo»). Al pulsar una pestaña se pausa la órbita y se abre una ficha con información y un botón para ir al caso, a los proyectos o al contacto.
- Fondo dinámico **sin aurora**: el fondo base es plano (`var(--bg)`) y toda la luz la pone una **lluvia de código iluminada** dibujada en el `<canvas id="bgCanvas">` (`initCodeRain()` en `js/main.js`). Las columnas bajan despacio con líneas de código con sintaxis coloreada (palabras clave lavanda, funciones celeste, cadenas verde, números ámbar, etiquetas HTML rosa, atributos cian, tipos verde azulado, comentarios gris y texto/puntuación neutros en oscuro; en claro, versiones oscuras y saturadas de los mismos roles), cada token se dibuja con brillo (`shadowBlur`) y cada columna proyecta un halo de luz radial que respira suavemente, con seis tonos que aluden al código (lavanda, celeste, verde, ámbar, rosa y verde azulado); en oscuro los halos se suman con `globalCompositeOperation = 'lighter'`. Una bolsa barajada evita repetir líneas y cada columna elige líneas que quepan antes de la siguiente, así no se pisan.
- Estilo limpio y profesional en **negro, gris y blanco** con un **subcolor lavanda** como acento de marca: papel `#f4f4f2` y tinta `#0e0e10` por defecto, bordes finos de 1 px, sombras suaves y titulares en Space Grotesk con texto en Inter y etiquetas en JetBrains Mono. El tema oscuro (`#0a0a0b` con superficies grafito `#151517`) conserva la misma identidad. El lavanda tiñe el logotipo de cabecera y pie, el punto activo de la navegación, el halo del héroe, botones fantasma al pasar el cursor, etiquetas destacadas, estrellas de opiniones, selección de texto, foco, barra de scroll, la pieza propia de Social Media y la pantalla de carga.
- **Viveza** (bloque final «Viveza» en `css/styles.css`): titulares con degradado animado de tinta a lavanda —el final de cada frase siempre queda en el color secundario— (`--grad-text`, `gradFlow`), halo respirando tras el logotipo del héroe, anillo del héroe girando con dos satélites lavanda, vaivén suave de las piezas flotantes, barrido de brillo en el botón principal, subrayado degradado en la navegación, estrellas de la marquesina que giran, barra de progreso de scroll animada, halos lavanda al pasar el cursor por habilidades, certificados, contacto, piezas y tarjetas de opinión, y borde superior del pie teñido de lavanda. (La luz del fondo ya no es una aurora: la ponen las columnas de código iluminadas descritas arriba.) Todo se apaga con `prefers-reduced-motion` (el degradado de los titulares se fija con el final lavanda).
- **Proyectos con carácter** (bloque final del mismo archivo, tras «Viveza»): cada tarjeta de proyecto adopta el color de su demo mediante `data-tone` (`mint` Vanni Check, `lime` Pulso, `tomato` Ritmo, `amber` Vitrina, `sky` Arena), que define `--pc`, `--pc-text`, `--pc-ink`, `--pc-grad` y `--pbtn-ink` en oscuro y en claro. La tarjeta lleva un filo superior degradado del tono, un resplandor tenue arriba a la derecha y un borde que se tiñe con su color al pasar el cursor; el panel de vista previa ocupa toda la altura de la tarjeta (`align-self: stretch`) con sombra teñida y un marco interior de cristal; el número (`01`–`05`) es una píldora del tono; el chip de etiqueta, la bajada, los números de las métricas y las sombras del botón principal usan ese tono; la historia («El reto / La solución / El resultado») va en mini-tarjetas con borde y la de resultado destacada; y las métricas se reparten en cuatro fichas con fondo teñido. En móvil el panel pasa a proporción 16/11 y las métricas se colocan en dos columnas. **La vista previa llena el panel**: en escritorio (≥961 px) el marco de navegador ocupa el 86 % de ancho y alto del panel y muestra una captura vertical de cada demo (`assets/img/*-preview-tall.jpg`) recortada por abajo con `object-fit: cover`, como una ventana real que continúa; el teléfono de Vanni ocupa el 60 % del ancho del panel. En móvil y tableta el marco vuelve a la captura ancha (16/10.6, usada como respaldo dentro de un `<picture>`), el teléfono se escala al 25 % del panel para que quepa entero y las tarjetas flotantes se reducen. Todas las combinaciones están comprobadas en tema claro y oscuro.
- Cinco proyectos: **Vanni Check** (app móvil, con descarga del APK), **Pulso** (control de gastos), **Ritmo** (temporizador de enfoque), **Vitrina** (demo de tienda online con catálogo, carrito y pedidos) y **Arena** (demo de panel gaming con estadísticas, grupos y llamada de voz simulada). Las cuatro demos web son funcionales, tienen una etapa de prueba gratuita de 5 minutos y cada una luce un estilo propio que no se parece al del portafolio ni al de las demás.
- Sección **Social Media** (`#social`): seis piezas publicitarias originales hechas con HTML y CSS (pizzería, streetwear, cafetería, torneo gamer, servicios de Mikro Studio y hamburguesería) que se amplían en un visor al pulsarlas. Las cinco piezas de marcas ajenas conservan su color; la pieza propia de Mikro Studio (p5, «Tu negocio, en línea») es en negro y blanco con un detalle lavanda y el logotipo nuevo.
- Sobre mí con placa de marca (fundador), habilidades y una sección **Certificados** con los 5 certificados publicados en `js/certificates.js` (miniatura, emisor, fecha, código de credencial, enlace al documento y aviso cuando corresponde). Al pulsar una tarjeta se abre un visor (`#certModal`) con la vista previa ampliada, una descripción breve y el enlace al documento original. Si se vacía la lista, la sección muestra el aviso «Certificados disponibles muy pronto».
- Contacto con tarjetas de **correo** (`mikrostudio.dev@gmail.com`) y **WhatsApp** (`+1 (809) 457-6247`), además de un formulario que envía el mensaje por correo o por WhatsApp con un clic. El mensaje se abre ya redactado así: «Hola Alan, me comunico contigo desde Mikro Studio soy *(tu nombre)*», una línea en blanco y el texto escrito por el visitante (si no escribe su nombre, la presentación queda como «Hola Alan, me comunico contigo desde Mikro Studio»).
- Sección **Opiniones**: tablón público conectado a **Supabase** (solo `fetch`, sin SDK). Cualquier visitante elige sus estrellas (1–5), escribe su nombre, relación (opcional) y opinión, y la publica al instante en el muro; se guarda en la tabla `public.opinions` con la clave `anon` y las políticas RLS de `supabase/opinions.sql` (sin enlaces ni HTML: todo se pinta con `textContent`). El dueño pulsa «¿Eres el dueño? Administrar opiniones», entra con su cuenta de Supabase Auth y desde el mismo tablón puede **ocultar, volver a mostrar o eliminar** cualquier opinión; las ocultas solo las ve él. Mientras no haya opiniones ni sesión de dueño, el muro no se muestra.
- Tema claro por defecto con cambio a oscuro (se recuerda la elección) e idioma ES / EN (también se recuerda).

## Estructura

```
index.html                  Página principal (portada, proyectos, social media, sobre mí, certificados, opiniones, contacto)
proyectos/
  vanni-check.html          Caso de estudio de Vanni Check
  demo-trial.js             Etapa de prueba de las demos (5 min de uso + 24 h de descanso), con píldora y tarjeta de bloqueo al estilo del sitio
  pulso/index.html          Demo «Pulso» (control de gastos) + pulso.css + pulso.js
  ritmo/index.html          Demo «Ritmo» (enfoque 25/5) + ritmo.css + ritmo.js
  vitrina/index.html        Demo «Vitrina» (tienda online: catálogo, carrito y pedidos) + vitrina.css + vitrina.js
  arena/index.html          Demo «Arena» (panel gaming: estadísticas, grupos y llamada) + arena.css + arena.js
css/styles.css              Estilos del sitio (identidad limpia, tema claro y oscuro, pantalla de carga, sección Social Media y su visor)
js/main.js                  Tema, idioma, pantalla de carga, animaciones, fondo de código, pestañas orbitantes, menú móvil, visor de Social Media, copiar correo, formulario de contacto, tablón de opiniones (Supabase: publicar, leer, panel del dueño), certificados
js/i18n.js                  Todos los textos en español e inglés (objeto AC_I18N)
js/opinions.js              Conexión con Supabase para el tablón de opiniones: URL del proyecto y clave pública (publishable/anon) en window.AC_SUPABASE
supabase/opinions.sql       Tabla public.opinions, permisos y políticas RLS del tablón (se pega en el SQL Editor de Supabase)
js/certificates.js          Los 5 certificados publicados en la sección #certificados (si `items` queda vacío, aparece el aviso «muy pronto»)
assets/
  certificados/             PDF de los certificados enlazados (Cursa ×2, Midudev, Makersagos) y la imagen del certificado de Edutin con el DNI oculto
  fonts/                    Fuentes locales (Inter, JetBrains Mono y Space Grotesk)
  img/                      Vistas previas de proyectos (pulso, ritmo, vitrina, arena), og-cover.jpg (1200×630 para redes), img/certificados/ (miniaturas 768×480) e img/social/ (fotos 900×900 de las piezas publicitarias)
favicon.svg                 Logotipo de Mikro Studio: M afilada en degradado violeta con su chispa en rombo (SVG sin fondo; degradado #8b5cf6 → #4c1d95 en claro y #ecdcff → #7c3aed en oscuro)
CNAME                       Dominio propio para GitHub Pages (mikrostudio.lat)
_headers                    Cabeceras de seguridad para Netlify / Cloudflare Pages (GitHub Pages no las lee)
robots.txt                  Indexación abierta a buscadores; bloquea rastreadores de IA
LICENSE                     Aviso de derechos de autor (todos los derechos reservados)
.well-known/security.txt    Canal de contacto para reportar vulnerabilidades o uso fraudulento
```

El APK de Vanni Check (61,8 MB) **no se guarda en el repositorio**: se descarga desde la última release de GitHub (`https://github.com/AlaninoHG/Mikro-Studio/releases/latest/download/Vanni-Check-v1.0.1.apk`).

## Ver en local

- Abre `index.html` directamente en el navegador; todo funciona sin servidor.
- Si prefieres servirlo: `npx serve .` o `python -m http.server` dentro de esta carpeta.
- En `file://` el botón «Copiar» del correo usa el método alternativo; todo lo demás (demos, prueba de 5 minutos, idioma, tema) funciona igual que con servidor.

## Publicar

El sitio se publica con **GitHub Pages** desde el repositorio `AlaninoHG/Mikro-Studio` (rama `main`, carpeta raíz) y se sirve en **https://mikrostudio.lat/**, el dominio propio declarado en el archivo `CNAME`. El APK no vive en el repositorio: se descarga de la última release de GitHub (`https://github.com/AlaninoHG/Mikro-Studio/releases/latest/download/Vanni-Check-v1.0.1.apk`), así la web pesa poco y el archivo de 61,8 MB no se duplica.

**DNS del dominio (Namecheap → Domain List → mikrostudio.lat → Manage → Advanced DNS):**
- `A` · host `@` · `185.199.108.153`, `185.199.109.153`, `185.199.110.153` y `185.199.111.153` (las cuatro IP de GitHub Pages).
- `CNAME` · host `www` · `alaninohg.github.io`.
- Borrar los registros de aparcamiento (parking) que Namecheap pone por defecto.
- En GitHub → Settings → Pages, comprobar que el dominio personalizado es `mikrostudio.lat` y marcar **Enforce HTTPS** cuando el certificado esté listo (unos minutos después de que el DNS apunte a GitHub).

**Publicar cambios:** `git add -A && git commit -m "…" && git push` a `main`; GitHub Pages reconstruye el sitio solo en uno o dos minutos. Mientras exista el archivo `CNAME`, la dirección antigua `alaninohg.github.io/Mikro-Studio/` redirige a `https://mikrostudio.lat/`.

**Publicar una versión nueva del APK:** en GitHub, Releases → Draft a new release, etiqueta nueva (por ejemplo `v1.0.2`), título «Vanni Check v1.0.2» y adjuntar el APK con su nombre de archivo. Si cambia el nombre, actualiza los tres enlaces de descarga (`index.html` y los dos de `proyectos/vanni-check.html`), el texto «Android · 61.8 MB · v1.0.1» y la huella SHA-256. El enlace `releases/latest/download/…` apunta siempre a la última release publicada (no vale un borrador ni un preestreno).

Las direcciones absolutas que llevan el dominio propio son: `og:image` de `index.html` y de `proyectos/vanni-check.html`, `<link rel="canonical">`, `og:url`, `"url"` del JSON-LD de `index.html`, las cuatro `.browser-url` de `index.html`, `.well-known/security.txt` y el comentario de `robots.txt`. Si algún día cambias de dominio, cámbialas todas y el archivo `CNAME`.

### Seguridad

El sitio es estático (sin servidor ni base de datos), así que todo lo que se puede proteger se protege en el navegador y en los archivos del proyecto:

- **CSP en cada página** (meta `Content-Security-Policy` en `index.html`, `proyectos/vanni-check.html` y las cuatro demos): solo se carga contenido del propio sitio (`default-src 'self'`), las imágenes admiten `data:`/`blob:`, se prohíben `object`/`embed`/`applet` (`object-src 'none'`) y la inyección de `<base>` (`base-uri 'self'`), los enlaces de formulario solo pueden ir al propio sitio (`form-action 'self'`) y se bloquean `eval` y `new Function` (el script no usa `'unsafe-eval'`). Los estilos incrustados siguen admitiendo `'unsafe-inline'` (el CSS crítico de la pantalla de carga, el tema y las demos van en línea), pero los scripts en línea ya no: `script-src` solo permite `'self'` y el hash SHA-256 exacto del script del `<head>` (`sha256-UOCCZNTSExM4pTpSUySrPQfOCJYpR5am/o8e2vaHgGg=` en `index.html` y `proyectos/vanni-check.html`; `sha256-lcDSjFq0tNAds/lvtlQzSvKikoYOfRWTNjvUyxMyghI=` en las cuatro demos), de modo que un `<script>` inyectado no se ejecuta. Si editas ese script en línea (aunque sea un espacio), recalcula su hash (SHA-256 en base64 del texto exacto entre `<script>` y `</script>`) y actualiza la meta CSP de la página y `_headers`; si no, el navegador lo bloquea. Si algún día añades un recurso externo (fuente, CDN), tendrás que ampliar la CSP en las seis páginas o se bloqueará. La portada añade `connect-src 'self' https://uukouiptrosfaebqxxcg.supabase.co` (también en `_headers`) para que el tablón de opiniones pueda hablar con su proyecto de Supabase; el host es el exacto del proyecto «mikro-studio» (si se crea otro proyecto, hay que cambiarlo en ambos sitios).
- **Anti-encuadre (clickjacking)**: el script del `<head>` de `index.html` y `proyectos/vanni-check.html` detecta si la página se carga dentro de un marco ajeno y, si es así, oculta el documento e intenta sacarla a la ventana principal. GitHub Pages no permite cabeceras propias; si publicas en Netlify o Cloudflare Pages, `_headers` añade además `X-Frame-Options: DENY` y `CSP frame-ancestors 'none'`.
- **`_headers`** (Netlify / Cloudflare Pages): CSP completa (con los dos hashes de script y sin `'unsafe-inline'` en `script-src`) con `frame-ancestors 'none'`, `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Cross-Origin-Opener-Policy` y `Permissions-Policy` (cámara, micrófono, geolocalización, pago, USB, etc. desactivados). GitHub Pages ignora este archivo (lo sirve como texto), así que allí la protección equivalente es la del punto anterior. En Vercel habría que traducirlo a `vercel.json`.
- **Metadatos**: `referrer` (`strict-origin-when-cross-origin`), `robots` (`index, follow, max-image-preview:large, noai, noimageai`), `author`, `copyright`, `canonical` y `og:url` en las dos páginas principales; en las demos, `referrer` y `robots`.
- **Anti-plagio / uso de IA**: `robots.txt` deja indexar a los buscadores pero bloquea a los rastreadores de IA que recopilan contenido para entrenamiento o respuestas (GPTBot, ClaudeBot, CCBot, Google-Extended, PerplexityBot, Bytespider, etc.). `LICENSE` declara la obra como «todos los derechos reservados» (código, textos, logotipos, imágenes, certificados, demos y app). Conviene saber que en una web estática nada impide técnicamente copiar el HTML, el CSS o las imágenes desde el navegador: bloqueos de clic derecho o de selección solo estorban al visitante y se saltan en un segundo. La protección real es legal (aviso de copyright y `LICENSE`), el rastro de autoría en las imágenes y que los certificados solo se puedan verificar en la plataforma emisora.
- **Huella del APK**: la página de Vanni Check y la tarjeta del proyecto en la portada muestran el SHA-256 del APK (`f2f2734f6f9185e04416cf699e6136794a5b6f72ed50c52d93988e3bbd4246aa`) para que cualquiera pueda comprobar que su descarga es la oficial y no una copia modificada. Si actualizas el APK, calcula la huella nueva con `sha256sum Vanni-Check-v1.0.x.apk` (o `certutil -hashfile Vanni-Check-v1.0.x.apk SHA256` en Windows) y cámbiala en los dos `<p class="apk-hash">` de `index.html` y `proyectos/vanni-check.html` y en esta línea.
- **Formularios y enlaces**: los campos de contacto y opiniones limitan la longitud (`maxlength` y recorte en `js/main.js`) y todo lo escrito por el visitante se pinta con `textContent`, nunca como HTML; las opiniones se validan también en la base de datos (longitudes, valoración 1–5, idioma y prohibición de enlaces) y se publican con la clave `anon` de Supabase, nunca con la `service_role`; los enlaces externos y las ventanas de WhatsApp llevan `rel="noopener noreferrer"` (`noopener,noreferrer` en `window.open`); los enlaces de los certificados pasan por `safeUrl()`, que solo admite `https`, `http` o rutas relativas.
- **`.well-known/security.txt`**: canal de contacto para reportar vulnerabilidades o copias fraudulentas; actualiza `Expires` cada año.

## Qué puedes añadir o editar

### 1. Etapa de prueba y descanso de las demos
Las cuatro demos (Pulso, Ritmo, Vitrina y Arena) cargan `proyectos/demo-trial.js`, que da a cada visitante **5 minutos de uso en total** por navegador (el tiempo corre solo con la pestaña visible y el cupo se comparte entre todas las demos). Mientras queda tiempo se ve una píldora abajo a la izquierda con el rótulo «Prueba gratis · MM:SS» / «Free trial · MM:SS» y una barra de progreso; cambia de color al acercarse el final y el rótulo se traduce al instante si cambias de idioma. Al agotarse, la demo se bloquea, se atenúa y desenfoca el contenido, y solo queda un botón para volver a la portada de Mikro Studio; el bloqueo dura **24 horas** y muestra cuánto falta. Pasado ese tiempo la prueba se reinicia sola. La píldora solo actualiza su texto cuando cambia el segundo (sin repintar cada 250 ms) para no restar fluidez.

- Constantes en `proyectos/demo-trial.js`: `TRIAL_MS` (5 min) y `COOLDOWN_MS` (24 h).
- Estado en `localStorage`, clave `ac-demo-trial` (`{used, last, until}`).
- Los textos de la píldora, del aviso y del bloqueo (ES / EN) están en `TXT`, dentro del mismo archivo.
- Si prefieres un cupo independiente por demo, cambia la clave por una basada en `location.pathname`.
- Al ser un sitio estático, borrar los datos del navegador reinicia la prueba.

### 2. Demos nuevas: Vitrina y Arena
Ambas son demos 100 % del lado del navegador (sin backend), guardan su estado en `localStorage` y se traducen con los botones ES / EN de su cabecera. El nombre de la demo es solo una muestra: en la propia página se aclara que puede adaptarse al negocio o comunidad del cliente.

- **Vitrina** (`proyectos/vitrina/`, clave `vitrina.state.v1`): catálogo de 8 productos con filtros por categoría, carrito con cantidades, envío gratis a partir de RD$ 2,000 (si no, RD$ 150) y checkout con nombre del cliente y nota. Los pedidos pasan a la pestaña «Pedidos», donde se cambia su estado (Nuevo / En preparación / Entregado) y se ven estadísticas del día (pedidos, ingresos, ticket promedio y producto más vendido). El nombre de la tienda se edita desde la barra superior y se refleja al instante en la cabecera. Para adaptarla a otra tienda: productos en `PRODUCTS`, reglas de envío en `SHIP_FEE` y `FREE_FROM`, y datos de ejemplo en `seedOrders()`, todo dentro de `vitrina.js`.
- **Arena** (`proyectos/arena/`, clave `arena.state.v1`): panel de jugador con gamertag editable, nivel, rango y XP calculados a partir de las partidas; registro de partidas (juego, victoria/derrota, bajas y muertes) con K/D y % de victorias automáticos; grupos de jugadores con miembros en línea y unión a un solo grupo; y una sala de llamada de voz **simulada** (indica en pantalla que no transmite audio real) con participantes, micro silenciado, audio silenciado y cronómetro. Datos en `GAMES`, `GROUPS` y `freshState()`, dentro de `arena.js`.

### 3. Identidad visual y estilos de las demos
El portafolio usa un estilo limpio y profesional en **negro, gris y blanco** con lavanda como subcolor de marca, definido en `css/styles.css` (bloque «Subcolor lavanda + color propio de demos y apps», seguido al final del archivo del bloque «Viveza»): tema claro con papel `#f4f4f2` y tinta `#0e0e10`, tema oscuro con fondo `#0a0a0b`, superficies grafito `#151517` y texto `#f4f4f2`; bordes finos de 1 px y sombras suaves, sin sombras duras, contornos dobles ni elementos inclinados. Los botones principales siguen en tinta blanca sobre oscuro o negra sobre claro; el lavanda actúa como acento (logotipo, punto activo, foco, selección, etiquetas, estrellas, halo del héroe y piezas propias). Tipografía: Space Grotesk (titulares), Inter (texto) y JetBrains Mono (etiquetas). El botón de luna/sol cambia entre ambos temas (el **claro es el de por defecto**).

**Las demos y apps tienen su propio color**, y las tarjetas de proyecto de la portada lo reflejan (bloque «Proyectos con carácter» en `css/styles.css`): la maqueta de Vanni Check recupera su menta, coral y azul marino (y el chip del héroe su icono menta); los marcos de vista previa de Pulso (verde oscuro y lima), Ritmo (crema y salvia, con tono tomate), Vitrina (crema y ámbar) y Arena (índigo con violeta y cian) usan el color real de cada demo en lugar de grises, y cada tarjeta lleva ese mismo tono en el filo superior, el número, la etiqueta, las métricas, las mini-tarjetas de la historia y el botón. La app real conserva su logo menta en su caso de estudio.

Cada demo tiene su propio lenguaje visual, añadido al final de su CSS como capa de ajustes (no cambia la lógica ni el i18n):

- **Pulso** (`proyectos/pulso/pulso.css`) — terminal financiera: negro verdoso, verde lima, JetBrains Mono en todo, esquinas suaves y trazos planos.
- **Ritmo** (`proyectos/ritmo/ritmo.css`) — zen botánico: salvia y papel, pesos ligeros de Inter, arcos finos y un único acento dorado.
- **Vitrina** (`proyectos/vitrina/vitrina.css`) — mercado: menta, verde bosque y amarillo mantequilla, tarjetas con borde de 1 px y sombras suaves.
- **Arena** (`proyectos/arena/arena.css`) — índigo grafito con acentos **violeta y cian**: fondo `#0a0912` con resplandores violeta y cian, superficies `#13111f`, pestañas, botón principal, títulos y resultados de victoria en degradado violeta (`#c4b5fd` → `#8b6cf2`) con tinta `#0b0817`, iconos alternando violeta y cian, barra de XP en degradado violeta → cian, avatares en tonos pastel (`AV_COLORS` en `arena.js`) y sala de llamada con anillo y estado activo en violeta.

La píldora de tiempo restante y la tarjeta de bloqueo de `proyectos/demo-trial.js` mantienen la estética limpia del portafolio con el acento lavanda (icono, barra de progreso y tarjeta de bloqueo).

### 4. Social Media (piezas publicitarias)
La sección `#social` de `index.html` muestra seis anuncios de ejemplo en formato cuadrado (1080 × 1080 px) hechos solo con HTML y CSS: la foto es un `<img>` dentro de `.sm-art` y encima va la capa de texto (`.sm-txt`), que usa unidades `cqw` para escalar igual en la tarjeta y en el visor. Cada pieza es un `<button class="sm-piece" data-sm="p1…p6" data-sm-kick="…" data-sm-title="…" data-sm-desc="…">`; al pulsarla, `js/main.js` clona el `.sm-art` dentro de `#smModal` (visor accesible: se cierra con Esc, con el botón o tocando fuera, y devuelve el foco al botón) y rellena los textos con las claves `sm.*` de `js/i18n.js`.

- Textos de la tarjeta y del visor: claves `sm.p1.*` … `sm.p6.*`, `sm.view`, `sm.format` y `sm.note` en `js/i18n.js`.
- Fotos: `assets/img/social/` (`pizza.jpg`, `sneaker.jpg`, `cafe.jpg`, `gaming.jpg`, `studio.jpg`, `burger.jpg`), 900 × 900 px.
- Para añadir otra pieza: copia un `<article class="sm-card">` en `#social`, cambia las clases (`.sm-art-p7` con sus estilos en `css/styles.css`), los `data-sm-*` y las claves de texto en los dos idiomas.

### 5. Certificados
La sección `#certificados` se llena desde `js/certificates.js` (máximo recomendado: 6). Hay 5 publicados:

```js
window.AC_CERTIFICATES = {
  items: [
    { title: 'Aprende SQL', issuer: 'Midudev', date: '2026-12', credentialId: '5864b58c-…', url: 'https://certificados.midudev.com/….pdf', image: 'assets/img/certificados/midudev-sql.jpg', desc: 'Curso de SQL en Midudev: …', descEn: 'SQL course at Midudev: …' },
    { title: 'Curso completo de HTML, CSS y Javascript…', issuer: 'Cursa', date: '2026-12', credentialId: '68bab2d9-…', url: 'assets/certificados/cursa-front-end.pdf', image: 'assets/img/certificados/cursa-front-end.jpg', desc: 'Formación completa de desarrollo front-end en Cursa: …', descEn: 'Complete front-end development training at Cursa: …' },
    { title: 'Aprende HTML y CSS desde cero', issuer: 'Cursa', date: '2026-12', credentialId: 'f6cb4ba7-…', url: 'assets/certificados/cursa-html-css.pdf', image: 'assets/img/certificados/cursa-html-css.jpg', desc: 'Curso inicial de Cursa para maquetar desde cero: …', descEn: 'Introductory Cursa course to build layouts from scratch: …' },
    { title: 'Webinar: ¿Arduino, ESP32, Raspberry Pi o STM32?', issuer: 'Makersagos Academia', date: '2026-12', credentialId: 'MK-4F3FA8FC', url: 'assets/certificados/makersagos-webinar.pdf', image: 'assets/img/certificados/makersagos-webinar.jpg', desc: 'Certificado de participación en el webinar de Makersagos Academia sobre microcontroladores…', descEn: 'Certificate of participation in the Makersagos Academia webinar on microcontrollers…' },
    { title: 'Inteligencia Artificial para Ciberseguridad', issuer: 'Edutin Academy', date: '2026-01', note: 'El documento publicado tiene el número de identidad (DNI) oculto.', noteEn: 'The published document has the national ID number (DNI) hidden.', url: 'assets/certificados/edutin-ia-ciberseguridad.jpg', image: 'assets/img/certificados/edutin-ia-ciberseguridad.jpg', desc: 'Curso de 120 horas en Edutin Academy sobre inteligencia artificial aplicada a la ciberseguridad…', descEn: '120-hour course at Edutin Academy on artificial intelligence applied to cybersecurity…' },
  ]
};
```

`title`, `issuer` y `date` (`AAAA-MM`) son obligatorios; `credentialId`, `url` (http/https o ruta relativa dentro del sitio), `image`, `desc` / `descEn` (descripción breve que se muestra en el visor, en español e inglés) y `note` / `noteEn` (aviso bajo la ficha y en el visor, en español e inglés) son opcionales. Si un certificado no tiene `desc` / `descEn`, el visor muestra «Certificado oficial emitido por *(emisor)*». Con `items` vacío la sección muestra el aviso «Certificados disponibles muy pronto».

- Cada tarjeta es pulsable (el botón `.cert-open` del título estira su área sobre toda la tarjeta): `js/main.js` abre `#certModal` con la imagen ampliada, la descripción, la fecha, la credencial, la nota y el botón «Abrir documento original». El visor es accesible: se cierra con Esc, con el botón o tocando fuera, atrapa el tabulador dentro y devuelve el foco a la tarjeta; si se cambia el idioma con el visor abierto, el contenido se traduce al vuelo.

- Los PDF que se enlazan desde la web están en `assets/certificados/` (los originales de Cursa, Midudev y Makersagos) y las miniaturas en `assets/img/certificados/` (768×480, proporción 16:10 de la tarjeta).
- El certificado de **Edutin Academy** se publica como imagen JPG (`assets/certificados/edutin-ia-ciberseguridad.jpg`), no como PDF: el documento original muestra el número de cédula (DNI 1.045.876.876) y la copia publicada lo tiene tapado. Por eso la tarjeta lleva la nota `note` / `noteEn`, que se traduce con el idioma.

### 6. Redes (LinkedIn, GitHub, Behance)
Aún no están enlazadas. En `index.html`, dentro de `.contact-cards` (sección `#contacto`), duplica una `.contact-card` y cambia el icono, el texto y el `href`. Para añadirlas al pie, agrega un `<li><a href="…" target="_blank" rel="noopener">LinkedIn</a></li>` en la columna «Contacto» del footer (`.footer-col`).

### 7. Textos e idioma
Todo el texto visible está en `js/i18n.js` bajo `es` y `en`. Si cambias una clave en un idioma, cámbiala también en el otro. Los títulos y descripciones de pestaña salen de `meta.home.*`, `meta.vanni.*`, etc., según `data-page` en `<body>`. Las opiniones usan las claves `op.*`, los certificados `cert.*` y la sección Social Media `sm.*`. Los textos internos de las demos (incluida la píldora de prueba) viven en sus propios archivos (`proyectos/*/*.js` y `proyectos/demo-trial.js`).

### 8. Datos de contacto
- Correo: `mikrostudio.dev@gmail.com` (en `index.html`, `js/main.js` y en los datos estructurados JSON-LD de `index.html`).
- WhatsApp: `+1 (809) 457-6247` (`https://wa.me/18094576247`). Aparece en las tarjetas y el pie de `index.html`, en el envío por WhatsApp del formulario de contacto (`js/main.js`) y en el botón «¿Usas iPhone? Escríbeme» de `proyectos/vanni-check.html`. Si cambias de número, busca `18094576247` y `457-6247` en esos archivos.

### 9. Opiniones (tablón público con Supabase)
El tablón funciona con un proyecto gratuito de **Supabase** (base de datos PostgreSQL + Auth) al que el navegador llama con `fetch`; no hay SDK ni servidor propio. El sitio sigue siendo estático.

**Cómo funciona:**
1. El visitante elige estrellas (1–5), escribe su nombre, relación (opcional) y opinión, y pulsa «Publicar opinión». Se inserta en `public.opinions` con la clave `anon` y la política `cualquiera_opina` (solo permite `hidden = false` y el servidor rechaza enlaces y textos fuera de rango). Aparece al instante en el muro para todos, sin aprobación previa.
2. Cualquiera lee las opiniones con `hidden = false`, de la más reciente a la más antigua (máximo 60, `OP_LIMIT` en `js/main.js`). Si todavía no hay ninguna, el muro no se muestra: la sección queda con el formulario centrado.
3. El dueño pulsa «¿Eres el dueño? Administrar opiniones», introduce su correo y contraseña de Supabase Auth y entra en **modo dueño** (la sesión vive en `sessionStorage`, clave `ac-op-admin`, y se renueva sola con el `refresh_token`). Desde el muro ve también las ocultas (atenuadas y con la etiqueta «Oculta») y cada tarjeta muestra los botones **Ocultar / Mostrar** y **Eliminar** (con confirmación). Ocultar hace `PATCH` de `hidden`; eliminar hace `DELETE`. Solo la cuenta con el correo del dueño puede ver las ocultas y modificarlas (políticas `opiniones_publicas_con_sesion`, `dueno_oculta` y `dueno_elimina`).
4. El campo trampa `#opSite` (oculto para personas) frena bots sencillos.

**Configuración actual (ya hecha):**
- Proyecto «mikro-studio» en Supabase (org Mikro-Studio, plan gratuito, región Americas): `https://uukouiptrosfaebqxxcg.supabase.co`.
- `supabase/opinions.sql` ya está ejecutado en su SQL Editor (tabla, índice, permisos y políticas RLS con el correo del dueño `mikrostudio.dev@gmail.com`).
- `js/opinions.js` guarda la URL y la clave pública publishable (`sb_publishable_…`, la que Supabase da ahora en lugar de la antigua `anon public`). Las dos son públicas por diseño; **nunca** pongas en el sitio la `service_role`/`sb_secret_…` ni la contraseña de la base de datos. La CSP de `index.html` y `_headers` solo permite ese host.
- Usuario dueño: creado en **Authentication → Users** con `mikrostudio.dev@gmail.com`, Auto Confirm y una contraseña fuerte entregada a Alan fuera del repositorio. Si se olvida, se restablece desde el panel de Supabase (Authentication → Users → menú del usuario) o se borra y se crea de nuevo.
- Recomendado: en **Authentication → Sign In / Providers** desactivar **Allow new users to sign up** para que nadie más pueda crearse una cuenta. Aunque esté activado, las políticas RLS solo dejan moderar (ver ocultas, `PATCH` y `DELETE`) al correo del dueño.

**Por si hay que recrearlo (proyecto nuevo):**
1. Crea un proyecto en https://supabase.com/dashboard (plan gratuito).
2. En **SQL Editor**, pega el contenido de `supabase/opinions.sql` y pulsa **Run**. Es idempotente: crea la tabla, el índice, los permisos y las políticas RLS (el correo del dueño está dentro del SQL como `mikrostudio.dev@gmail.com`; cámbialo en las tres políticas si usas otro).
3. En **Project Settings → API Keys** copia la **Project URL** (`https://<ref>.supabase.co`) y la clave **publishable** (o la **anon public** en «View legacy API keys») y escríbelas en `js/opinions.js` (`window.AC_SUPABASE = { url, anonKey }`); el código acepta cualquiera de las dos.
4. Cambia el host de `connect-src` en la CSP de `index.html` y `_headers` (`https://uukouiptrosfaebqxxcg.supabase.co`) por el del proyecto nuevo.
5. En **Authentication → Sign In / Providers** desactiva **Allow new users to sign up**.
6. En **Authentication → Users → Add user → Create new user**, crea el usuario del dueño con el correo de las políticas y una contraseña fuerte, y marca **Auto Confirm User**.

**Detalles técnicos:**
- Configuración: `js/opinions.js` (`window.AC_SUPABASE`). Lógica: bloque «Opiniones: tablón público (Supabase, solo fetch) + panel del dueño» en `js/main.js`.
- Endpoints usados: `POST /rest/v1/opinions` (publicar), `GET /rest/v1/opinions?select=…&order=created_at.desc&limit=60` (leer), `PATCH`/`DELETE /rest/v1/opinions?id=eq.<id>` (dueño), `POST /auth/v1/token?grant_type=password|refresh_token` y `POST /auth/v1/logout`. Todas las peticiones llevan `apikey` y `Authorization: Bearer <access_token | anonKey>`.
- Tabla `public.opinions`: `id` uuid, `name` (2–60), `role` (≤60), `rating` (1–5), `text` (10–480), `lang` (`es`/`en`), `hidden` (bool, por defecto `false`), `created_at`; restricción `opinions_no_links` que rechaza `http://`, `https://` y `www.` en nombre, relación y texto.
- Si Supabase no está configurado o falla la red, el formulario muestra «No se pudo publicar tu opinión…» y el muro un aviso de carga; nada se guarda en el dispositivo.
- Textos: claves `op.*` de `js/i18n.js`.

### 10. Capturas reales de Vanni Check
Las tarjetas de proyecto usan dos capturas por demo dentro de un `<picture>`: en escritorio (≥961 px) `assets/img/pulso-preview-tall.jpg` y `ritmo-preview-tall.jpg` y `arena-preview-tall.jpg` (600×1300) y `vitrina-preview-tall.jpg` (560×1215), capturadas del diseño actual de cada demo en una ventana estrecha y alta; en móvil y tableta (≤960 px) las anchas `assets/img/pulso-preview.jpg`, `ritmo-preview.jpg`, `vitrina-preview.jpg` y `arena-preview.jpg` (1280×848). Para Vanni Check se puede añadir una captura real en `assets/img/` y una galería en `proyectos/vanni-check.html`.

### 11. Estadísticas
Las cifras de cada proyecto (peso del APK, tamaño de las demos, número de proyectos, etc.) están escritas directamente en el HTML. Si cambias una, actualízala también en `js/i18n.js` si aparece en una traducción.

### 12. Imagen para redes (og-cover.jpg)
`assets/img/og-cover.jpg` (1200×630) es la vista previa que muestran WhatsApp, X y demás redes al compartir el enlace; lleva la M afilada en degradado lavanda con su chispa en rombo, sobre la composición clara de la portada. Se enlaza con la URL completa (`https://mikrostudio.lat/assets/img/og-cover.jpg`) en `index.html`, y `proyectos/vanni-check.html` usa `https://mikrostudio.lat/assets/img/vanni-check.png`; las redes sociales exigen la dirección absoluta para descargarla. Si cambias la portada, sustituye el archivo manteniendo esas medidas.

### 13. Pantalla de carga
Al entrar en `index.html` o `proyectos/vanni-check.html` se muestra `#preloader`, rediseñado: una aurora de fondo, un anillo cónico que gira con un halo, el logo de la M afilada que primero dibuja su contorno (`.mk-echo`, `pathLength="100"` + `stroke-dashoffset`), luego aparece la M en degradado con su facetado (`.mk-fill` y `.mk-facet`) y por último surge la chispa en rombo (`.mk-spark`), el nombre «Mikro Studio» que sube escalonado (con «Studio» fino), el lema traducido (`preloader.tag`), el estado «Cargando» (`preloader.loading`) con punto pulsante, el porcentaje grande con degradado abajo a la derecha y una barra degradada lavanda con brillo en el borde inferior. El script del `<head>` añade `html.is-loading` (oculta el desbordamiento y pausa las animaciones de la portada, incluido el anillo del héroe) y `initPreloader()` en `js/main.js` hace subir el porcentaje con suavidad, completa el 100 %, añade `.is-done` (fundido de 0,5 s) y retira el nodo del DOM.

- Duraciones: en la portada (`data-page="home"`) `TOTAL` = 3500 ms con progreso temporizado (easing `1 - (1 - p)^2.4`); en Vanni Check solo se respeta `MIN` (480 ms) y `MAX` (2600 ms) como tope de seguridad. Todo dentro de `initPreloader()` en `js/main.js`.
- Con `prefers-reduced-motion` activo se salta la animación (el logo queda completo y los textos en su sitio) y la pantalla desaparece en cuanto la página está lista.
- Sin JavaScript, `<noscript>` oculta la pantalla y muestra el contenido directamente.
- El estilo crítico (aurora, anillo, dibujo del logo, textos, porcentaje y barra) está en línea en el `<head>` de ambas páginas para que se pinte antes que el CSS externo; los colores siguen el tema claro u oscuro guardado.

## Notas técnicas

- Las demos guardan sus datos en `localStorage` (`vitrina.state.v1`, `arena.state.v1`, y las claves propias de Pulso y Ritmo) y comparten con el portafolio las claves `ac-theme`, `ac-lang` y `ac-demo-trial`, así que el idioma, el tema y el tiempo de prueba se mantienen al navegar entre páginas. Las demos también leen `ac-lang` al cargar para abrir en el idioma activo del sitio.
- Las animaciones (lluvia de código iluminada del `<canvas id="bgCanvas">`, órbita de las pestañas, brillos, las del bloque «Viveza» y la pantalla de carga, etc.) respetan `prefers-reduced-motion`: con esa preferencia activa el fondo se dibuja en un solo fotograma fijo, las pestañas quedan quietas en su sitio y el preloader se salta.
- El canvas del fondo se pausa solo cuando la pestaña del navegador no está visible, recalcula su tamaño con un pequeño retardo al redimensionar la ventana y se repinta con la paleta de cada tema al cambiarlo (también con movimiento reducido, mediante un `MutationObserver` sobre `data-theme`); al cargar la fuente real reconstruye sus sprites.
- Para que la página se sienta fluida, el desenfoque (`backdrop-filter`) se usa solo en la barra fija de la cabecera al hacer scroll y en el fondo del visor de Social Media mientras está abierto; el resto de superficies de cristal son fondos semitransparentes y los brillos que siguen al cursor se mueven con `transform` (sin repintar fondos).
- Las pestañas del hero y su ficha se traducen con las claves `hero.tabs.aria`, `hero.tab.*`, `hero.tab.close` de `js/i18n.js`; los destinos de cada botón están en `heroTabs`, dentro de `js/main.js`.
- El portafolio y la página de Vanni Check muestran su contenido sin animaciones si JavaScript está desactivado (`<noscript>`). Las demos son herramientas interactivas y necesitan JavaScript.
- Los estilos y scripts del sitio se enlazan con `?v=21` el CSS, `?v=16` `js/i18n.js` y `?v=15` `js/main.js` (`js/opinions.js` va en `?v=11` y `js/certificates.js` en `?v=10`) en `index.html`; `proyectos/vanni-check.html` lleva `?v=20` el CSS, `?v=15` `js/i18n.js` y `?v=14` `js/main.js`; las demos llevan su propio número (`?v=8`/`?v=9`, y `demo-trial.js` va en `?v=10`). Los `?v=` fuerzan la recarga tras cambios; si editas `css/styles.css`, `js/main.js`, `js/i18n.js`, `js/opinions.js`, `js/certificates.js` o los CSS/JS de las demos, sube el número que corresponda en las páginas afectadas.

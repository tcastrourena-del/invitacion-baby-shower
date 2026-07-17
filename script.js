/* ============================================================================
   INVITACIÓN BABY SHOWER · Bebé Gómez Castro
   ----------------------------------------------------------------------------
   ✦ TODO lo editable está aquí en CONFIG (o en datos.json para la lista de
     invitados). Cambia estos valores y listo. No necesitas tocar nada más.
   ============================================================================ */

const CONFIG = {

  /* ---- El bebé y los papás ---- */
  bebe:        "Bebé Gómez Castro",
  mama:        "Tania Castro",
  papa:        "Jonathan Gómez",
  frase:       "Un pequeño milagro está por llegar. Queremos compartir contigo este momento tan especial.",

  /* ---- Datos del evento ---- */
  evento: {
    fechaTexto:  "Domingo 13 de septiembre",
    horaTexto:   "11:00 a. m.",
    lugar:       "El Kiosko Villa de Paz",
    direccion:   "San Blas, Cartago",
    // Fecha y hora exactas para la cuenta regresiva (zona horaria de Costa Rica, -06:00)
    fechaISO:    "2026-09-13T11:00:00-06:00"
  },

  /* ---- Botón "Cómo llegar" (Waze) ----
     Reemplaza por el enlace exacto del lugar. Puedes:
       · Pegar el link que te da Waze al compartir una ubicación, o
       · Dejar la búsqueda por nombre (abajo), o
       · Usar coordenadas: https://waze.com/ul?ll=9.8558,-83.9187&navigate=yes  */
  wazeURL: "https://waze.com/ul?q=" + encodeURIComponent("Kiosko Villa de Paz, San Blas, Cartago") + "&navigate=yes",

  /* ---- Cuota de recuperación ---- */
  cuotas: {
    adultos: "₡10 000",
    ninos:   "₡5 000",
    notaNinos: "Niños menores de 5 años"
  },

  /* ---- Confirmación / contacto ---- */
  fechaLimite: "30 de agosto",
  telefono:    "8849-7537",       // se muestra tal cual
  telefonoWA:  "50688497537",     // mismo número con código de país (506) para WhatsApp

  /* ---- Listas de regalos ---- */
  listas: {
    bebeMundo: {
      numero: "966681",
      aNombreDe: "Tania Castro & Jonathan Gómez",
      // Pega aquí el enlace de la lista de Bebé Mundo cuando lo tengas:
      url: ""
    },
    amazon: {
      titulo: "Lista de regalos de bebé de Tania Castro",
      url: "https://www.amazon.com/baby-reg/tania-castro-noviembre-2026-losangeles/1ZJ8YOTVE0VMA?ref_=cm_sw_r_apann_dp_ZTMSDJ7Y9KZ8ZX5KN49Y&language=en-US"
    }
  },

  /* ---- Galería (fotos del lugar) ----
     Reemplaza estos archivos por fotos reales dentro de la carpeta imagenes/
     y ajusta la lista. Acepta .jpg, .png o .webp.  */
  galeria: [
    { src: "imagenes/lugar-1.svg", alt: "El Kiosko Villa de Paz" },
    { src: "imagenes/lugar-2.svg", alt: "Jardín del evento" },
    { src: "imagenes/lugar-3.svg", alt: "Área de mesas" },
    { src: "imagenes/lugar-4.svg", alt: "Rincón para fotos" }
  ],

  /* ---- Invitado por defecto (si el enlace no trae código ni nombre) ---- */
  invitadoPorDefecto: { nombre: "Invitado especial", adultos: 2, ninos: 1 },

  /* ---- (Opcional) Google Sheets: pega aquí la URL de tu Web App de Apps Script
     para guardar las confirmaciones. Déjalo vacío para desactivarlo. ---- */
  googleSheetsURL: ""
};

/* ============================================================================
   A partir de aquí es la lógica de la invitación. No necesitas editarlo.
   ============================================================================ */

/* --- Pequeñas utilidades --- */
const $  = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));
const setText = (sel, txt) => { const el = $(sel); if (el) el.textContent = txt; };
const params  = new URLSearchParams(window.location.search);

/* --- 1. Cargar los datos del invitado --- */
async function cargarInvitado() {
  const codigo = params.get("codigo");

  // a) Si el enlace trae ?codigo=XXX buscamos en datos.json
  if (codigo) {
    try {
      const res = await fetch("datos.json", { cache: "no-store" });
      const data = await res.json();
      const inv = data.invitados && data.invitados[codigo];
      if (inv) return { nombre: inv.nombre, adultos: inv.adultos, ninos: inv.ninos };
    } catch (e) {
      // datos.json no se pudo leer (por ejemplo al abrir el archivo con doble clic).
      // No pasa nada: al publicarlo en línea funcionará. Seguimos con los otros métodos.
      console.info("No se pudo leer datos.json (normal en local). Se usará ?nombre o valores por defecto.");
    }
  }

  // b) Si el enlace trae ?nombre=... (y opcionalmente ?adultos y ?ninos)
  const nombreURL = params.get("nombre");
  if (nombreURL) {
    return {
      nombre:  nombreURL,
      adultos: parseInt(params.get("adultos"), 10),
      ninos:   parseInt(params.get("ninos"), 10)
    };
  }

  // c) Valores por defecto
  return { ...CONFIG.invitadoPorDefecto };
}

/* --- 2. Rellenar toda la invitación con la información --- */
function poblarContenido(invitado) {
  // Encabezado
  setText("#bebe-nombre", CONFIG.bebe);
  setText("#frase-encabezado", CONFIG.frase);

  // Datos del evento
  setText("#evento-fecha", CONFIG.evento.fechaTexto);
  setText("#evento-hora", CONFIG.evento.horaTexto);
  setText("#evento-lugar", CONFIG.evento.lugar);
  setText("#evento-direccion", CONFIG.evento.direccion);
  const btnWaze = $("#btn-waze");
  if (btnWaze) btnWaze.href = CONFIG.wazeURL;

  // Invitado personalizado
  const nombre  = (invitado.nombre || "").trim() || CONFIG.invitadoPorDefecto.nombre;
  const adultos = Number.isFinite(invitado.adultos) ? invitado.adultos : CONFIG.invitadoPorDefecto.adultos;
  const ninos   = Number.isFinite(invitado.ninos)   ? invitado.ninos   : CONFIG.invitadoPorDefecto.ninos;
  setText("#invitado-nombre", nombre);
  setText("#permitidos-adultos", adultos);
  setText("#permitidos-ninos", ninos);

  // Prellenar el formulario con el nombre y los cupos del invitado
  const fNombre = $("#f-nombre"); if (fNombre) fNombre.value = nombre;
  const fAd = $("#f-adultos");    if (fAd) fAd.value = adultos;
  const fNi = $("#f-ninos");      if (fNi) fNi.value = ninos;

  // Cuota de recuperación
  setText("#cuota-adultos", CONFIG.cuotas.adultos);
  setText("#cuota-ninos", CONFIG.cuotas.ninos);
  setText("#cuota-ninos-nota", CONFIG.cuotas.notaNinos);

  // Confirmación / contacto
  setText("#fecha-limite", CONFIG.fechaLimite);
  setText("#telefono", CONFIG.telefono);
  const telLink = $("#telefono-link");
  if (telLink) telLink.href = "https://wa.me/" + CONFIG.telefonoWA;

  // Pie de página
  setText("#pie-nombres", CONFIG.mama.split(" ")[0] + " & " + CONFIG.papa.split(" ")[0]);

  // Listas de regalos
  setText("#bm-numero", CONFIG.listas.bebeMundo.numero);
  setText("#bm-nombre", CONFIG.listas.bebeMundo.aNombreDe);
  const bmBtn = $("#btn-bebemundo");
  if (bmBtn) {
    if (CONFIG.listas.bebeMundo.url) { bmBtn.href = CONFIG.listas.bebeMundo.url; }
    else { bmBtn.removeAttribute("href"); bmBtn.classList.add("btn--desactivado"); bmBtn.title = "Enlace por confirmar"; }
  }
  setText("#amazon-titulo", CONFIG.listas.amazon.titulo);
  const amzBtn = $("#btn-amazon");
  if (amzBtn) amzBtn.href = CONFIG.listas.amazon.url;

  // Guardamos los cupos permitidos para el mensaje de WhatsApp
  window.__cupos = { adultos, ninos, nombre };
}

/* --- 3. Cuenta regresiva --- */
function iniciarCuentaRegresiva() {
  const objetivo = new Date(CONFIG.evento.fechaISO).getTime();
  const $d = $("#cd-dias"), $h = $("#cd-horas"), $m = $("#cd-min"), $s = $("#cd-seg");
  const $msg = $("#cd-mensaje");
  if (!$d) return;

  const dos = (n) => String(n).padStart(2, "0");

  function tick() {
    const ahora = Date.now();
    let dif = objetivo - ahora;

    if (dif <= 0) {
      $d.textContent = "00"; $h.textContent = "00"; $m.textContent = "00"; $s.textContent = "00";
      if ($msg) $msg.textContent = "¡Hoy es el gran día! 🐝";
      clearInterval(intervalo);
      return;
    }
    const dias  = Math.floor(dif / 86400000); dif -= dias * 86400000;
    const horas = Math.floor(dif / 3600000);  dif -= horas * 3600000;
    const mins  = Math.floor(dif / 60000);    dif -= mins * 60000;
    const segs  = Math.floor(dif / 1000);

    $d.textContent = dos(dias);
    $h.textContent = dos(horas);
    $m.textContent = dos(mins);
    $s.textContent = dos(segs);
  }
  tick();
  const intervalo = setInterval(tick, 1000);
}

/* --- 4. Galería / carrusel --- */
function iniciarGaleria() {
  const track  = $("#galeria-track");
  const dotsEl = $("#galeria-dots");
  if (!track) return;

  // Construir las diapositivas desde CONFIG
  CONFIG.galeria.forEach((foto, i) => {
    const slide = document.createElement("div");
    slide.className = "galeria__slide";
    const img = document.createElement("img");
    img.src = foto.src;
    img.alt = foto.alt || "Foto del lugar";
    img.loading = "lazy";
    img.decoding = "async";
    slide.appendChild(img);
    track.appendChild(slide);

    const dot = document.createElement("button");
    dot.className = "galeria__dot" + (i === 0 ? " es-activo" : "");
    dot.setAttribute("aria-label", "Ir a la foto " + (i + 1));
    dot.addEventListener("click", () => irA(i));
    dotsEl.appendChild(dot);
  });

  const total = CONFIG.galeria.length;
  let actual = 0;

  function actualizar() {
    track.style.transform = `translateX(-${actual * 100}%)`;
    $$(".galeria__dot").forEach((d, i) => d.classList.toggle("es-activo", i === actual));
  }
  function irA(i)   { actual = (i + total) % total; actualizar(); }
  function siguiente(){ irA(actual + 1); }
  function anterior(){ irA(actual - 1); }

  $("#galeria-next")?.addEventListener("click", siguiente);
  $("#galeria-prev")?.addEventListener("click", anterior);

  // Deslizar con el dedo (táctil)
  let x0 = null;
  track.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  track.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) { dx < 0 ? siguiente() : anterior(); }
    x0 = null;
  });

  // Avance automático suave (se detiene si el usuario prefiere menos movimiento)
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && total > 1) setInterval(siguiente, 5000);
}

/* --- 5. Confirmar por WhatsApp (botón rápido de la tarjeta) --- */
function armarWhatsAppRapido() {
  const btn = $("#btn-wa-rapido");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const c = window.__cupos || {};
    const msg =
`Hola, confirmo mi asistencia al Baby Shower de ${CONFIG.bebe}.

Asistiremos:
Adultos: ${c.adultos ?? ""}
Niños: ${c.ninos ?? ""}
Nombres: ${c.nombre ?? ""}`;
    window.open(`https://wa.me/${CONFIG.telefonoWA}?text=${encodeURIComponent(msg)}`, "_blank");
  });
}

/* --- 6. Formulario de confirmación --- */
function iniciarFormulario() {
  const form = $("#form-confirmacion");
  if (!form) return;

  const estado = $("#f-estado");   // asistiré / no podré
  const camposAsistencia = $("#campos-asistencia");

  // Mostrar u ocultar los campos según la respuesta
  form.querySelectorAll('input[name="asistencia"]').forEach((r) => {
    r.addEventListener("change", () => {
      const asiste = form.querySelector('input[name="asistencia"]:checked')?.value === "si";
      camposAsistencia.style.display = asiste ? "" : "none";
    });
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const asiste  = form.querySelector('input[name="asistencia"]:checked')?.value === "si";
    const nombre  = $("#f-nombre").value.trim();
    const adultos = $("#f-adultos").value || "0";
    const ninos   = $("#f-ninos").value || "0";
    const nombres = $("#f-nombres").value.trim();
    const obs     = $("#f-obs").value.trim();

    if (!nombre) { $("#f-nombre").focus(); return; }

    // Construir el mensaje de WhatsApp
    let msg;
    if (asiste) {
      msg =
`Hola, confirmo mi asistencia al Baby Shower de ${CONFIG.bebe}.

A nombre de: ${nombre}
Asistiremos:
Adultos: ${adultos}
Niños: ${ninos}
Nombres: ${nombres || "(por indicar)"}` +
(obs ? `\nObservaciones: ${obs}` : "");
    } else {
      msg =
`Hola, lamento avisar que no podré asistir al Baby Shower de ${CONFIG.bebe}.

A nombre de: ${nombre}` +
(obs ? `\nObservaciones: ${obs}` : "");
    }

    // (Opcional) Guardar también en Google Sheets — ver instrucciones abajo.
    guardarEnGoogleSheets({ asiste, nombre, adultos, ninos, nombres, obs });

    // Abrir WhatsApp con el mensaje listo
    window.open(`https://wa.me/${CONFIG.telefonoWA}?text=${encodeURIComponent(msg)}`, "_blank");

    // Mensaje de agradecimiento en pantalla
    const gracias = $("#form-gracias");
    if (gracias) { gracias.style.display = "block"; gracias.scrollIntoView({ behavior: "smooth", block: "center" }); }
  });
}

/* ----------------------------------------------------------------------------
   GUARDAR EN GOOGLE SHEETS (opcional)
   ----------------------------------------------------------------------------
   Pasos:
   1) Crea una hoja de cálculo en Google Sheets.
   2) Menú Extensiones ▸ Apps Script, y pega un código como este:

        function doPost(e) {
          const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Confirmaciones");
          const d = JSON.parse(e.postData.contents);
          hoja.appendRow([new Date(), d.asiste ? "Sí" : "No", d.nombre, d.adultos, d.ninos, d.nombres, d.obs]);
          return ContentService.createTextOutput(JSON.stringify({ ok: true }))
                               .setMimeType(ContentService.MimeType.JSON);
        }

   3) Implementar ▸ Implementación nueva ▸ Aplicación web ▸ acceso "Cualquier usuario".
   4) Copia la URL que te da y pégala arriba en CONFIG.googleSheetsURL.
   -------------------------------------------------------------------------- */
function guardarEnGoogleSheets(datos) {
  if (!CONFIG.googleSheetsURL) return;   // desactivado si no hay URL
  try {
    fetch(CONFIG.googleSheetsURL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos)
    });
  } catch (err) {
    console.warn("No se pudo guardar en Google Sheets:", err);
  }
}

/* --- 7. Animaciones al hacer scroll (aparición suave) --- */
function iniciarRevelados() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const items = $$(".revelar");
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("es-visible"));
    return;
  }
  const obs = new IntersectionObserver((entradas) => {
    entradas.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("es-visible"); obs.unobserve(en.target); }
    });
  }, { threshold: 0.14 });
  items.forEach((el) => obs.observe(el));
}

/* --- 8. Parallax muy ligero en el encabezado --- */
function iniciarParallax() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;
  const capas = $$("[data-parallax]");
  if (!capas.length) return;
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    capas.forEach((c) => {
      const v = parseFloat(c.dataset.parallax) || 0.2;
      c.style.transform = `translateY(${y * v}px)`;
    });
  }, { passive: true });
}

/* --- Arranque --- */
document.addEventListener("DOMContentLoaded", async () => {
  const invitado = await cargarInvitado();
  poblarContenido(invitado);
  iniciarCuentaRegresiva();
  iniciarGaleria();
  armarWhatsAppRapido();
  iniciarFormulario();
  iniciarRevelados();
  iniciarParallax();
});

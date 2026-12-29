// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// Mobile menu
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Project filters
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    projectCards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.style.display = match ? '' : 'none';
    });
  });
});

// Scroll animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(
  '.project-card, .service-card, .team-card, .step, .about-text, .contact-info'
).forEach(el => {
  el.classList.add('fade-up');
  observer.observe(el);
});

// Contact form — envía por email (Formspree) Y abre WhatsApp
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const nombre   = document.getElementById('nombre').value.trim();
  const email    = document.getElementById('email').value.trim();
  const telefono = document.getElementById('telefono').value.trim();
  const servicio = document.getElementById('servicio').value.trim();
  const mensaje  = document.getElementById('mensaje').value.trim();

  // 1. Enviar al correo vía Formspree
  const fd = new FormData();
  fd.append('nombre', nombre);
  fd.append('email', email);
  fd.append('telefono', telefono);
  fd.append('servicio', servicio);
  fd.append('mensaje', mensaje);
  fd.append('_replyto', email);
  fetch('https://formspree.io/f/xredaypb', {
    method: 'POST',
    headers: { 'Accept': 'application/json' },
    body: fd
  });

  // 2. Abrir WhatsApp con el mensaje
  const texto =
    `Hola Fernando, te escribo desde tu web FGF Arquitectura.\n\n` +
    `*Nombre:* ${nombre}\n` +
    `*Email:* ${email}\n` +
    (telefono ? `*Teléfono:* ${telefono}\n` : '') +
    (servicio ? `*Proyecto:* ${servicio}\n` : '') +
    `\n*Consulta:*\n${mensaje}`;

  window.open('https://wa.me/5493516113457?text=' + encodeURIComponent(texto), '_blank');

  this.reset();
  const success = document.getElementById('formSuccess');
  success.classList.remove('hidden');
  setTimeout(() => success.classList.add('hidden'), 6000);
});

// ─────────────────────────────────────────────────────────────────────────────
// GALERÍAS DE PROYECTOS
// Para agregar/cambiar imágenes en cualquier proyecto:
//   1. Copiá el archivo a la carpeta  img/CARPETA-DEL-PROYECTO/
//   2. Agregá una línea:  { type: 'img', src: 'img/CARPETA/nombre.jpg', caption: 'Texto pie de foto' },
//   3. Para reemplazar la portada del card, editá el <img src="..."> en index.html
//   4. El PRIMER elemento de cada galería es la primera foto que se ve al abrir
// ─────────────────────────────────────────────────────────────────────────────
// Gallery modal
const galleries = {
  // ── Complejo Lomas Padel · Alta Gracia ───────────────────────────────
  // Carpeta: img/lomas-padel/ + video/lomas-padel/   |   Portada: index.html → data-gallery="LOMASPADEL"
  LOMASPADEL: [
    { type: 'img', src: 'img/lomas-padel/01_esquina.jpg', caption: 'Complejo Lomas Padel — Esquina y acceso · Alta Gracia, 2026' },
    { type: 'video', src: 'video/lomas-padel/recorrido.mp4', caption: 'Complejo Lomas Padel — Recorrido animado del exterior al interior · Alta Gracia, 2026' },
    { type: 'img', src: 'img/lomas-padel/02_frente.jpg', caption: 'Complejo Lomas Padel — Frente sobre la calle · Alta Gracia, 2026' },
    { type: 'img', src: 'img/lomas-padel/06_aerea.jpg', caption: 'Complejo Lomas Padel — Vista aérea · Alta Gracia, 2026' },
    { type: 'img', src: 'img/lomas-padel/03_piel_perforada.jpg', caption: 'Complejo Lomas Padel — Piel de chapa perforada y vidrio · Alta Gracia, 2026' },
    { type: 'img', src: 'img/lomas-padel/05_interior_canchas.jpg', caption: 'Complejo Lomas Padel — Interior de las canchas · Alta Gracia, 2026' },
    { type: 'img', src: 'img/lomas-padel/04_primer_nivel.jpg', caption: 'Complejo Lomas Padel — Canchas vistas desde el primer nivel · Alta Gracia, 2026' },
    { type: 'img', src: 'img/lomas-padel/tecnico-01.jpg', caption: 'Complejo Lomas Padel — Estructura de acero · 11 pórticos con cabriadas de 25 m de luz, cada 4,75 m' },
    { type: 'img', src: 'img/lomas-padel/tecnico-02.jpg', caption: 'Complejo Lomas Padel — Planta baja · Cuatro canchas bajo una sola cubierta y el bloque de acceso y servicios' },
    { type: 'img', src: 'img/lomas-padel/tecnico-03.jpg', caption: 'Complejo Lomas Padel — Primer nivel +3,90 · Un nivel que mira a las canchas a través del vidrio' },
    { type: 'img', src: 'img/lomas-padel/tecnico-04.jpg', caption: 'Complejo Lomas Padel — Corte transversal · Cabriadas Pratt de 25 m y 2 m de canto, a dos aguas' },
    { type: 'img', src: 'img/lomas-padel/tecnico-05.jpg', caption: 'Complejo Lomas Padel — Detalle del reticulado de la cabriada' },
    { type: 'img', src: 'img/lomas-padel/tecnico-06.jpg', caption: 'Complejo Lomas Padel — Modelo BIM en Revit · Base de cada imagen del proyecto' },
  ],
  // ── Prototipo de peaje automático · Córdoba (cliente: Elías Bisio) ──────
  // Carpeta: img/peaje/ + video/peaje/   |   Portada: index.html → data-gallery="PEAJE"
  PEAJE: [
    { type: 'img', src: 'img/peaje/render-01.jpg', caption: 'Prototipo de peaje automático — Vista aérea de la estación · Córdoba, 2026' },
    { type: 'video', src: 'video/peaje/recorrido.mp4', caption: 'Prototipo de peaje automático — Animación de las cuatro formas de pago: TAG, patente, tarjeta y QR · Córdoba, 2026' },
    { type: 'img', src: 'img/peaje/render-02.jpg', caption: 'Prototipo de peaje automático — Llegada a la estación · Carriles con barrera y semáforo · Córdoba, 2026' },
    { type: 'img', src: 'img/peaje/render-03.jpg', caption: 'Prototipo de peaje automático — TAG · La antena lee el sticker del parabrisas y la barrera se abre sin detenerse' },
    { type: 'img', src: 'img/peaje/render-04.jpg', caption: 'Prototipo de peaje automático — Lectura de patente · La cámara OCR identifica el vehículo' },
    { type: 'img', src: 'img/peaje/render-05.jpg', caption: 'Prototipo de peaje automático — Código QR · El conductor paga desde el celular' },
    { type: 'img', src: 'img/peaje/render-06.jpg', caption: 'Prototipo de peaje automático — Tótem de pago · Tarjeta sin contacto para vehículos no registrados' },
    { type: 'img', src: 'img/peaje/render-07.jpg', caption: 'Prototipo de peaje automático — Camión · Tótem a la altura de la cabina' },
    { type: 'img', src: 'img/peaje/render-08.jpg', caption: 'Prototipo de peaje automático — Salida del camión con la barrera abierta · Córdoba, 2026' },
  ],
  // ── IMADEA · Templo evangélico · Barrio La Perla, Alta Gracia ──────────
  // Carpeta: img/imadea/ + video/imadea/   |   Portada: index.html → data-gallery="IMADEA"
  IMADEA: [
    { type: 'img', src: 'img/imadea/render-01.jpg', caption: 'Templo IMADEA — Atrio · Recepción de la congregación al anochecer · Alta Gracia, 2026' },
    { type: 'video', src: 'video/imadea/recorrido.mp4', caption: 'Templo IMADEA — Recorrido animado del templo, las salas y el sector pastoral · Alta Gracia, 2026' },
    { type: 'img', src: 'img/imadea/render-02.jpg', caption: 'Templo IMADEA — Fachada · Bloque visto, listones de madera y logo de la iglesia · Alta Gracia, 2026' },
    { type: 'img', src: 'img/imadea/render-03.jpg', caption: 'Templo IMADEA — Santuario · La predicación · Cielorraso de listones con garganta de luz · Alta Gracia, 2026' },
    { type: 'img', src: 'img/imadea/render-04.jpg', caption: 'Templo IMADEA — Santuario desde el altar · Alabanza con la congregación · Alta Gracia, 2026' },
    { type: 'img', src: 'img/imadea/render-05.jpg', caption: 'Templo IMADEA — Galería de acceso a salas · Uso fuera del horario de culto · Alta Gracia, 2026' },
    { type: 'img', src: 'img/imadea/render-06.jpg', caption: 'Templo IMADEA — Sala de oración y estudio bíblico · Biblioteca y reuniones · Alta Gracia, 2026' },
    { type: 'img', src: 'img/imadea/render-07.jpg', caption: 'Templo IMADEA — Patio de comunión · Encuentro de la congregación bajo la casa pastoral · Alta Gracia, 2026' },
    { type: 'img', src: 'img/imadea/render-08.jpg', caption: 'Templo IMADEA — Galería pastoral · Acceso a la cochera y la casa pastoral · Alta Gracia, 2026' },
    { type: 'img', src: 'img/imadea/render-09.jpg', caption: 'Templo IMADEA — Secretaría de la iglesia · Alta Gracia, 2026' },
    { type: 'img', src: 'img/imadea/render-10.jpg', caption: 'Templo IMADEA — Oficina pastoral · Reuniones y consejería · Alta Gracia, 2026' },
    { type: 'img', src: 'img/imadea/tecnico-01.jpg', caption: 'Templo IMADEA — Axonometría del modelo BIM · Atrio, nave y bloque de apoyo' },
    { type: 'img', src: 'img/imadea/tecnico-02.jpg', caption: 'Templo IMADEA — Planta baja · Atrio, santuario para ≈ 64 personas, sector pastoral, salas y patio de comunión' },
    { type: 'img', src: 'img/imadea/tecnico-03.jpg', caption: 'Templo IMADEA — Planta alta · Casa pastoral con balcón al patio y patio interno' },
    { type: 'img', src: 'img/imadea/tecnico-04.jpg', caption: 'Templo IMADEA — Corte transversal · Cabriadas de tubo sobre la nave, 4,00 m libres' },
    { type: 'img', src: 'img/imadea/tecnico-05.jpg', caption: 'Templo IMADEA — Corte longitudinal · Atrio, nave en doble altura y bloque de apoyo con la vivienda arriba' },
    { type: 'img', src: 'img/imadea/tecnico-06.jpg', caption: 'Templo IMADEA — Fachada principal · Bloque visto con el nombre de la iglesia y el logo en relieve' },
  ],

  // ── A-498 · Armenia 498 · Córdoba ─────────────────────────────────────────
  // Carpeta: img/A-498/   |   Portada: index.html → data-gallery="A498"
  A498: [
    { type: 'video', src: 'video/A-498/interactivo-1-entender.mp4', poster: 'img/A-498/interactivo-1-entender.jpg', caption: 'Armenia 498 — Recorrido interactivo · Entender el proyecto: conjunto, fichas de cada unidad y planta en 3D · Unreal Engine 5' },
    { type: 'video', src: 'video/A-498/interactivo-2-elegir.mp4', poster: 'img/A-498/interactivo-2-elegir.jpg', caption: 'Armenia 498 — Recorrido interactivo · El cliente elige materiales y terminaciones en vivo · Unreal Engine 5' },
    { type: 'video', src: 'video/A-498/interactivo-3-vivir.mp4', poster: 'img/A-498/interactivo-3-vivir.jpg', caption: 'Armenia 498 — Recorrido interactivo · Vivirla antes de construirla: ambientes, iluminación y galería · Unreal Engine 5' },
    { type: 'img',   src: 'img/A-498/render-03.jpg',   caption: 'Armenia 498 — Fachada principal · Hormigón visto y ladrillo · Alta Gracia, 2026' },
    { type: 'video', src: 'video/A-498/secuencia-01.mp4', caption: 'Armenia 498 — Secuencia animada · Recorrido del conjunto · Alta Gracia, 2026' },
    { type: 'img',   src: 'img/A-498/maqueta-01.jpg',   caption: 'Armenia 498 — Maqueta de estudio · Conjunto modular de 4 dúplex · Alta Gracia, 2026' },
    { type: 'img',   src: 'img/A-498/lamina-diseno.jpg', caption: 'Armenia 498 — Lámina conceptual · Planta, Sección, Axonométrico y Materialidad · Alta Gracia, 2026' },
    { type: 'img',   src: 'img/A-498/obra-03.jpg',      etapa: 'Mayo 2026 · Fundaciones y platea', caption: 'Armenia 498 — Losa de fundación · Armadura en ejecución · Alta Gracia, 2026' },
    { type: 'img',   src: 'img/A-498/obra-04.jpg',      etapa: 'Mayo 2026 · Fundaciones y platea', caption: 'Armenia 498 — Inicio de obra · Fundaciones y replanteo · Alta Gracia, 2026' },
    { type: 'img',   src: 'img/A-498/obra-05.jpg',      etapa: 'Mayo 2026 · Fundaciones y platea', caption: 'Armenia 498 — Platea · Armadura y arranque de columnas · Mayo 2026' },
    { type: 'img',   src: 'img/A-498/obra-06.jpg',      etapa: 'Mayo 2026 · Fundaciones y platea', caption: 'Armenia 498 — Platea · Vista general antes del llenado · Mayo 2026' },
    { type: 'img',   src: 'img/A-498/obra-07.jpg',      etapa: 'Septiembre 2026 · Estructura y mampostería', caption: 'Armenia 498 — Avance de obra · Conjunto de unidades en mampostería · Septiembre 2026' },
    { type: 'img',   src: 'img/A-498/obra-08.jpg',      etapa: 'Septiembre 2026 · Estructura y mampostería', caption: 'Armenia 498 — Estructura de hormigón y mampostería de ladrillo · Septiembre 2026' },
    { type: 'img',   src: 'img/A-498/obra-09.jpg',      etapa: 'Septiembre 2026 · Estructura y mampostería', caption: 'Armenia 498 — Frente de unidad · Columnas, vigas y cerramientos · Septiembre 2026' },
    { type: 'img',   src: 'img/A-498/obra-10.jpg',      etapa: 'Septiembre 2026 · Estructura y mampostería', caption: 'Armenia 498 — Primera losa · Viguetas y bloques · Septiembre 2026' },
    { type: 'img',   src: 'img/A-498/obra-11.jpg',      etapa: 'Septiembre 2026 · Estructura y mampostería', caption: 'Armenia 498 — Vista desde planta alta · Septiembre 2026' },
    { type: 'img',   src: 'img/A-498/obra-12.jpg',      etapa: 'Diciembre 2026 · Revoque grueso e instalaciones', caption: 'Armenia 498 — Unidad terminada en obra gris · Revoque grueso exterior completo' },
    { type: 'img',   src: 'img/A-498/obra-13.jpg',      etapa: 'Diciembre 2026 · Revoque grueso e instalaciones', caption: 'Armenia 498 — Volumen de planta alta en voladizo · Revoque grueso exterior' },
    { type: 'img',   src: 'img/A-498/obra-14.jpg',      etapa: 'Diciembre 2026 · Revoque grueso e instalaciones', caption: 'Armenia 498 — Vista lateral del conjunto · Revoque grueso terminado' },
    { type: 'img',   src: 'img/A-498/obra-15.jpg',      etapa: 'Diciembre 2026 · Revoque grueso e instalaciones', caption: 'Armenia 498 — Conjunto de unidades desde el fondo · Revoque grueso exterior' },
    { type: 'img',   src: 'img/A-498/obra-16.jpg',      etapa: 'Diciembre 2026 · Revoque grueso e instalaciones', caption: 'Armenia 498 — Frente sobre calle Armenia · Avance general' },
    { type: 'img',   src: 'img/A-498/obra-17.jpg',      etapa: 'Diciembre 2026 · Revoque grueso e instalaciones', caption: 'Armenia 498 — Baño · Desagües cloacales y ventilaciones en ejecución' },
    { type: 'img',   src: 'img/A-498/obra-18.jpg',      etapa: 'Diciembre 2026 · Revoque grueso e instalaciones', caption: 'Armenia 498 — Baño · Cañerías de agua embutidas y bajada cloacal' },
    { type: 'img',   src: 'img/A-498/obra-19.jpg',      etapa: 'Diciembre 2026 · Revoque grueso e instalaciones', caption: 'Armenia 498 — Instalación cloacal · Ramales y ventilación en contrapiso' },
    { type: 'img',   src: 'img/A-498/obra-20.jpg',      etapa: 'Diciembre 2026 · Revoque grueso e instalaciones', caption: 'Armenia 498 — Circulación interior · Revoque grueso y cielorrasos terminados' },
    { type: 'img',   src: 'img/A-498/obra-21.jpg',      etapa: 'Diciembre 2026 · Revoque grueso e instalaciones', caption: 'Armenia 498 — Interior planta baja · Comienzo de instalaciones sanitarias' },
    { type: 'video', src: 'video/A-498/anim-01.mp4',    caption: 'Armenia 498 — Animación · Recorrido exterior 01' },
    { type: 'video', src: 'video/A-498/anim-02.mp4',    caption: 'Armenia 498 — Animación · Recorrido exterior 02' },
    { type: 'video', src: 'video/A-498/anim-03.mp4',    caption: 'Armenia 498 — Animación · Recorrido exterior 03' },
    { type: 'video', src: 'video/A-498/seq-7.mp4',      caption: 'Armenia 498 — Secuencia · Vista del conjunto' },
  ],
  // ── SALDANA · Causana · Córdoba ───────────────────────────────────────────
  // Carpeta: img/saldana/
  // Para agregar renders:  render-01.jpg, render-02.jpg ...
  // Para agregar fotos de obra: obra-01.jpg, obra-02.jpg ...
  // Nota: ext-galeria-01.jpg pertenece a La Arbolada → guardada en img/_pendiente/arbolada/
  SALDANA: [
    // ── RENDERS ──
    { type: 'img',   src: 'img/saldana/render-01.jpg',       caption: 'Causana — Fachada principal · Acceso peatonal y vehicular · Barrio Causana, Córdoba' },
    { type: 'img',   src: 'img/saldana/render-02.jpg',       caption: 'Causana — Vista lateral · Cochera y galería al atardecer' },
    { type: 'img',   src: 'img/saldana/render-03.jpg',       caption: 'Causana — Vista posterior · Piscina, pérgola y jardín al atardecer' },
    // ── FOTOS EXISTENTES ──
    { type: 'img',   src: 'img/saldana/ext-01.jpg',          caption: 'Causana — Vista exterior · Barrio Causana, Córdoba' },
    { type: 'img',   src: 'img/saldana/ext-03.jpg',          caption: 'Causana — Exterior lateral izquierdo' },
    { type: 'img',   src: 'img/saldana/ext-04.jpg',          caption: 'Causana — Perspectiva posterior' },
    { type: 'img',   src: 'img/saldana/ext-05.jpg',          caption: 'Causana — Fachada acceso vehicular' },
    { type: 'img',   src: 'img/saldana/ext-06.jpg',          caption: 'Causana — Vista acceso peatonal y jardín' },
    // ── LÁMINA / PLANOS ──
    { type: 'img',   src: 'img/saldana/lamina-diseno.jpg',   caption: 'Causana — Lámina · Planta, Sección, Axonométrico y Evolución Volumétrica · Materiales y Techo Plano' },
    { type: 'img',   src: 'img/saldana/plano-municipal.jpg', caption: 'Causana — Plano Municipal · MUNICIPAL CAUSANA · Remodelación 250 m²' },
  ],
  // ── TOURING · N-90 Casa Touring · Alta Gracia ────────────────────────────
  // Carpeta: img/touring/
  TOURING: [
    // ── VIDEOS ──
    { type: 'video', src: 'video/touring/vizmaker-03.mp4', caption: 'N-90 Casa Touring — Visualización animada · Recorrido interior' },
    // ── MAQUETA ──
    { type: 'img', src: 'img/touring/maqueta-01.jpg', caption: 'N-90 Casa Touring — Maqueta · Piscina, deck y cochera · Alta Gracia' },
    // ── RENDERS EXTERIORES ──
    { type: 'img', src: 'img/touring/render-ext-04.jpg', caption: 'N-90 Casa Touring — Vista posterior · Piscina y deck · Alta Gracia' },
    { type: 'img', src: 'img/touring/render-ext-05.jpg', caption: 'N-90 Casa Touring — Acceso vehicular · Cochera cubierta · Alta Gracia' },
    { type: 'img', src: 'img/touring/render-ext-01.jpg', caption: 'N-90 Casa Touring — Vista nocturna · Piscina iluminada' },
    { type: 'img', src: 'img/touring/render-ext-02.jpg', caption: 'N-90 Casa Touring — Vista posterior · Entorno nevado' },
    { type: 'img', src: 'img/touring/render-ext-03.jpg', caption: 'N-90 Casa Touring — Fachada principal · Cochera con nieve' },
    // ── INTERIORES ──
    { type: 'img', src: 'img/touring/final-01.jpg',      caption: 'N-90 Casa Touring — Estar-comedor con vista a piscina · Alta Gracia' },
    { type: 'img', src: 'img/touring/int-new-01.jpg',    caption: 'N-90 Casa Touring — Escritorio · Biblioteca y home office · Alta Gracia' },
    { type: 'img', src: 'img/touring/int-new-02.jpg',    caption: 'N-90 Casa Touring — Escritorio nocturno · Iluminación artificial · Alta Gracia' },
    { type: 'img', src: 'img/touring/int-new-03.jpg',    caption: 'N-90 Casa Touring — Comedor · Diseño de interiores · Alta Gracia' },
    { type: 'img', src: 'img/touring/render-new-01.jpg', caption: 'N-90 Casa Touring — Comedor · Diseño de interiores · Alta Gracia' },
    { type: 'img', src: 'img/touring/render-new-02.jpg', caption: 'N-90 Casa Touring — Estudio · Home office integrado · Alta Gracia' },
    { type: 'img', src: 'img/touring/render-new-03.jpg', caption: 'N-90 Casa Touring — Cocina integrada · Mesada continua · Alta Gracia' },
    // ── OBRA ──
    { type: 'img', src: 'img/touring/obra-new-01.jpg', caption: 'N-90 Casa Touring — Avance de obra · Vista general fachada posterior · Alta Gracia' },
    { type: 'img', src: 'img/touring/obra-new-02.jpg', caption: 'N-90 Casa Touring — Avance de obra · Cochera metálica · Estructura cubierta' },
    { type: 'img', src: 'img/touring/obra-new-03.jpg', caption: 'N-90 Casa Touring — Avance de obra · Fachada principal · Encofrado y andamios' },
    { type: 'img', src: 'img/touring/obra-new-04.jpg', caption: 'N-90 Casa Touring — Avance de obra · Colocación de carpintería · Alta Gracia' },
    { type: 'img', src: 'img/touring/obra-new-05.jpg', caption: 'N-90 Casa Touring — Avance de obra · Interior planta baja · Terminaciones' },
    { type: 'img', src: 'img/touring/terminaciones-01.jpg', caption: 'N-90 Casa Touring — Terminaciones · Ducha con revestimiento travertino · Alta Gracia' },
    { type: 'img', src: 'img/touring/terminaciones-02.jpg', caption: 'N-90 Casa Touring — Terminaciones · Baño con vanitory y espejo · Alta Gracia' },
    { type: 'img', src: 'img/touring/terminaciones-03.jpg', caption: 'N-90 Casa Touring — Terminaciones · Cocina completa con mesada de granito · Alta Gracia' },
    { type: 'img', src: 'img/touring/terminaciones-04.jpg', caption: 'N-90 Casa Touring — Terminaciones · Baño en suite · Mesada travertino y griferías Roca' },
    { type: 'img', src: 'img/touring/terminaciones-05.jpg', caption: 'N-90 Casa Touring — Terminaciones · Vanitory con mesada travertino · Alta Gracia' },
    // ── PLANO ──
    { type: 'img', src: 'img/touring/lamina-diseno.jpg',  caption: 'N-90 Casa Touring — Lámina · Planta, Sección, Evolución de Forma y Materiales' },
    { type: 'img', src: 'img/touring/plano-touring.jpg', caption: 'N-90 Casa Touring — Planta actualizada · Alta Gracia, Barrio Touring' },
  ],
  // ── LAZARO · Housing MM-448 · Alta Gracia ────────────────────────────────
  // Carpeta: img/lazaro/   |   Portada: post-01.jpg
  // Para agregar más posts del mosaico: post-02.jpg, post-03.jpg ...
  // Para agregar más fotos de obra:     obra-09.jpg, obra-10.jpg ...
  LAZARO: [
    { type: 'img', src: 'img/lazaro/post-01.jpg',       caption: 'Housing MM-448 — Obra en curso 2025 · 10 dúplex · Alta Gracia · FGFARQUITECTURA' },
    { type: 'img', src: 'img/lazaro/render-01.jpg',     caption: 'Housing MM-448 — Vista fachada principal · Complejo Residencial 448, Alta Gracia' },
    { type: 'img', src: 'img/lazaro/render-02.jpg',     caption: 'Housing MM-448 — Interior pasaje y cocheras · Conjunto residencial' },
    { type: 'img', src: 'img/lazaro/obra-04.jpg',       caption: 'Housing MM-448 — Fachada principal · Avance de obra' },
    { type: 'img', src: 'img/lazaro/obra-05.jpg',       caption: 'Housing MM-448 — Vista exterior · Dúplex en construcción' },
    { type: 'img', src: 'img/lazaro/obra-06.jpg',       caption: 'Housing MM-448 — Proceso constructivo · Alta Gracia' },
    { type: 'img', src: 'img/lazaro/obra-07.jpg',       caption: 'Housing MM-448 — Detalle de terminaciones' },
    { type: 'img', src: 'img/lazaro/obra-08.jpg',       caption: 'Housing MM-448 — Avance general de obra' },
    { type: 'img', src: 'img/lazaro/obra-01.jpg',       caption: 'Housing MM-448 — Instalaciones de gas en ejecución' },
    { type: 'img', src: 'img/lazaro/obra-02.jpg',       caption: 'Housing MM-448 — Detalle instalaciones' },
    { type: 'img', src: 'img/lazaro/obra-03.jpg',       caption: 'Housing MM-448 — Avance de obra' },
    { type: 'img', src: 'img/lazaro/obra-nueva-01.jpg', caption: 'Housing MM-448 — Fachada en terminaciones · Número 448 · Alta Gracia' },
    { type: 'img', src: 'img/lazaro/lamina-diseno.jpg',  caption: 'Housing MM-448 — Lámina · Planta Nivel, Corte B-B, Axonométrico y Evolución Volumétrica · Materiales' },
    { type: 'img', src: 'img/lazaro/plano-cortes.jpg',  caption: 'Housing MM-448 — Corte A-A y B-B · Plano Municipal 1:100' },
    { type: 'img', src: 'img/lazaro/plano-plantas.jpg', caption: 'Housing MM-448 — Plantas Nivel 1, 2, 3 y Techos · 1:100' },
    { type: 'img', src: 'img/lazaro/plano-web.jpg',     caption: 'Housing MM-448 — Plano Municipal completo' },
  ],
  // ── COSTAAZUL · G-154 Vivienda en Ladera · V. Carlos Paz ─────────────────
  // Carpeta: img/costaazul/
  COSTAAZUL: [
    // ── RENDERS ──
    { type: 'img', src: 'img/costaazul/render-01.jpg', caption: 'G-154 Vivienda en Ladera — Vista posterior · Piscina y deck · Barrio Costa Azul, Villa Carlos Paz' },
    { type: 'img', src: 'img/costaazul/maqueta-01.jpg', caption: 'G-154 Vivienda en Ladera — Maqueta · Barrio Costa Azul, Villa Carlos Paz' },
    { type: 'img', src: 'img/costaazul/render-02.jpg', caption: 'G-154 Vivienda en Ladera — Vista nocturna posterior · Iluminación exterior' },
    { type: 'img', src: 'img/costaazul/render-03.jpg', caption: 'G-154 Vivienda en Ladera — Fachada principal · Acceso vehicular' },
    { type: 'img', src: 'img/costaazul/render-04.jpg', caption: 'G-154 Vivienda en Ladera — Fachada principal nocturna' },
    { type: 'img', src: 'img/costaazul/render-05.jpg', caption: 'G-154 Vivienda en Ladera — Fachada principal · Entorno nevado' },
    { type: 'img', src: 'img/costaazul/render-06.jpg', caption: 'G-154 Vivienda en Ladera — Vista posterior · Invierno con nieve' },
    // ── LÁMINA / PLANOS ──
    { type: 'img', src: 'img/costaazul/lamina-diseno.jpg', caption: 'G-154 Vivienda en Ladera — Lámina · Planta, Sección y Evolución de Forma · Materiales' },
    { type: 'img', src: 'img/costaazul/plano-pb.jpg',      caption: 'G-154 Vivienda en Ladera — Planta Baja' },
    { type: 'img', src: 'img/costaazul/plano-p1.jpg',      caption: 'G-154 Vivienda en Ladera — Planta -1 (semisótano)' },
    { type: 'img', src: 'img/costaazul/plano-p2.jpg',      caption: 'G-154 Vivienda en Ladera — Planta -2' },
  ],
  // ── OMARBDU · Casa Los Cerros 59 · V. Carlos Paz ────────────────────────
  // Carpeta: img/omarbdu/
  // ── OMARBDU · Casa Los Cerros 59 · V. Carlos Paz ────────────────────────
  // Carpeta: img/omarbdu/
  // Para agregar renders propios del proyecto: ext-render-01.jpg, ext-render-02.jpg ...
  OMARBDU: [
    { type: 'video', src: 'video/omarbdu/vizmaker-01.mp4', caption: 'Casa Los Cerros 59 — Visualización animada · Recorrido del proyecto' },
    { type: 'img', src: 'img/omarbdu/ext-dia-05.jpg',   caption: 'Casa Los Cerros 59 — Fachada principal · Villa Carlos Paz, 2017' },
    { type: 'img', src: 'img/omarbdu/int-05.jpg',       caption: 'Casa Los Cerros 59 — Cocina y comedor · Vista panorámica · Mármol verde y nogal' },
    { type: 'img', src: 'img/omarbdu/int-04.jpg',       caption: 'Casa Los Cerros 59 — Biblioteca y sala de estar · Diseño de interiores' },
    { type: 'img', src: 'img/omarbdu/lamina-diseno.jpg', caption: 'Casa Los Cerros 59 — Lámina · Planta Baja, Planta Alta, Sección y Evolución de Forma · Materiales' },
    { type: 'img', src: 'img/omarbdu/plano-pb.jpg',     caption: 'Casa Los Cerros 59 — Planta Baja · Proyecto Municipal' },
    { type: 'img', src: 'img/omarbdu/plano-pa.jpg',     caption: 'Casa Los Cerros 59 — Planta Alta · Proyecto Municipal' },
    { type: 'img', src: 'img/omarbdu/conforme-obra.jpg', caption: 'Casa Los Cerros 59 — Plano Conforme a Obra · 2017' },
  ],
  // ── G133 · Casa en la Montaña · V. Carlos Paz ───────────────────────────
  // Carpeta: img/g133/
  G133: [
    // ── INTERIORES ──
    { type: 'img', src: 'img/g133/int-fam-01.jpg', caption: 'G-133 Casa en la Montaña — Estar · Chimenea y biblioteca · Villa Carlos Paz' },
    { type: 'img', src: 'img/g133/int-fam-02.jpg', caption: 'G-133 Casa en la Montaña — Cocina · Isla central y comedor integrado · Villa Carlos Paz' },
    { type: 'img', src: 'img/g133/int-fam-03.jpg', caption: 'G-133 Casa en la Montaña — Comedor · Cocina abierta y living · Villa Carlos Paz' },
    // ── EXTERIORES ──
    { type: 'img', src: 'img/g133/ext-01.jpg',         caption: 'G-133 Casa en la Montaña — Fachada principal · Barrio La Cuesta, Villa Carlos Paz' },
    { type: 'img', src: 'img/g133/ext-02.jpg',         caption: 'G-133 Casa en la Montaña — Piscina lap y patio lateral' },
    { type: 'img', src: 'img/g133/ext-03.jpg',         caption: 'G-133 Casa en la Montaña — Vista exterior posterior' },
    { type: 'img', src: 'img/g133/ext-04.jpg',         caption: 'G-133 Casa en la Montaña — Fachada lateral' },
    { type: 'img', src: 'img/g133/ext-00.jpg',         caption: 'G-133 Casa en la Montaña — Vista aérea general' },
    { type: 'img', src: 'img/g133/ext-06.jpg',         caption: 'G-133 Casa en la Montaña — Perspectiva calle' },
    { type: 'img', src: 'img/g133/obra-01.jpg',        caption: 'G-133 Casa en la Montaña — Avance de obra · Estructura' },
    { type: 'img', src: 'img/g133/obra-02.jpg',        caption: 'G-133 Casa en la Montaña — Proceso constructivo' },
    { type: 'img', src: 'img/g133/obra-03.jpg',        caption: 'G-133 Casa en la Montaña — Mampostería y terminaciones' },
    { type: 'img', src: 'img/g133/obra-04.jpg',        caption: 'G-133 Casa en la Montaña — Detalle constructivo' },
    { type: 'img', src: 'img/g133/obra-05.jpg',        caption: 'G-133 Casa en la Montaña — Dirección de obra' },
    { type: 'img', src: 'img/g133/obra-06.jpg',        caption: 'G-133 Casa en la Montaña — Instalaciones en ejecución' },
    { type: 'img', src: 'img/g133/plano-subsuelo.jpg', caption: 'G-133 · Planta Sub Suelo — Arquitectura Ejecutiva 1:100' },
    { type: 'img', src: 'img/g133/plano-pb.jpg',       caption: 'G-133 · Planta Baja — Arquitectura Ejecutiva 1:100' },
    { type: 'img', src: 'img/g133/plano-pa.jpg',       caption: 'G-133 · Planta Alta — Arquitectura Ejecutiva 1:100' },
    { type: 'img', src: 'img/g133/lamina-diseno.jpg',  caption: 'G-133 Casa en la Montaña — Lámina · Planta, Sección, Axonométrico y Evolución de Forma · Materiales' },
  ],
  // ── L1336 · Casa L-1336 · Córdoba ───────────────────────────────────────
  // Carpeta: img/l1336/
  L1336: [
    { type: 'img', src: 'img/l1336/frente-01.jpg',    caption: 'Casa L-1336 — Vista exterior fachada principal · Córdoba' },
    { type: 'img', src: 'img/l1336/frente-02.jpg',    caption: 'Casa L-1336 — Fachada con acceso vehicular' },
    { type: 'img', src: 'img/l1336/frente-04.jpg',    caption: 'Casa L-1336 — Alternativa fachada sin reja' },
    { type: 'img', src: 'img/l1336/frente-03.jpg',    caption: 'Casa L-1336 — Vista frontal completa · Opción 02' },
    { type: 'img', src: 'img/l1336/fondo-01.jpg',     caption: 'Casa L-1336 — Patio posterior con piscina y quincho' },
    { type: 'img', src: 'img/l1336/fondo-02.jpg',     caption: 'Casa L-1336 — Vista posterior y jardín' },
    { type: 'img', src: 'img/l1336/axo-01.jpg',       caption: 'Casa L-1336 — Vista axonométrica general' },
    { type: 'img', src: 'img/l1336/axo-02.jpg',       caption: 'Casa L-1336 — Axonométrica posterior' },
    { type: 'img', src: 'img/l1336/plano-arq-p1.jpg', caption: 'Casa L-1336 — Plano Municipal Arquitectura · Calle Lepri' },
    { type: 'img', src: 'img/l1336/plano-op02-p1.jpg', caption: 'Casa L-1336 — Alternativa Op-02 · Plano Municipal' },
  ],
  // ── FRPADREHIJO · F-22 Casa La Cuesta Colorada · La Calera ──────────────
  // Carpeta: img/fr-padre-hijo/
  FRPADREHIJO: [
    { type: 'img', src: 'img/fr-padre-hijo/render-01.jpg',   caption: 'F-22 Casa La Cuesta Colorada — Fachada principal · Vista atardecer · La Calera' },
    { type: 'img', src: 'img/fr-padre-hijo/render-02.jpg',   caption: 'F-22 Casa La Cuesta Colorada — Vista posterior · Piscina y jardín' },
    { type: 'img', src: 'img/fr-padre-hijo/lamina-diseno.jpg', caption: 'F-22 Casa La Cuesta Colorada — Lámina · Plantas, Sección, Axonométrico y Evolución de Forma · Materiales' },
    { type: 'img', src: 'img/fr-padre-hijo/plano-pb.jpg',   caption: 'F-22 Casa La Cuesta Colorada — Planta Baja · 520 m²' },
    { type: 'img', src: 'img/fr-padre-hijo/plano-pa.jpg',   caption: 'F-22 Casa La Cuesta Colorada — Planta Alta' },
    { type: 'img', src: 'img/fr-padre-hijo/plano-ss.jpg',   caption: 'F-22 Casa La Cuesta Colorada — Planta Subsuelo' },
    { type: 'img', src: 'img/fr-padre-hijo/obra-01.jpg',    caption: 'F-22 Casa La Cuesta Colorada — Inicio estructura · 2008' },
    { type: 'img', src: 'img/fr-padre-hijo/obra-02.jpg',    caption: 'F-22 Casa La Cuesta Colorada — Mampostería en ejecución · 2009' },
    { type: 'img', src: 'img/fr-padre-hijo/obra-03.jpg',    caption: 'F-22 Casa La Cuesta Colorada — Avance exterior · Sep 2009' },
    { type: 'img', src: 'img/fr-padre-hijo/obra-04.jpg',    caption: 'F-22 Casa La Cuesta Colorada — Vista panorámica del conjunto' },
    { type: 'img', src: 'img/fr-padre-hijo/obra-05.jpg',    caption: 'F-22 Casa La Cuesta Colorada — Fachada casi terminada · Nov 2009' },
    { type: 'img', src: 'img/fr-padre-hijo/obra-06.jpg',    caption: 'F-22 Casa La Cuesta Colorada — Terminaciones exteriores · 2010' },
    { type: 'img', src: 'img/fr-padre-hijo/obra-07.jpg',    caption: 'F-22 Casa La Cuesta Colorada — Detalle interior en ejecución' },
    { type: 'img', src: 'img/fr-padre-hijo/obra-08.jpg',    caption: 'F-22 Casa La Cuesta Colorada — Ambientes interiores finales' },
    { type: 'img', src: 'img/fr-padre-hijo/obra-09.jpg',    caption: 'F-22 Casa La Cuesta Colorada — Espacios de alta terminación' },
    { type: 'img', src: 'img/fr-padre-hijo/obra-10.jpg',    caption: 'F-22 Casa La Cuesta Colorada — Detalle de materiales nobles' },
  ],
  // ── FRIZOLO · R5-486 Casa Frizolo · Córdoba ─────────────────────────────
  // Carpeta: img/frizolo/
  FRIZOLO: [
    { type: 'img', src: 'img/frizolo/maqueta-01.jpg',  caption: 'R5-486 — Maqueta · Volúmenes y terrazas · Córdoba' },
    { type: 'img', src: 'img/frizolo/lamina-diseno.jpg', caption: 'R5-486 — Lámina · Planta, Sección, Axonométrico y Evolución Volumétrica · Materiales' },
    { type: 'img', src: 'img/frizolo/ext-04.jpg',             caption: 'R5-486 — Vista aérea · Conjunto con jardín · Córdoba' },
    { type: 'img', src: 'img/frizolo/ext-05.jpg',             caption: 'R5-486 Casa Frizolo — Perspectiva exterior · Córdoba' },
    { type: 'img', src: 'img/frizolo/plano-pb.jpg',           caption: 'R5-486 Casa Frizolo — Planta Baja · 250 m²' },
    { type: 'img', src: 'img/frizolo/plano-pa.jpg',           caption: 'R5-486 Casa Frizolo — Planta Alta' },
    { type: 'img', src: 'img/frizolo/fachada-principal.jpg',  caption: 'R5-486 Casa Frizolo — Fachada Principal · Plano Municipal' },
    { type: 'img', src: 'img/frizolo/fachada-laterales.jpg',  caption: 'R5-486 Casa Frizolo — Fachadas Laterales · Plano Municipal' },
    { type: 'img', src: 'img/frizolo/obra-01.jpg',            caption: 'R5-486 Casa Frizolo — Mampostería en ejecución · Córdoba' },
    { type: 'img', src: 'img/frizolo/obra-02.jpg',            caption: 'R5-486 Casa Frizolo — Avance de obra' },
    { type: 'img', src: 'img/frizolo/obra-03.jpg',            caption: 'R5-486 Casa Frizolo — Estructura' },
    { type: 'img', src: 'img/frizolo/obra-04.jpg',            caption: 'R5-486 Casa Frizolo — Proceso constructivo' },
  ],
  // ── HIRVONNEN · H-2003 · Córdoba ────────────────────────────────────────
  // Carpeta: img/hirvonnen/
  HIRVONNEN: [
    { type: 'img', src: 'img/hirvonnen/ext-05.jpg',    caption: 'H-2003 Casa Esquina — Vista exterior fachada principal · Córdoba' },
    { type: 'img', src: 'img/hirvonnen/ext-06.jpg',    caption: 'H-2003 Casa Esquina — Perspectiva general del conjunto' },
    { type: 'img', src: 'img/hirvonnen/lamina-01.jpg', caption: 'H-2003 Casa Esquina — Lámina constructiva · Axonométrica explodida · Sistemas y estructura' },
    { type: 'img', src: 'img/hirvonnen/lamina-02.jpg', caption: 'H-2003 Casa Esquina — Lámina · Planta General, Corte, Axonométrico y Evolución de Forma · Materiales' },
    { type: 'img', src: 'img/hirvonnen/plano-00.jpg',  caption: 'H-2003 Casa Esquina — Plano Municipal · Planta General' },
    { type: 'img', src: 'img/hirvonnen/plano-01.jpg',  caption: 'H-2003 Casa Esquina — Plano Municipal · Cortes y Elevaciones' },
    { type: 'img', src: 'img/hirvonnen/plano-02.jpg',  caption: 'H-2003 Casa Esquina — Plano Municipal · Detalles Constructivos' },
  ],
  // ── JA036 · J-036 Dúplex Moyano · Alta Gracia ───────────────────────────
  // Carpeta: img/ja036/
  JA036: [
    { type: 'img', src: 'img/ja036/post-07.jpg', caption: 'J-036 · Ficha del proyecto — 3 Dúplex · Alta Gracia, Córdoba' },
    { type: 'img', src: 'img/ja036/post-08.jpg', caption: 'J-036 · Vista aérea del conjunto terminado · Alta Gracia' },
    { type: 'img', src: 'img/ja036/post-09.jpg', caption: 'J-036 · Perspectiva aérea · Terraza, pileta y deck' },
    { type: 'img', src: 'img/ja036/post-04.jpg', caption: 'J-036 · Vista exterior · Dúplex 2 · Alta Gracia' },
    { type: 'img', src: 'img/ja036/post-05.jpg', caption: 'J-036 · Fachada y accesos · Dúplex en pendiente' },
    { type: 'img', src: 'img/ja036/post-06.jpg', caption: 'J-036 · Volumetría · Revestimiento en madera y hormigón' },
    { type: 'img', src: 'img/ja036/post-01.jpg', caption: 'J-036 · Vista del conjunto · Barrio privado' },
    { type: 'img', src: 'img/ja036/post-02.jpg', caption: 'J-036 · Perspectiva exterior · Jardín y circulaciones' },
    { type: 'img', src: 'img/ja036/post-03.jpg', caption: 'J-036 · Detalle de fachada · Materiales nobles' },
    { type: 'img', src: 'img/ja036/plano-00.jpg', caption: 'J-036 — Documentación BIM · Nelson Moyano · Alta Gracia' },
  ],
  // ── GUILLE · N-3000 Casa Nazjle · La Bolsa ──────────────────────────────
  // Carpeta: img/guille/
  // Para agregar renders: ext-01.jpg, ext-02.jpg ... (copiar a esta carpeta)
  // Nota: las ext-01..03 anteriores eran de MM-448 → guardadas en img/_pendiente/mm448-guille/
  //        las ext-04..05 anteriores eran de Moyano → guardadas en img/_pendiente/moyano-guille/
  GUILLE: [
    // ── RENDERS ──
    { type: 'img', src: 'img/guille/render-01.jpg', caption: 'N-3000 Casa Nazjle — Fachada nocturna · Cochera iluminada · La Bolsa, Córdoba' },
    { type: 'img', src: 'img/guille/render-02.jpg', caption: 'N-3000 Casa Nazjle — Vista posterior · Piscina y deck · La Bolsa, Córdoba' },
    { type: 'img', src: 'img/guille/render-03.jpg', caption: 'N-3000 Casa Nazjle — Fachada principal · Acceso vehicular · Día' },
    { type: 'img', src: 'img/guille/render-04.jpg', caption: 'N-3000 Casa Nazjle — Vista aérea nocturna · Piscina iluminada' },
    { type: 'img', src: 'img/guille/render-05.jpg', caption: 'N-3000 Casa Nazjle — Fachada nocturna · Iluminación LED y luna' },
    { type: 'img', src: 'img/guille/render-06.jpg', caption: 'N-3000 Casa Nazjle — Vista aérea posterior · Piscina y jardín' },
    // ── LÁMINA / MAQUETA ──
    { type: 'img', src: 'img/guille/lamina-diseno.jpg', caption: 'N-3000 Casa Nazjle — Lámina · Planta, Cortes, Axonométrica explodida y Materiales' },
    { type: 'img', src: 'img/guille/maqueta-01.jpg',    caption: 'N-3000 Casa Nazjle — Maqueta · La Bolsa, Córdoba' },
    // ── FOTOS DE OBRA ──
    { type: 'img', src: 'img/guille/obra-01.jpg',  caption: 'N-3000 Casa Nazjle — Avance de obra · La Bolsa, Córdoba, 2015' },
    { type: 'img', src: 'img/guille/obra-02.jpg',  caption: 'N-3000 Casa Nazjle — Estructura en ejecución · 2015' },
    { type: 'img', src: 'img/guille/obra-03.jpg',  caption: 'N-3000 Casa Nazjle — Proceso constructivo · 2015' },
    { type: 'img', src: 'img/guille/obra-04.jpg',  caption: 'N-3000 Casa Nazjle — Avance exterior · 2015' },
    { type: 'img', src: 'img/guille/obra-05.jpg',  caption: 'N-3000 Casa Nazjle — Terminaciones · 2015' },
    // ── PLANOS ──
    { type: 'img', src: 'img/guille/plano-00.jpg', caption: 'N-3000 Casa Nazjle — Plano Municipal · La Bolsa, Córdoba' },
  ],
  // ── LOSAROMAS · Casa Los Aromas · Valle Escondido ───────────────────────
  // Carpeta: img/los-aromas/
  // ── LOSAROMAS · Casa Los Aromas · Valle Escondido ───────────────────────
  // Carpeta: img/los-aromas/
  // Para agregar renders del proyecto: render-01.jpg, render-02.jpg ...
  // Nota: render-01/02 anteriores eran de F-22 Casa Cuesta Colorada → guardadas en img/_pendiente/cuesta-colorada/
  LOSAROMAS: [
    // ── RENDERS ──
    { type: 'img', src: 'img/los-aromas/render-00.jpg',     caption: 'Casa Los Aromas — Vista exterior · Valle Escondido, Barrio Los Aromas' },
    { type: 'img', src: 'img/los-aromas/maqueta-01.jpg',    caption: 'Casa Los Aromas — Maqueta · Valle Escondido, Barrio Los Aromas' },
    { type: 'img', src: 'img/los-aromas/lamina-diseno.jpg', caption: 'Casa Los Aromas — Lámina · Planta, Sección Longitudinal, Axonometría y Diagramas de Volumetría · Materiales' },
    // ── PLANOS ──
    { type: 'img', src: 'img/los-aromas/plano-pb.jpg',      caption: 'Casa Los Aromas — Planta Baja · 150 m²' },
    { type: 'img', src: 'img/los-aromas/plano-pa.jpg',      caption: 'Casa Los Aromas — Planta Alta' },
    { type: 'img', src: 'img/los-aromas/plano-fachada.jpg', caption: 'Casa Los Aromas — Fachada Principal · Plano Municipal' },
    // ── FOTOS DE OBRA ──
    { type: 'img', src: 'img/los-aromas/obra-01.jpg',       caption: 'Casa Los Aromas — Inicio de obra · Oct 2008' },
    { type: 'img', src: 'img/los-aromas/obra-02.jpg',       caption: 'Casa Los Aromas — Mampostería en ejecución · Nov 2008' },
    { type: 'img', src: 'img/los-aromas/obra-03.jpg',       caption: 'Casa Los Aromas — Avance de obra · Ene 2009' },
    { type: 'img', src: 'img/los-aromas/obra-04.jpg',       caption: 'Casa Los Aromas — Avance exterior · Ago 2009' },
    { type: 'img', src: 'img/los-aromas/obra-05.jpg',       caption: 'Casa Los Aromas — Terminaciones interiores · Feb 2010' },
  ],
  // ── BIM · Documentación técnica ─────────────────────────────────────────
  // Carpeta: img/bim/ y img/lazaro/ (planos)
  // ── TRAYECTORIA EN OBRA ──────────────────────────────────────────────────
  ERCILIA1: [
    { type: 'img', src: 'img/trayectoria/ercilia1/ercilia1-23.jpg', caption: '1 · Ercilia I — Fachada terminada · Bedoya 120, Alta Córdoba · 2003 · PB+6 pisos' },
    { type: 'img', src: 'img/trayectoria/ercilia1/ercilia1-01.jpg', caption: '2 · Cimientos — Excavación y preparación del terreno' },
    { type: 'img', src: 'img/trayectoria/ercilia1/ercilia1-02.jpg', caption: '3 · Estructura — Inicio de columnas y losas' },
    { type: 'img', src: 'img/trayectoria/ercilia1/ercilia1-03.jpg', caption: '4 · Estructura — Avance de armaduras y encofrado' },
    { type: 'img', src: 'img/trayectoria/ercilia1/ercilia1-04.jpg', caption: '5 · Estructura — Progreso en múltiples niveles' },
    { type: 'img', src: 'img/trayectoria/ercilia1/ercilia1-05.jpg', caption: '6 · Mampostería — Inicio de albañilería y cerramientos' },
    { type: 'img', src: 'img/trayectoria/ercilia1/ercilia1-06.jpg', caption: '7 · Mampostería — Levantamiento de muros en avance' },
    { type: 'img', src: 'img/trayectoria/ercilia1/ercilia1-07.jpg', caption: '8 · Mampostería — Cerramiento de fachada' },
    { type: 'img', src: 'img/trayectoria/ercilia1/ercilia1-08.jpg', caption: '9 · Instalaciones — Pasadas de agua, gas y electricidad' },
    { type: 'img', src: 'img/trayectoria/ercilia1/ercilia1-09.jpg', caption: '10 · Instalaciones — Conexión y pruebas de redes' },
    { type: 'img', src: 'img/trayectoria/ercilia1/ercilia1-10.jpg', caption: '11 · Terminaciones — Revoques y preparación de superficies' },
    { type: 'img', src: 'img/trayectoria/ercilia1/ercilia1-11.jpg', caption: '12 · Terminaciones — Pintura de interiores y fachadas' },
    { type: 'img', src: 'img/trayectoria/ercilia1/ercilia1-12.jpg', caption: '13 · Terminaciones — Detalles de espacios comunes' },
    { type: 'img', src: 'img/trayectoria/ercilia1/ercilia1-13.jpg', caption: '14 · Acabados — Herrería y cerrajería' },
    { type: 'img', src: 'img/trayectoria/ercilia1/ercilia1-14.jpg', caption: '15 · Acabados — Colocación de pisos' },
    { type: 'img', src: 'img/trayectoria/ercilia1/ercilia1-15.jpg', caption: '16 · Acabados — Puertas interiores y marcos' },
    { type: 'img', src: 'img/trayectoria/ercilia1/ercilia1-16.jpg', caption: '17 · Acabados — Revestimientos y mosaicos' },
    { type: 'img', src: 'img/trayectoria/ercilia1/ercilia1-17.jpg', caption: '18 · Acabados — Fase final de terminaciones' },
    { type: 'img', src: 'img/trayectoria/ercilia1/ercilia1-18.jpg', caption: '19 · Conclusión — Detalles finales y limpieza' },
    { type: 'img', src: 'img/trayectoria/ercilia1/ercilia1-19.jpg', caption: '20 · Conclusión — Inspección de acabados' },
    { type: 'img', src: 'img/trayectoria/ercilia1/ercilia1-20.jpg', caption: '21 · Conclusión — Tareas finales' },
    { type: 'img', src: 'img/trayectoria/ercilia1/ercilia1-21.jpg', caption: '22 · Conclusión — Últimos detalles' },
    { type: 'img', src: 'img/trayectoria/ercilia1/ercilia1-22.jpg', caption: '23 · Obra completa — Etapa de entrega' },
    { type: 'img', src: 'img/trayectoria/ercilia1/ercilia1-23.jpg', caption: '24 · Obra terminada — Edificio Ercilia I · 2003' },
  ],

  ERCILIA2: [
    { type: 'img', src: 'img/trayectoria/ercilia2/ercilia2-09.jpg', caption: '1 · Ercilia II — Fachada terminada · Bedoya 118, Alta Córdoba · 2007 · PB+6 pisos' },
    { type: 'img', src: 'img/trayectoria/ercilia2/ercilia2-01.jpg', caption: '2 · Cimientos — Excavación y estructura de fundaciones' },
    { type: 'img', src: 'img/trayectoria/ercilia2/ercilia2-02.jpg', caption: '3 · Estructura — Encofrado de losas y columnas' },
    { type: 'img', src: 'img/trayectoria/ercilia2/ercilia2-03.jpg', caption: '4 · Mampostería — Levantamiento de muros' },
    { type: 'img', src: 'img/trayectoria/ercilia2/ercilia2-04.jpg', caption: '5 · Instalaciones — Pasadas de agua, gas y electricidad' },
    { type: 'img', src: 'img/trayectoria/ercilia2/ercilia2-05.jpg', caption: '6 · Revoques — Aplicación de mortero en fachada' },
    { type: 'img', src: 'img/trayectoria/ercilia2/ercilia2-06.jpg', caption: '7 · Pintura — Acabado de superficies' },
    { type: 'img', src: 'img/trayectoria/ercilia2/ercilia2-07.jpg', caption: '8 · Acabados — Detalles finales y herrería' },
    { type: 'img', src: 'img/trayectoria/ercilia2/ercilia2-08.jpg', caption: '9 · Conclusión — Fachada en etapa final de terminación' },
    { type: 'img', src: 'img/trayectoria/ercilia2/ercilia2-09.jpg', caption: '10 · Obra completada — Edificio Ercilia II · 2007' },
  ],

  IRIS2: [
    { type: 'img', src: 'img/trayectoria/iris2/iris2-31.jpg',     caption: '1 · Iris II — Fachada terminada · Corrientes 430, Córdoba · 2006 · PB+7 pisos' },
    { type: 'img', src: 'img/trayectoria/iris2/iris2-01.jpg',     caption: '2 · Cimientos — Excavación de pozos' },
    { type: 'img', src: 'img/trayectoria/iris2/iris2-02.jpg',     caption: '3 · Cimientos — Preparación del terreno' },
    { type: 'img', src: 'img/trayectoria/iris2/iris2-03.jpg',     caption: '4 · Fundaciones — Vigas riostras' },
    { type: 'img', src: 'img/trayectoria/iris2/iris2-04.jpg',     caption: '5 · Fundaciones — Encofrado y armaduras' },
    { type: 'img', src: 'img/trayectoria/iris2/iris2-05.jpg',     caption: '6 · Estructura — Platea de fundación y tabiques de subsuelo' },
    { type: 'img', src: 'img/trayectoria/iris2/iris2-06.jpg',     caption: '7 · Estructura — Colado de platea' },
    { type: 'img', src: 'img/trayectoria/iris2/iris2-07.jpg',     caption: '8 · Estructura — Encofrado de losas' },
    { type: 'img', src: 'img/trayectoria/iris2/iris2-08.jpg',     caption: '9 · Estructura — Colado de losa nivel 1' },
    { type: 'img', src: 'img/trayectoria/iris2/iris2-09.jpg',     caption: '10 · Estructura — Colado en proceso' },
    { type: 'img', src: 'img/trayectoria/iris2/iris2-10.jpg',     caption: '11 · Estructura — Losas avanzadas' },
    { type: 'img', src: 'img/trayectoria/iris2/iris2-11.jpg',     caption: '12 · Estructura — Desencofrado y estructura libre' },
    { type: 'img', src: 'img/trayectoria/iris2/iris2-12.jpg',     caption: '13 · Estructura — Múltiples niveles en ejecución' },
    { type: 'img', src: 'img/trayectoria/iris2/iris2-13.jpg',     caption: '14 · Estructura — Progreso de pisos superiores' },
    { type: 'img', src: 'img/trayectoria/iris2/iris2-14.jpg',     caption: '15 · Estructura — Estructura casi completada' },
    { type: 'img', src: 'img/trayectoria/iris2/iris2-15.jpg',     caption: '16 · Mampostería — Inicio de cerramientos' },
    { type: 'img', src: 'img/trayectoria/iris2/iris2-16.jpg',     caption: '17 · Mampostería — Levantamiento de muros' },
    { type: 'img', src: 'img/trayectoria/iris2/iris2-17.jpg',     caption: '18 · Mampostería — Avance en múltiples niveles' },
    { type: 'img', src: 'img/trayectoria/iris2/iris2-18.jpg',     caption: '19 · Mampostería — Progreso de cerramientos' },
    { type: 'img', src: 'img/trayectoria/iris2/iris2-19.jpg',     caption: '20 · Instalaciones — Pasadas de agua, gas y electricidad' },
    { type: 'img', src: 'img/trayectoria/iris2/iris2-20.jpg',     caption: '21 · Revoques — Aplicación de mortero en fachada' },
    { type: 'img', src: 'img/trayectoria/iris2/iris2-21.jpg',     caption: '22 · Pintura — Imprimación y acabado de superficies' },
    { type: 'img', src: 'img/trayectoria/iris2/iris2-22.jpg',     caption: '23 · Herrería — Instalación de barandas y detalles' },
    { type: 'img', src: 'img/trayectoria/iris2/iris2-23.jpg',     caption: '24 · Terminaciones — Progreso de fachada' },
    { type: 'img', src: 'img/trayectoria/iris2/iris2-24.jpg',     caption: '25 · Acabados — Fachada avanzada' },
    { type: 'img', src: 'img/trayectoria/iris2/iris2-25.jpg',     caption: '26 · Acabados — Detalles finales de fachada' },
    { type: 'img', src: 'img/trayectoria/iris2/iris2-26.jpg',     caption: '27 · Conclusión — Fachada casi terminada' },
    { type: 'img', src: 'img/trayectoria/iris2/iris2-27.jpg',     caption: '28 · Conclusión — Fachada frente completada' },
    { type: 'img', src: 'img/trayectoria/iris2/iris2-28.jpg',     caption: '29 · Fase final — Tareas de conclusión' },
    { type: 'img', src: 'img/trayectoria/iris2/iris2-29.jpg',     caption: '30 · Fase final — Detalles pendientes' },
    { type: 'img', src: 'img/trayectoria/iris2/iris2-30.jpg',     caption: '31 · Fase final — Últimos acabados' },
    { type: 'img', src: 'img/trayectoria/iris2/iris2-31.jpg',     caption: '32 · Obra completada — Edificio Iris II · 2006' },
  ],

  // ── GERMAN BANDUCCI · LOTEO "DEL TERRENO AL BARRIO" ─────────────────────
  GERMANBANDUCCI: [
    { type: 'img', src: 'img/loteo-germanbanducci/loteo-01.jpg', caption: '1 · Marca — Identidad visual del barrio · "Lomas de la Estancia" · German Banducci, Alta Gracia' },
    { type: 'img', src: 'img/loteo-germanbanducci/loteo-02.jpg', caption: '2 · Marca — Variante de identidad' },
    { type: 'img', src: 'img/loteo-germanbanducci/loteo-masterplan.jpg', caption: '3 · Masterplan — Loteo privado de 50+ manzanas · Distribución del desarrollo' },
    { type: 'img', src: 'img/loteo-germanbanducci/loteo-render-01.jpg', caption: '4 · Visualización — Render aéreo del barrio completo' },
    { type: 'img', src: 'img/loteo-germanbanducci/loteo-render-02.jpg', caption: '5 · Acceso — Render del portón de entrada al barrio' },
    { type: 'img', src: 'img/loteo-germanbanducci/loteo-render-03.jpg', caption: '6 · Perspectiva — Visualización del desarrollo urbano' },
    { type: 'img', src: 'img/loteo-germanbanducci/loteo-ubicacion.png', caption: '7 · Localización — Ubicación satelital en Alta Gracia' },
  ],

  BIM: [
    { type: 'img', src: 'img/bim/plano-inst-109-p1.png', caption: 'INST-109 · Axonométrica red de agua fría y caliente — Armenia 498' },
    { type: 'img', src: 'img/bim/plano-inst-106-p1.png', caption: 'INST-106 · Detalles instalaciones sanitarias — Armenia 498' },
    { type: 'img', src: 'img/lazaro/plano-cortes.jpg',   caption: 'MM-448 · Corte A-A y B-B 1:100 — Housing Lázaro, Alta Gracia' },
    { type: 'img', src: 'img/lazaro/plano-plantas.jpg',  caption: 'MM-448 · Plantas Nivel 1, 2, 3 y Techos — Housing Lázaro, Alta Gracia' },
    { type: 'img', src: 'img/lazaro/plano-web.jpg',      caption: 'MM-448 · Plano Municipal completo — Housing Lázaro, Alta Gracia' },
  ],

  // ── CT-24 · Barrio Portales del Tala · Alta Gracia ──────────────────────
  CT24: [
    { type: 'img', src: 'img/ct-24/portada.jpeg',  caption: 'CT-24 — Fachada principal · Barrio Portales del Tala, Alta Gracia, 2022' },
    { type: 'img', src: 'img/ct-24/render-01.jpg', caption: 'CT-24 — Render exterior · Alta Gracia' },
    { type: 'img', src: 'img/ct-24/render-02.jpg', caption: 'CT-24 — Render fachada · Alta Gracia' },
    { type: 'img', src: 'img/ct-24/render-03.jpg', caption: 'CT-24 — Render fachada nocturna · Alta Gracia' },
    { type: 'img', src: 'img/ct-24/render-04.jpg', caption: 'CT-24 — Render vista posterior · Alta Gracia' },
    { type: 'img', src: 'img/ct-24/render-05.jpg', caption: 'CT-24 — Render fachada nocturna · Carpintería aluminio bronce colonial' },
  ],

  // ── ESTANZUELA · Barrio La Estanzuela · La Calera ───────────────────────
  ESTANZUELA: [
    { type: 'img', src: 'img/estanzuela/portada.png',  caption: 'Estanzuela — Fachada principal · Barrio La Estanzuela, La Calera, 2010' },
    { type: 'img', src: 'img/estanzuela/render-01.png', caption: 'Estanzuela — Render exterior · La Calera' },
    { type: 'img', src: 'img/estanzuela/render-02.png', caption: 'Estanzuela — Render exterior · La Calera' },
  ],

  // ── F-2600 · Barrio San Lorenzo · Ferreyra, Córdoba ─────────────────────
  F2600: [
    { type: 'img', src: 'img/f-2600/portada.png', caption: 'F-2600 — Fachada terminada · Barrio San Lorenzo, Ferreyra, Córdoba, 2006' },
    { type: 'img', src: 'img/f-2600/obra-01.jpg', caption: 'F-2600 — Avance de obra · Ferreyra, Córdoba' },
    { type: 'img', src: 'img/f-2600/obra-02.jpg', caption: 'F-2600 — Avance de obra · Ferreyra, Córdoba' },
    { type: 'img', src: 'img/f-2600/obra-03.jpg', caption: 'F-2600 — Avance de obra · Ferreyra, Córdoba' },
    { type: 'img', src: 'img/f-2600/obra-04.jpg', caption: 'F-2600 — Avance de obra · Ferreyra, Córdoba' },
  ],

  // ── LA ARBOLADA · Barrio La Arbolada · Malagueño ────────────────────────
  LAARBOLADA: [
    { type: 'img', src: 'img/la-arbolada/portada.jpg',  caption: 'La Arbolada — Vista nocturna de fachada · Barrio La Arbolada, Malagueño, 2024' },
    { type: 'img', src: 'img/la-arbolada/render-01.jpg', caption: 'La Arbolada — Vista posterior, galería · Malagueño' },
    { type: 'img', src: 'img/la-arbolada/render-02.jpg', caption: 'La Arbolada — Vista lateral nocturna · Malagueño' },
    { type: 'img', src: 'img/la-arbolada/render-03.jpg', caption: 'La Arbolada — Vista posterior, piscina · Malagueño' },
    { type: 'img', src: 'img/la-arbolada/render-04.jpg', caption: 'La Arbolada — Interior, estar y comedor · Malagueño' },
    { type: 'img', src: 'img/la-arbolada/render-05.jpg', caption: 'La Arbolada — Interior, cocina y estar · Malagueño' },
  ],

  // ── TALLER ESTÉTICO DEL AUTOMOTOR · Barrio San Martín · Villa Carlos Paz ─
  TALLERESTETICO: [
    { type: 'img', src: 'img/taller-estetico/portada.png', caption: 'Taller Estético del Automotor — Render fachada · Barrio San Martín, Villa Carlos Paz, 2016' },
    { type: 'img', src: 'img/taller-estetico/render-01.png', caption: 'Taller Estético del Automotor — Render fachada alternativo · Villa Carlos Paz' },
    { type: 'img', src: 'img/taller-estetico/obra-01.png', caption: 'Taller Estético del Automotor — Avance de obra · Villa Carlos Paz' },
    { type: 'img', src: 'img/taller-estetico/obra-02.png', caption: 'Taller Estético del Automotor — Avance de obra · Villa Carlos Paz' },
    { type: 'img', src: 'img/taller-estetico/obra-03.png', caption: 'Taller Estético del Automotor — Avance de obra · Villa Carlos Paz' },
  ],

  // ── Z-17 · Barrio La Cuesta Colorada · La Calera ────────────────────────
  Z17: [
    { type: 'img', src: 'img/z-17/portada.jpg', caption: 'Z-17 — Render fachada · Barrio La Cuesta Colorada, La Calera, 2008' },
    { type: 'img', src: 'img/z-17/obra-01.jpg', caption: 'Z-17 — Avance de obra · La Calera' },
    { type: 'img', src: 'img/z-17/obra-02.jpg', caption: 'Z-17 — Avance de obra · La Calera' },
    { type: 'img', src: 'img/z-17/obra-03.jpg', caption: 'Z-17 — Avance de obra · La Calera' },
    { type: 'img', src: 'img/z-17/obra-04.jpg', caption: 'Z-17 — Avance de obra · La Calera' },
  ]
};

// ===== VISOR DE OBRA =====
// Pestañas Recorrido / Renders / Técnico / Obra (se arman solas por tipo de archivo),
// ficha del proyecto (tomada de la tarjeta + FICHAS) y salida a la obra siguiente o a WhatsApp.
const FICHAS = {
  PEAJE: { texto: 'Una estación de peaje sin cabinas ni cajeros: cada carril reconoce al vehículo y cobra solo. El auto con TAG pasa sin detenerse; en el siguiente la cámara lee la patente y el conductor paga con QR desde el celular; el vehículo no registrado paga en el tótem con tarjeta, y el camión escanea con el celular el QR que muestra el tótem. Todo se presentó en una animación 3D con las cuatro formas de pago.' },
  IMADEA: { texto: 'Un lote entre medianeras de 16 × 32 m ordenado en tres franjas: el atrio al frente, la nave de culto en doble altura y, al fondo, el bloque de apoyo con salas, sector pastoral y la casa del pastor en planta alta.' },
  LOMASPADEL: { texto: 'Cuatro canchas bajo una sola cubierta: once pórticos de acero con cabriadas de 25 m de luz libre, sin columnas intermedias. Al frente, un bloque de dos niveles con el acceso, los servicios y un primer nivel que mira a las canchas.' },
  A498: { texto: 'Cuatro dúplex que se repiten como módulos de un mismo conjunto, con el hormigón visto y el ladrillo como únicos protagonistas. Proyecto y dirección de obra en BIM: la obra avanza sobre el mismo modelo con el que se diseñó. Con ese modelo se armó un recorrido interactivo en Unreal Engine 5, donde el cliente recorre su dúplex y elige materiales, colores y muebles antes de construir.' },
  COSTAAZUL: { texto: 'Una casa que vuela sobre la ladera: el volumen principal se proyecta en voladizo para ganar vistas, mientras la piscina y el deck se abren al paisaje. Hormigón, madera y piedra resuelven tres niveles que acompañan la pendiente.' },
  OMARBDU: { texto: 'Tres niveles escalonados sobre la ladera, en piedra partida, hormigón y madera. El trabajo abarcó también el diseño interior completo, de la cocina en mármol verde y nogal a la biblioteca, y llegó hasta el plano conforme a obra.' },
  G133: { texto: 'Una casa que se ancla al terreno en lugar de imponerse: lamas verticales, vidrio y hormigón ordenan la fachada, y hacia atrás se abren la piscina lap y el patio. Arquitectura ejecutiva completa y dirección de obra.' },
  JA036: { texto: 'Tres dúplex que acompañan la pendiente en lugar de nivelarla, cada uno con su terraza y con piscina y deck compartidos. Un conjunto de 85 m² por unidad, documentado en BIM.' },
  HIRVONNEN: { texto: 'La esquina se aprovecha como una segunda fachada: volúmenes puros de ladrillo a la vista sobre el lote, rodeados por un jardín perimetral. Documentación municipal completa, con cortes, elevaciones y detalles constructivos.' },
  SALDANA: { texto: 'Una remodelación que transforma una casa existente y la amplía: ambientes integrados, piedra partida y una galería exterior que lleva la vida de la casa hacia la piscina y el jardín.' },
  TOURING: { texto: 'Una casa de materialidad cálida organizada alrededor de la piscina y el deck, con el diseño interior resuelto de punta a punta: estar-comedor, cocina, escritorio y baños. Seguida desde el proyecto hasta las terminaciones de obra.' },
  FRIZOLO: { texto: 'Volúmenes puros que se escalonan en terrazas, con el garage integrado al conjunto y el jardín como remate. Del estudio en maqueta a la obra en ejecución.' },
  FRPADREHIJO: { texto: 'Una casa que dialoga con el paisaje serrano a través de arcadas, balcones y terrazas amplias. Proyectada en tres niveles y construida entre 2008 y 2010, con terminaciones de alta calidad.' },
  GUILLE: { texto: 'Tres niveles que se abren a las vistas serranas, con piedra, vidrio templado y una piscina que se ilumina de noche. Proyecto y obra, construida en 2015.' },
  LOSAROMAS: { texto: 'Una volumetría moderna entre el verde de Valle Escondido, con ladrillo a la vista y el jardín integrado a la casa. Seguida desde el inicio de obra en 2008 hasta las terminaciones en 2010.' },
  L1336: { texto: 'Ladrillo a la vista y hormigón para una casa con cochera cubierta, piscina, quincho y jardín. Se estudiaron dos alternativas de fachada para definir la imagen final.' },
  LAZARO: { texto: 'Dúplex con identidad propia que comparten cocheras, piscina y quincho. Proyecto y dirección de obra de un conjunto hoy en ejecución en Alta Gracia.' },
  CT24: { texto: 'Dos plantas con un balcón corrido que marca la fachada, revoque blanco, piedra partida y cochera doble.' },
  ESTANZUELA: { texto: 'Una casa de dos plantas en lote urbano, con una volumetría moderna y un acento en rojo que le da identidad.' },
  F2600: { texto: 'Una vivienda en esquina, en dos plantas con revoque y ladrillo visto, seguida desde la obra hasta la fachada terminada.' },
  LAARBOLADA: { texto: 'Una casa en planta baja, compacta y elegante: revoque gris, piedra, cochera doble y un jardín de gramíneas. Hacia atrás, la galería y la piscina.' },
  TALLERESTETICO: { texto: 'Un local para un taller estético de autos, con portón, cochera cubierta y acceso independiente. Del render a la obra construida.' },
  Z17: { texto: 'Dos plantas sobre la ladera, con la cochera bajo el nivel de la calle, revoque texturado y piedra partida.' },
  // galerías que no tienen tarjeta en el portfolio
  BIM: { titulo: 'Documentación BIM', cat: 'Proyecto ejecutivo · Instalaciones' },
  GERMANBANDUCCI: { titulo: 'Lomas de la Estancia', cat: 'Desarrollo · Loteo' },
  ERCILIA1: { titulo: 'Ercilia I', cat: 'Dirección de obra' },
  ERCILIA2: { titulo: 'Ercilia II', cat: 'Dirección de obra' },
  IRIS2: { titulo: 'Iris II', cat: 'Dirección de obra' },
};
const GRUPOS = [['recorrido', 'Recorrido'], ['renders', 'Renders'], ['tecnico', 'Técnico'], ['obra', 'Obra']];
const WA = 'https://wa.me/5493516113457?text=';

function grupoDe(it) {
  if (it.group) return it.group;
  if (it.type === 'video') return 'recorrido';
  const src = it.src.toLowerCase(), cap = (it.caption || '').toLowerCase();
  // primero manda el nombre del archivo; el epígrafe solo desempata
  if (/lamina|plano|tecnico|conforme|corte|planta/.test(src)) return 'tecnico';
  if (/(^|\/|-)obra|terminaciones/.test(src)) return 'obra';
  if (/lámina|plano|corte [a-z]|axonom/.test(cap)) return 'tecnico';
  if (/avance de obra/.test(cap)) return 'obra';
  return 'renders';
}

const modal    = document.getElementById('galleryModal');
const stage    = document.getElementById('gvStage');
const caption  = document.getElementById('galleryCaption');
const counter  = document.getElementById('galleryCounter');
const thumbsEl = document.getElementById('galleryThumbs');
const tabsEl   = document.getElementById('gvTabs');
let items = [], idx = 0, grupoActual = '';

function tarjeta(key) { return document.querySelector(`.project-card[data-gallery="${key}"]`); }
function obrasVisibles() {
  return [...document.querySelectorAll('.project-card[data-gallery]')].filter(c => c.style.display !== 'none');
}

function openGallery(key, index = null) {
  const lista = galleries[key] || [];
  if (!lista.length) return;
  // orden: por pestaña, respetando el orden original dentro de cada una
  items = GRUPOS.flatMap(([g]) => lista.filter(it => grupoDe(it) === g).map(it => ({ ...it, g })));
  if (index !== null && lista[index]) idx = items.findIndex(it => it.src === lista[index].src);
  else idx = Math.max(0, items.findIndex(it => it.g === 'renders'));
  pintarFicha(key, lista);
  tabsEl.innerHTML = GRUPOS.filter(([g]) => items.some(it => it.g === g)).map(([g, n]) =>
    `<button class="gv-tab" data-g="${g}">${n}<small>${items.filter(it => it.g === g).length}</small></button>`).join('');
  tabsEl.style.display = tabsEl.children.length > 1 ? '' : 'none';
  tabsEl.querySelectorAll('.gv-tab').forEach(b =>
    b.addEventListener('click', () => mostrar(items.findIndex(it => it.g === b.dataset.g))));
  grupoActual = '';
  mostrar(idx);
  modal.classList.remove('hidden');
  modal.scrollTop = 0;
  document.body.style.overflow = 'hidden';
}

function pintarFicha(key, lista) {
  const card = tarjeta(key);
  const f = FICHAS[key] || {};
  const titulo = card ? card.querySelector('h3').textContent.trim() : (f.titulo || (lista[0].caption || '').split(' — ')[0]);
  document.getElementById('gvTitle').textContent = titulo;
  document.getElementById('gvCat').textContent = card ? card.querySelector('.project-cat').textContent.trim() : (f.cat || '');
  document.getElementById('gvText').textContent = (FICHAS[key] && FICHAS[key].texto) || '';
  const p = card && card.querySelector('.project-info p');
  const datos = p ? p.textContent.split(' · ').map(s => s.trim()).filter(Boolean) : [];
  document.getElementById('gvFacts').innerHTML = datos.map(d => `<li>${d}</li>`).join('');
  document.getElementById('gvCta').href = WA + encodeURIComponent(`Hola Fernando, vi el proyecto "${titulo}" en tu web y quería consultarte por un proyecto.`);
  const obras = obrasVisibles(), i = obras.indexOf(card);
  const poner = (btn, c) => {
    btn.hidden = !c;
    if (c) { btn.querySelector('span').textContent = c.querySelector('h3').textContent.trim(); btn.onclick = () => openGallery(c.dataset.gallery); }
  };
  poner(document.getElementById('gvPrevProj'), i > 0 ? obras[i - 1] : null);
  poner(document.getElementById('gvNextProj'), i >= 0 && i < obras.length - 1 ? obras[i + 1] : null);
  document.getElementById('gvPos').textContent = i >= 0 ? `Obra ${i + 1} de ${obras.length}` : '';
}

function mostrar(i) {
  idx = (i + items.length) % items.length;
  const it = items[idx];
  const old = stage.querySelector('video'); if (old) old.pause();
  if (it.g !== grupoActual) {           // cambio de pestaña: rehacer miniaturas
    grupoActual = it.g;
    tabsEl.querySelectorAll('.gv-tab').forEach(b => b.classList.toggle('active', b.dataset.g === it.g));
    let etapaPrev = '';
    thumbsEl.innerHTML = items.map((x, k) => {
      if (x.g !== it.g) return '';
      const rot = x.etapa && x.etapa !== etapaPrev ? `<div class="thumb-etapa">${x.etapa.replace(' · ', '<br>')}</div>` : '';
      if (x.etapa) etapaPrev = x.etapa;
      return rot + (x.type === 'video'
        ? `<div class="thumb-video" data-k="${k}"${x.poster ? ` style="background-image:url('${x.poster}')"` : ''}>▶</div>`
        : `<img src="${x.src}" data-k="${k}" alt="" loading="lazy" />`);
    }).join('');
    thumbsEl.querySelectorAll('[data-k]').forEach(t => t.addEventListener('click', () => mostrar(+t.dataset.k)));
  }
  stage.style.opacity = 0;
  setTimeout(() => {
    stage.innerHTML = it.type === 'video'
      ? `<video controls autoplay playsinline src="${it.src}"${it.poster ? ` poster="${it.poster}"` : ''}></video>`
      : `<img src="${it.src}" alt="${(it.caption || '').replace(/"/g, '')}" class="${it.g === 'tecnico' ? 'tecnico' : ''}" />`;
    const partes = (it.caption || '').split(' — ');
    const txt = partes.length > 1 ? partes.slice(1).join(' — ') : partes[0];
    const [cabeza, ...resto] = txt.split(' · ');
    caption.innerHTML = (it.etapa ? `<span class="gv-etapa">${it.etapa}</span>` : '') + `<strong>${cabeza}</strong>${resto.length ? ' · ' + resto.join(' · ') : ''}`;
    const delGrupo = items.filter(x => x.g === it.g);
    counter.textContent = `${delGrupo.indexOf(it) + 1} / ${delGrupo.length}`;
    stage.style.opacity = 1;
  }, 120);
  thumbsEl.querySelectorAll('[data-k]').forEach(t => {
    const on = +t.dataset.k === idx; t.classList.toggle('active', on);
    if (on) t.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  });
  [1, -1].forEach(d => { const n = items[(idx + d + items.length) % items.length]; if (n && n.type === 'img') new Image().src = n.src; });
}

function closeGallery() {
  const v = stage.querySelector('video'); if (v) v.pause();
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

document.getElementById('galleryClose').addEventListener('click', closeGallery);
document.getElementById('galleryCloseX').addEventListener('click', closeGallery);
document.getElementById('galleryPrev').addEventListener('click', () => mostrar(idx - 1));
document.getElementById('galleryNext').addEventListener('click', () => mostrar(idx + 1));
document.addEventListener('keydown', e => {
  if (modal.classList.contains('hidden')) return;
  if (e.key === 'ArrowRight') mostrar(idx + 1);
  if (e.key === 'ArrowLeft')  mostrar(idx - 1);
  if (e.key === 'Escape')     closeGallery();
});
let tx = null;
stage.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
stage.addEventListener('touchend', e => {
  if (tx === null) return;
  const dx = e.changedTouches[0].clientX - tx; tx = null;
  if (Math.abs(dx) > 50) mostrar(idx + (dx < 0 ? 1 : -1));
});

document.querySelectorAll('.gallery-trigger').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault(); e.stopPropagation();
    openGallery(el.dataset.gallery, el.dataset.index ? +el.dataset.index : null);
  });
});
document.querySelectorAll('.project-card[data-gallery]').forEach(card => {
  card.style.cursor = 'pointer';
  card.addEventListener('click', e => {
    if (e.target.closest('a')) return;
    openGallery(card.dataset.gallery);
  });
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');
const scrollSpy = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(a => {
        a.style.color = '';
        if (a.getAttribute('href') === '#' + entry.target.id) {
          a.style.color = 'var(--black)';
        }
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => scrollSpy.observe(s));

// ── Recorrido interactivo (sección #interactivo) ──
// Para sumar otra obra (pádel, templo...): agregar un objeto a INTERACTIVOS.
// Si la obra tiene recorrido 360, va en "recorrido" y aparece solo el cartel con el botón.
// Si hay más de una obra, aparecen solos los botones para elegir la obra.
const INTERACTIVOS = [
  { obra: 'Armenia 498', galeria: 'A498', texto: 'Ejemplo real: Armenia 498, 4 dúplex en Alta Gracia',
    recorrido: { url: 'armenia-498/', foto: 'armenia-498/img/foto_00.webp', titulo: 'Entrá y recorrelo', texto: 'Caminá por los cuatro dúplex ambiente por ambiente, de día y de noche. Anda en la computadora, la tablet y el teléfono.', boton: 'Recorrer Armenia 498 en 360°' },
    videos: [] },
];
(function () {
  const vid = document.getElementById('ixVideo'); if (!vid) return;
  const proys = document.getElementById('ixProys'), tabs = document.getElementById('ixTabs'), cap = document.getElementById('ixCap');
  const ver = (p, i, play) => {
    const v = p.videos[i];
    tabs.querySelectorAll('.ix-tab').forEach((b, k) => b.classList.toggle('active', k === i));
    vid.poster = v.poster; vid.src = v.src; if (play) vid.play().catch(() => {});
  };
  const obra = (p, play) => {
    const hay = p.videos.length > 0;   // sin videos queda solo el recorrido, en grande
    vid.style.display = tabs.style.display = hay ? '' : 'none';
    proys.querySelectorAll('.ix-proy').forEach(b => b.classList.toggle('active', b.textContent === p.obra));
    tabs.innerHTML = p.videos.map(v => `<button class="ix-tab">${v.titulo}</button>`).join('');
    tabs.querySelectorAll('.ix-tab').forEach((b, i) => b.addEventListener('click', () => ver(p, i, true)));
    cap.innerHTML = `${p.texto} · <a href="#" data-g="${p.galeria}">ver la obra →</a>`;
    cap.querySelector('a').addEventListener('click', e => { e.preventDefault(); openGallery(p.galeria); });
    const r = p.recorrido, caja = document.getElementById('ixRecorrido');
    if (caja) caja.innerHTML = r ? `<a class="ix-360${hay ? '' : ' ix-360-solo'}" href="${r.url}"><img src="${r.foto}" alt="" loading="lazy" /><span class="ix-360-txt"><strong>${r.titulo}</strong><span>${r.texto}</span><b class="ix-360-btn">${r.boton}</b></span></a>` : '';
    if (hay) ver(p, 0, play);
  };
  if (INTERACTIVOS.length > 1) {
    proys.innerHTML = INTERACTIVOS.map(p => `<button class="ix-proy">${p.obra}</button>`).join('');
    proys.querySelectorAll('.ix-proy').forEach((b, i) => b.addEventListener('click', () => obra(INTERACTIVOS[i], true)));
  }
  obra(INTERACTIVOS[0], false);
})();

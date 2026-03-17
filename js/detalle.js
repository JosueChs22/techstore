/* ============================================================
   detalle.js — Lógica exclusiva de detalle.html
   Depende de: productos.js (debe cargarse antes)
   ============================================================ */

/* ── Leer ?id= de la URL ── */
function getProductoId() {
  const params = new URLSearchParams(window.location.search);
  return parseInt(params.get('id')) || 1;
}

/* ── Cambiar imagen principal al hacer click en thumbnail ── */
function initThumbs(imgs) {
  const imgPrincipal = document.getElementById('img-principal');
  const thumbsEl     = document.getElementById('thumbs');

  imgs.forEach((src, i) => {
    const div = document.createElement('div');
    div.className = 'img-thumb' + (i === 0 ? ' active' : '');
    div.innerHTML = `<img src="${src}" alt="">`;

    div.addEventListener('click', () => {
      imgPrincipal.src = src;
      thumbsEl.querySelectorAll('.img-thumb')
        .forEach(t => t.classList.remove('active'));
      div.classList.add('active');
    });

    thumbsEl.appendChild(div);
  });
}

/* ── Renderizar especificaciones ── */
function renderSpecs(specs) {
  const container = document.getElementById('specs-content');
  container.innerHTML = specs.map(([label, val]) => `
    <div class="spec-row">
      <span class="spec-label">${label}</span>
      <span class="spec-val">${val}</span>
    </div>
  `).join('');
}

/* ── Renderizar productos relacionados ── */
function renderRelacionados(idActual) {
  const grid = document.getElementById('rel-grid');
  const relacionados = productos
    .filter(x => x.id !== idActual)
    .slice(0, 3);

  grid.innerHTML = relacionados.map(r => `
    <a href="detalle.html?id=${r.id}" class="rel-card">
      <img src="${r.imgs[0]}" alt="${r.nombre}" loading="lazy">
      <div class="rel-info">
        <h4>${r.nombre}</h4>
        <span class="rel-precio">${r.precio}</span>
      </div>
    </a>
  `).join('');
}

/* ── Modal de compra ── */
function cerrarModal() {
  document.getElementById('modalOverlay').classList.remove('active');
}

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
  const id = getProductoId();
  const p  = productos.find(x => x.id === id) || productos[0];

  // Título de pestaña y breadcrumb
  document.title = `TechStore — ${p.nombre}`;
  document.getElementById('bc-nombre').textContent = p.nombre;

  // Imagen principal
  const imgPrincipal = document.getElementById('img-principal');
  imgPrincipal.src = p.img;
  imgPrincipal.alt = p.nombre;

  // Thumbnails
  initThumbs(p.imgs);

  // Texto de info
  document.getElementById('info-cat').textContent    = p.cat;
  document.getElementById('info-nombre').textContent = p.nombre;
  document.getElementById('info-precio').textContent = p.precio;
  document.getElementById('info-desc').textContent   = p.descCompleta;
  document.getElementById('info-rating').textContent = p.rating;

  // Especificaciones
  renderSpecs(p.specs);

  // Botón comprar
  document.getElementById('btn-comprar').addEventListener('click', () => {
    document.getElementById('modal-icono').textContent  = '✅';
    document.getElementById('modal-titulo').textContent = '¡Compra exitosa!';
    document.getElementById('modal-desc').textContent   =
      `${p.nombre} (${p.precio}) ha sido procesado. ¡Gracias por tu compra!`;
    document.getElementById('modalOverlay').classList.add('active');
  });

  // Cerrar modal al hacer click en fondo
  document.getElementById('modalOverlay')
    .addEventListener('click', e => { if (e.target.id === 'modalOverlay') cerrarModal(); });

  // Productos relacionados
  renderRelacionados(p.id);
});
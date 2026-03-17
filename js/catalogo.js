/* ============================================================
   catalogo.js — Lógica exclusiva de index.html
   Depende de: productos.js (debe cargarse antes)
   ============================================================ */

/* ── Renderizar tarjetas ── */
function renderCatalogo() {
  const contenedor = document.getElementById('productos-grid');
  if (!contenedor) return;

  contenedor.innerHTML = productos.map(p => `
    <div class="producto">
      <div class="producto-img-wrap">
        ${p.badge ? `<span class="producto-badge">${p.badge}</span>` : ''}
        <img class="producto-img" src="${p.imgs[0]}" alt="${p.nombre}" loading="lazy">
      </div>
      <div class="producto-body">
        <h3>${p.nombre}</h3>
        <p class="producto-desc">${p.desc}</p>
        <div class="producto-footer">
          <span class="precio">${p.precio}</span>
          <div class="botones">
            <button class="btn btn-comprar" onclick="abrirModal(${p.id})">Comprar</button>
            <a href="detalle.html?id=${p.id}" class="btn btn-detalles">Ver detalles</a>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

/* ── Modal de compra ── */
function abrirModal(id) {
  const p = productos.find(x => x.id === id);
  if (!p) return;
  document.getElementById('modal-titulo').textContent = '¡Producto agregado!';
  document.getElementById('modal-desc').textContent =
    `${p.nombre} (${p.precio}) fue añadido al carrito correctamente.`;
  document.getElementById('modal-icono').textContent = '🛒';
  document.getElementById('modalOverlay').classList.add('active');
}

function cerrarModal() {
  document.getElementById('modalOverlay').classList.remove('active');
}

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
  renderCatalogo();

  // Cerrar modal al hacer click en el fondo
  document.getElementById('modalOverlay')
    .addEventListener('click', e => { if (e.target.id === 'modalOverlay') cerrarModal(); });
});
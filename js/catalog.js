/* ==========================================================================
   CATALOG.JS
   Logika halaman katalog: search, filter kategori, filter harga, sorting,
   serta modal detail produk. Hanya berjalan di katalog.html.
   ========================================================================== */

let currentFilters = {
  search: "",
  kategori: "semua",
  maxHarga: 3000000,
  sort: "default"
};

/* ---------- Terapkan filter & sort ke array produk ---------- */
function getFilteredProducts() {
  let result = PRODUCTS.filter((p) => {
    const matchSearch = p.nama.toLowerCase().includes(currentFilters.search.toLowerCase());
    const matchKategori = currentFilters.kategori === "semua" || p.kategori === currentFilters.kategori;
    const matchHarga = p.harga <= currentFilters.maxHarga;
    return matchSearch && matchKategori && matchHarga;
  });

  switch (currentFilters.sort) {
    case "price-asc":
      result.sort((a, b) => a.harga - b.harga);
      break;
    case "price-desc":
      result.sort((a, b) => b.harga - a.harga);
      break;
    case "name-asc":
      result.sort((a, b) => a.nama.localeCompare(b.nama));
      break;
    default:
      break; // urutan default sesuai data asli
  }

  return result;
}

/* ---------- Render ulang grid produk sesuai filter aktif ---------- */
function renderCatalog() {
  const grid = document.getElementById("productGrid");
  const emptyState = document.getElementById("emptyState");
  const resultCount = document.getElementById("resultCount");
  if (!grid) return;

  const filtered = getFilteredProducts();

  grid.innerHTML = filtered.map(renderProductCard).join("");
  emptyState.hidden = filtered.length > 0;
  grid.style.display = filtered.length > 0 ? "" : "none";

  resultCount.textContent =
    currentFilters.kategori === "semua" && !currentFilters.search
      ? `Menampilkan semua produk (${filtered.length})`
      : `Menemukan ${filtered.length} produk yang cocok`;
}

/* ---------- Inisialisasi kontrol filter (search, kategori, harga, sort) ---------- */
function initCatalogFilters() {
  const searchInput = document.getElementById("searchInput");
  const categoryInputs = document.querySelectorAll('input[name="kategori"]');
  const priceRange = document.getElementById("priceRange");
  const priceLabel = document.getElementById("priceRangeLabel");
  const sortSelect = document.getElementById("sortSelect");
  const resetBtn = document.getElementById("resetFilters");

  /* Baca parameter URL ?kategori=xxx (dari link kategori di homepage) */
  const urlParams = new URLSearchParams(window.location.search);
  const kategoriFromUrl = urlParams.get("kategori");
  if (kategoriFromUrl) {
    currentFilters.kategori = kategoriFromUrl;
    const matchingInput = document.querySelector(`input[name="kategori"][value="${kategoriFromUrl}"]`);
    if (matchingInput) matchingInput.checked = true;
  }

  searchInput.addEventListener("input", (e) => {
    currentFilters.search = e.target.value;
    renderCatalog();
  });

  categoryInputs.forEach((input) => {
    input.addEventListener("change", (e) => {
      currentFilters.kategori = e.target.value;
      renderCatalog();
    });
  });

  priceRange.addEventListener("input", (e) => {
    const val = parseInt(e.target.value, 10);
    currentFilters.maxHarga = val;
    priceLabel.textContent = val >= 3000000 ? "Semua" : formatRupiah(val);
    renderCatalog();
  });

  sortSelect.addEventListener("change", (e) => {
    currentFilters.sort = e.target.value;
    renderCatalog();
  });

  resetBtn.addEventListener("click", () => {
    currentFilters = { search: "", kategori: "semua", maxHarga: 3000000, sort: "default" };
    searchInput.value = "";
    priceRange.value = 3000000;
    priceLabel.textContent = "Semua";
    sortSelect.value = "default";
    document.querySelector('input[name="kategori"][value="semua"]').checked = true;
    renderCatalog();
  });
}

/* ---------- MODAL DETAIL PRODUK ---------- */
function openProductModal(productId) {
  const product = getProductById(productId);
  if (!product) return;

  const modal = document.getElementById("productModal");
  const body = document.getElementById("modalBody");

  const hargaCoretHtml = product.hargaCoret
    ? `<span class="product-card__price-old">${formatRupiah(product.hargaCoret)}</span>`
    : "";

  const mediaHtml = product.image
    ? `<img src="${product.image}" alt="${product.nama}" class="modal__img" onerror="this.style.display='none'">`
    : getProductSvg(product.svg);

  body.innerHTML = `
    <div class="modal__media">${mediaHtml}</div>
    <div class="modal__info">
      <p class="product-card__category">${capitalize(product.kategori)}</p>
      <h2 id="modalTitle">${product.nama}</h2>
      <div class="product-card__rating">
        <span>★ ${product.rating}</span><span class="dot">•</span><span>${product.terjual} terjual</span>
      </div>
      <div class="product-card__price modal__price">
        ${hargaCoretHtml}
        <span class="product-card__price-now">${formatRupiah(product.harga)}</span>
      </div>
      <p class="modal__desc">${product.deskripsi}</p>
      <ul class="modal__specs">
        ${product.spesifikasi.map((s) => `<li>${s}</li>`).join("")}
      </ul>
      <div class="modal__qty">
        <label for="modalQty">Jumlah</label>
        <div class="qty-control">
          <button type="button" id="modalQtyMinus" aria-label="Kurangi jumlah">−</button>
          <input type="number" id="modalQty" value="1" min="1" max="20">
          <button type="button" id="modalQtyPlus" aria-label="Tambah jumlah">+</button>
        </div>
      </div>
      <button class="btn btn--primary btn--block" id="modalAddToCart" data-id="${product.id}">
        Tambahkan ke Keranjang
      </button>
    </div>
  `;

  modal.hidden = false;
  document.body.style.overflow = "hidden";

  const qtyInput = document.getElementById("modalQty");
  document.getElementById("modalQtyMinus").addEventListener("click", () => {
    qtyInput.value = Math.max(1, parseInt(qtyInput.value, 10) - 1);
  });
  document.getElementById("modalQtyPlus").addEventListener("click", () => {
    qtyInput.value = Math.min(20, parseInt(qtyInput.value, 10) + 1);
  });

  document.getElementById("modalAddToCart").addEventListener("click", () => {
    const qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);
    Cart.addItem(product.id, qty);
    showToast(`${qty}x ${product.nama} ditambahkan ke keranjang`);
    closeProductModal();
  });
}

function closeProductModal() {
  const modal = document.getElementById("productModal");
  modal.hidden = true;
  document.body.style.overflow = "";
}

function initModal() {
  const modal = document.getElementById("productModal");
  const closeBtn = document.getElementById("modalClose");

  closeBtn.addEventListener("click", closeProductModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeProductModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeProductModal();
  });
}

/* ---------- INIT halaman katalog ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initCatalogFilters();
  initModal();
  renderCatalog();
});

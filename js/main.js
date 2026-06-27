/* ==========================================================================
   MAIN.JS
   Logika umum yang dipakai di semua halaman: navbar responsif, smooth
   scroll, toast notification, render produk unggulan di homepage, dan
   validasi form newsletter sederhana.
   ========================================================================== */

/* ---------- TOAST NOTIFICATION ---------- */
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2600);
}

/* ---------- NAVBAR: toggle menu mobile + shadow saat scroll ---------- */
function initNavbar() {
  const toggle = document.getElementById("navbarToggle");
  const links = document.getElementById("navbarLinks");
  const navbar = document.getElementById("navbar");

  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const isOpen = links.classList.toggle("is-open");
      toggle.classList.toggle("is-active", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    /* Tutup menu mobile saat link diklik */
    links.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        links.classList.remove("is-open");
        toggle.classList.remove("is-active");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  if (navbar) {
    window.addEventListener("scroll", () => {
      navbar.classList.toggle("is-scrolled", window.scrollY > 12);
    });
  }
}

/* ---------- SMOOTH SCROLL untuk anchor link (#kategori, dll) ---------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href").slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

/* ---------- RENDER KARTU PRODUK (dipakai homepage & katalog) ---------- */
function renderProductCard(product) {
  const discountBadge = product.hargaCoret
    ? `<span class="product-card__badge product-card__badge--discount">-${Math.round(
        (1 - product.harga / product.hargaCoret) * 100
      )}%</span>`
    : product.badge
    ? `<span class="product-card__badge">${product.badge}</span>`
    : "";

  const hargaCoretHtml = product.hargaCoret
    ? `<span class="product-card__price-old">${formatRupiah(product.hargaCoret)}</span>`
    : "";

  /* Gunakan foto real jika ada, fallback ke SVG lama jika tidak */
  const mediaHtml = product.image
    ? `<img src="${product.image}" alt="${product.nama}" class="product-card__img" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">`
      + `<span class="product-card__img-fallback" style="display:none">${typeof getProductSvg === 'function' ? getProductSvg(product.svg || 'tenda') : ''}</span>`
    : (typeof getProductSvg === 'function' ? getProductSvg(product.svg || 'tenda') : '');

  return `
    <article class="product-card" data-id="${product.id}">
      ${discountBadge}
      <button class="product-card__media" data-action="open-detail" data-id="${product.id}" aria-label="Lihat detail ${product.nama}">
        ${mediaHtml}
      </button>
      <div class="product-card__body">
        <p class="product-card__category">${capitalize(product.kategori)}</p>
        <h3 class="product-card__title">
          <button data-action="open-detail" data-id="${product.id}">${product.nama}</button>
        </h3>
        <p class="product-card__desc">${product.deskripsiSingkat}</p>
        <div class="product-card__rating">
          <span>★ ${product.rating}</span><span class="dot">•</span><span>${product.terjual} terjual</span>
        </div>
        <div class="product-card__footer">
          <div class="product-card__price">
            ${hargaCoretHtml}
            <span class="product-card__price-now">${formatRupiah(product.harga)}</span>
          </div>
          <button class="btn btn--primary btn--sm" data-action="add-to-cart" data-id="${product.id}">
            + Keranjang
          </button>
        </div>
      </div>
    </article>
  `;
}

function capitalize(str) {
  const map = {
    tenda: "Tenda & Shelter",
    tas: "Tas & Carrier",
    tidur: "Sleeping Gear",
    pakaian: "Pakaian Outdoor",
    peralatan: "Peralatan",
    memasak: "Memasak & Logistik"
  };
  return map[str] || str;
}

/* ---------- HOMEPAGE: render produk unggulan (yang berbadge) ---------- */
function renderFeaturedProducts() {
  const container = document.getElementById("featuredProducts");
  if (!container) return;

  const featured = PRODUCTS.filter((p) => p.badge).slice(0, 4);
  container.innerHTML = featured.map(renderProductCard).join("");
}

/* ---------- Delegasi klik global: add-to-cart & open-detail ---------- */
function initGlobalProductActions() {
  document.addEventListener("click", (e) => {
    const addBtn = e.target.closest('[data-action="add-to-cart"]');
    if (addBtn) {
      const product = getProductById(addBtn.dataset.id);
      if (product) {
        Cart.addItem(product.id, 1);
        showToast(`${product.nama} ditambahkan ke keranjang`);
      }
      return;
    }

    const detailBtn = e.target.closest('[data-action="open-detail"]');
    if (detailBtn && typeof openProductModal === "function") {
      openProductModal(detailBtn.dataset.id);
    }
  });
}

/* ---------- NEWSLETTER: validasi email sederhana ---------- */
function initNewsletterForm() {
  const form = document.getElementById("newsletterForm");
  const feedback = document.getElementById("newsletterFeedback");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("newsletterEmail").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      feedback.textContent = "Mohon masukkan alamat email yang valid.";
      feedback.classList.add("is-error");
      return;
    }

    feedback.classList.remove("is-error");
    feedback.textContent = "Terima kasih! Kamu sudah berhasil berlangganan.";
    form.reset();
  });
}

/* ---------- INIT ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initSmoothScroll();
  initGlobalProductActions();
  initNewsletterForm();
  renderFeaturedProducts();
});

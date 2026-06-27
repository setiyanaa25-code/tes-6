/* ==========================================================================
   CHECKOUT.JS
   Logika halaman checkout: render daftar item keranjang, update quantity,
   hapus item, hitung subtotal/ongkir/diskon/total otomatis, validasi
   form pengiriman, kode promo, dan simulasi proses pembayaran QRIS.
   ========================================================================== */

let checkoutState = {
  shippingCost: 0,
  discount: 0,
  promoCode: null
};

const PROMO_CODES = {
  SENJA10: { type: "percent", value: 10, label: "Diskon 10%" },
  GUNUNG25K: { type: "flat", value: 25000, label: "Potongan Rp25.000" }
};

/* ---------- RENDER DAFTAR ITEM KERANJANG ---------- */
function renderCartList() {
  const container = document.getElementById("cartItemsList");
  const emptyState = document.getElementById("cartEmptyState");
  if (!container) return;

  const items = Cart.getItems();

  if (items.length === 0) {
    container.innerHTML = "";
    emptyState.hidden = false;
    updateSummary();
    return;
  }
  emptyState.hidden = true;

  container.innerHTML = items
    .map((item) => {
      const product = getProductById(item.id);
      if (!product) return "";
      return `
        <div class="cart-item" data-id="${product.id}">
          <div class="cart-item__media">${product.image
            ? `<img src="${product.image}" alt="${product.nama}" class="cart-item__img" onerror="this.style.display='none'">`
            : getProductSvg(product.svg)}</div>
          <div class="cart-item__info">
            <h4>${product.nama}</h4>
            <p class="cart-item__price">${formatRupiah(product.harga)}</p>
          </div>
          <div class="qty-control">
            <button type="button" data-action="qty-minus" aria-label="Kurangi jumlah">−</button>
            <input type="number" value="${item.qty}" min="1" max="20" data-action="qty-input" aria-label="Jumlah ${product.nama}">
            <button type="button" data-action="qty-plus" aria-label="Tambah jumlah">+</button>
          </div>
          <p class="cart-item__subtotal">${formatRupiah(product.harga * item.qty)}</p>
          <button class="cart-item__remove" data-action="remove-item" aria-label="Hapus ${product.nama} dari keranjang">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0l-1 14a2 2 0 01-2 2H7a2 2 0 01-2-2L4 6h16z"/></svg>
          </button>
        </div>
      `;
    })
    .join("");

  updateSummary();
}

/* ---------- Event listener untuk kontrol quantity & hapus item ---------- */
function initCartListActions() {
  const container = document.getElementById("cartItemsList");
  if (!container) return;

  container.addEventListener("click", (e) => {
    const itemEl = e.target.closest(".cart-item");
    if (!itemEl) return;
    const id = itemEl.dataset.id;
    const input = itemEl.querySelector('[data-action="qty-input"]');

    if (e.target.closest('[data-action="qty-minus"]')) {
      const newQty = Math.max(1, parseInt(input.value, 10) - 1);
      Cart.updateQty(id, newQty);
      renderCartList();
    }
    if (e.target.closest('[data-action="qty-plus"]')) {
      const newQty = Math.min(20, parseInt(input.value, 10) + 1);
      Cart.updateQty(id, newQty);
      renderCartList();
    }
    if (e.target.closest('[data-action="remove-item"]')) {
      Cart.removeItem(id);
      showToast("Produk dihapus dari keranjang");
      renderCartList();
    }
  });

  container.addEventListener("change", (e) => {
    if (e.target.dataset.action === "qty-input") {
      const itemEl = e.target.closest(".cart-item");
      const id = itemEl.dataset.id;
      const qty = Math.max(1, Math.min(20, parseInt(e.target.value, 10) || 1));
      Cart.updateQty(id, qty);
      renderCartList();
    }
  });
}

/* ---------- HITUNG & TAMPILKAN RINGKASAN (subtotal, ongkir, diskon, total) ---------- */
function updateSummary() {
  const subtotal = Cart.getSubtotal();
  const shipping = checkoutState.shippingCost;

  let discountAmount = 0;
  if (checkoutState.promoCode) {
    const promo = PROMO_CODES[checkoutState.promoCode];
    discountAmount = promo.type === "percent" ? Math.round(subtotal * (promo.value / 100)) : promo.value;
    discountAmount = Math.min(discountAmount, subtotal); // diskon tidak melebihi subtotal
  }

  const total = Math.max(0, subtotal + shipping - discountAmount);

  ["", "2", "3"].forEach((suffix) => {
    setText(`sumSubtotal${suffix}`, formatRupiah(subtotal));
    setText(`sumShipping${suffix}`, shipping > 0 ? formatRupiah(shipping) : "Rp0");
    setText(`sumDiscount${suffix}`, discountAmount > 0 ? `-${formatRupiah(discountAmount)}` : "-Rp0");
    setText(`sumTotal${suffix}`, formatRupiah(total));
  });

  return total;
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

/* ---------- KODE PROMO ---------- */
function initPromoCode() {
  const applyBtn = document.getElementById("promoApply");
  const input = document.getElementById("promoInput");
  const feedback = document.getElementById("promoFeedback");
  if (!applyBtn) return;

  applyBtn.addEventListener("click", () => {
    const code = input.value.trim().toUpperCase();
    if (!code) {
      feedback.textContent = "Masukkan kode promo terlebih dahulu.";
      feedback.classList.add("is-error");
      return;
    }
    if (PROMO_CODES[code]) {
      checkoutState.promoCode = code;
      feedback.textContent = `Kode "${code}" berhasil dipakai — ${PROMO_CODES[code].label}!`;
      feedback.classList.remove("is-error");
      updateSummary();
    } else {
      checkoutState.promoCode = null;
      feedback.textContent = "Kode promo tidak ditemukan atau sudah tidak berlaku.";
      feedback.classList.add("is-error");
      updateSummary();
    }
  });
}

/* ---------- NAVIGASI ANTAR STEP ---------- */
function goToStep(stepNumber) {
  document.querySelectorAll(".checkout-step").forEach((el) => {
    el.hidden = parseInt(el.dataset.step, 10) !== stepNumber;
  });
  document.querySelectorAll(".steps__item").forEach((el) => {
    const stepNum = parseInt(el.dataset.step, 10);
    el.classList.toggle("is-active", stepNum === stepNumber);
    el.classList.toggle("is-done", stepNum < stepNumber);
  });

  /* Saat masuk step 3: tampilkan total & generate QR QRIS */
  if (stepNumber === 3) {
    const total = updateSummary();
    const qrisTotalEl = document.getElementById("qrisTotalAmount");
    if (qrisTotalEl) qrisTotalEl.textContent = formatRupiah(total);
    setTimeout(() => {
      generateQrisCode(total);
      startQrisCountdown(5 * 60);
    }, 50);
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function initStepNavigation() {
  const toStep2 = document.getElementById("toStep2");
  const backToStep1 = document.getElementById("backToStep1");
  const backToStep2 = document.getElementById("backToStep2");

  if (toStep2) {
    toStep2.addEventListener("click", () => {
      if (Cart.getItems().length === 0) {
        showToast("Keranjang masih kosong. Tambahkan produk terlebih dahulu.");
        return;
      }
      goToStep(2);
    });
  }
  if (backToStep1) backToStep1.addEventListener("click", () => goToStep(1));
  if (backToStep2) backToStep2.addEventListener("click", () => goToStep(2));
}

/* ---------- VALIDASI FORM SEDERHANA (generic, reusable) ---------- */
function validateForm(formEl) {
  let isValid = true;
  const fields = formEl.querySelectorAll("input[required], textarea[required], select[required]");

  fields.forEach((field) => {
    const errorEl = formEl.querySelector(`.form__error[data-for="${field.id}"]`);
    let message = "";

    if (!field.value.trim()) {
      message = "Wajib diisi.";
    } else if (field.pattern && !new RegExp(field.pattern).test(field.value.trim())) {
      message = "Format tidak valid.";
    } else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())) {
      message = "Format email tidak valid.";
    } else if (field.minLength > 0 && field.value.trim().length < field.minLength) {
      message = `Minimal ${field.minLength} karakter.`;
    }

    if (message) {
      isValid = false;
      field.classList.add("is-invalid");
      if (errorEl) errorEl.textContent = message;
    } else {
      field.classList.remove("is-invalid");
      if (errorEl) errorEl.textContent = "";
    }
  });

  return isValid;
}

/* ---------- FORM STEP 2: DATA PENGIRIMAN ---------- */
function initShippingForm() {
  const form = document.getElementById("shippingForm");
  if (!form) return;

  const shippingSelect = document.getElementById("shippingMethod");
  shippingSelect.addEventListener("change", () => {
    const selectedOption = shippingSelect.options[shippingSelect.selectedIndex];
    checkoutState.shippingCost = parseInt(selectedOption.dataset.cost || "0", 10);
    updateSummary();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (validateForm(form)) {
      goToStep(3);
    } else {
      showToast("Mohon lengkapi data yang masih kosong atau belum valid.");
    }
  });
}

/* ---------- STEP 3: TAMPILKAN QR QRIS ---------- */
let qrisTimerInterval = null;

function generateQrisCode(total) {
  const canvas = document.getElementById("qrisCanvas");
  if (!canvas) return;
  canvas.innerHTML = "";
  const qrData = `LANGKAH-SENJA|QRIS|${total}|${Date.now()}`;
  if (typeof QRCode !== "undefined") {
    new QRCode(canvas, {
      text: qrData,
      width: 200,
      height: 200,
      colorDark: "#1a1a1a",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.M
    });
  } else {
    const img = document.createElement("img");
    img.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrData)}&margin=10`;
    img.alt = "QR Code QRIS Langkah Senja";
    img.width = 200;
    img.height = 200;
    canvas.appendChild(img);
  }
}

function startQrisCountdown(seconds) {
  clearInterval(qrisTimerInterval);
  const timerEl = document.getElementById("qrisTimer");
  let remaining = seconds;
  function tick() {
    const m = String(Math.floor(remaining / 60)).padStart(2, "0");
    const s = String(remaining % 60).padStart(2, "0");
    if (timerEl) timerEl.textContent = `${m}:${s}`;
    if (remaining <= 0) {
      clearInterval(qrisTimerInterval);
      if (timerEl) timerEl.textContent = "00:00";
      const countdownEl = document.getElementById("qrisCountdown");
      if (countdownEl) countdownEl.textContent = "⚠ QR sudah kedaluwarsa. Silakan kembali dan coba lagi.";
      const payBtn = document.getElementById("payNowBtn");
      if (payBtn) payBtn.disabled = true;
    }
    remaining--;
  }
  tick();
  qrisTimerInterval = setInterval(tick, 1000);
}

function initQrisPayment() {
  const payBtn = document.getElementById("payNowBtn");
  const backBtn = document.getElementById("backToStep2");
  if (backBtn) {
    backBtn.addEventListener("click", () => {
      clearInterval(qrisTimerInterval);
      goToStep(2);
    });
  }
  if (payBtn) {
    payBtn.addEventListener("click", () => {
      const payLabel = document.getElementById("payBtnLabel");
      payBtn.disabled = true;
      if (payLabel) payLabel.textContent = "Memverifikasi pembayaran...";
      setTimeout(() => {
        clearInterval(qrisTimerInterval);
        const orderId = "#LS-" + Math.floor(100000 + Math.random() * 900000);
        document.getElementById("orderId").textContent = orderId;
        Cart.clear();
        goToStep(4);
        payBtn.disabled = false;
        if (payLabel) payLabel.textContent = "Konfirmasi Sudah Bayar";
      }, 2000);
    });
  }
}

/* ---------- INIT halaman checkout ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderCartList();
  initCartListActions();
  initPromoCode();
  initStepNavigation();
  initShippingForm();
  initQrisPayment();
});

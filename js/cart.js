/* ==========================================================================
   CART.JS
   Mengelola state keranjang belanja menggunakan localStorage agar data
   tetap tersimpan walau browser ditutup. Modul ini dipakai bersama di
   semua halaman (index, katalog, checkout).
   ========================================================================== */

const CART_STORAGE_KEY = "langkahSenja_cart";

const Cart = {
  /* Ambil seluruh isi keranjang dari localStorage */
  getItems() {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (err) {
      console.error("Gagal membaca keranjang:", err);
      return [];
    }
  },

  /* Simpan ulang seluruh isi keranjang ke localStorage */
  _save(items) {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    Cart._notify();
  },

  /* Tambah produk ke keranjang. Jika sudah ada, tambah quantity-nya. */
  addItem(productId, qty = 1) {
    const items = Cart.getItems();
    const existing = items.find((i) => i.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      items.push({ id: productId, qty });
    }
    Cart._save(items);
  },

  /* Set quantity spesifik untuk sebuah produk (minimal 1) */
  updateQty(productId, qty) {
    const items = Cart.getItems();
    const item = items.find((i) => i.id === productId);
    if (!item) return;
    item.qty = Math.max(1, qty);
    Cart._save(items);
  },

  /* Hapus produk dari keranjang */
  removeItem(productId) {
    const items = Cart.getItems().filter((i) => i.id !== productId);
    Cart._save(items);
  },

  /* Kosongkan seluruh keranjang (dipanggil setelah checkout selesai) */
  clear() {
    Cart._save([]);
  },

  /* Total jumlah item (untuk badge di navbar) */
  getTotalCount() {
    return Cart.getItems().reduce((sum, i) => sum + i.qty, 0);
  },

  /* Hitung subtotal harga (qty x harga produk) */
  getSubtotal() {
    return Cart.getItems().reduce((sum, i) => {
      const product = getProductById(i.id);
      return product ? sum + product.harga * i.qty : sum;
    }, 0);
  },

  /* Pasang ulang badge jumlah item di navbar */
  _notify() {
    const badge = document.getElementById("cartCount");
    if (badge) {
      const count = Cart.getTotalCount();
      badge.textContent = count;
      badge.style.display = count > 0 ? "inline-flex" : "none";
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  Cart._notify();
});

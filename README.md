# 🏔️ Langkah Senja — Outdoor Gear E-Commerce

> *Setiap jejak punya ceritanya sendiri.*

Langkah Senja adalah website e-commerce untuk peralatan outdoor (tenda, carrier, sleeping bag, pakaian, dan aksesoris pendakian), dibangun sepenuhnya menggunakan **HTML, CSS, dan JavaScript murni (vanilla)** tanpa framework atau backend, sebagai proyek demonstrasi front-end e-commerce yang lengkap secara fitur maupun dokumentasi bisnis.

🔗 **Live Demo**: `https://<username-github-anda>.github.io/<nama-repo>/`
*(Ganti dengan URL GitHub Pages Anda setelah deploy — lihat panduan di bagian [Deployment](#-deployment-ke-github-pages))*

📄 **Dokumentasi Bisnis Lengkap**: [`docs/BUSINESS_OVERVIEW.md`](docs/BUSINESS_OVERVIEW.md)

---

## ✨ Fitur Utama

### Fitur Halaman
- **Navbar responsif** dengan toggle menu mobile dan badge jumlah item keranjang real-time
- **Hero banner** dengan ilustrasi garis kontur topografi (signature visual brand)
- **Halaman Katalog** menampilkan 12 produk outdoor gear lengkap dengan kategori, rating, dan badge promosi
- **Modal Detail Produk** — info lengkap, spesifikasi teknis, kontrol jumlah, tambah ke keranjang
- **Keranjang & Checkout 4-langkah**: Keranjang → Data Pengiriman → Pembayaran → Konfirmasi
- **Footer lengkap** dengan navigasi, sosial media, dan informasi perusahaan

### Fitur Interaktif (JavaScript)
- 🔍 **Filter & Search** — berdasarkan kategori, rentang harga, dan nama produk, dengan sorting (harga/nama)
- 🛒 **Keranjang Belanja** — tambah, ubah jumlah, hapus item, dengan persistensi via `localStorage`
- 🧮 **Kalkulasi otomatis** — subtotal, ongkos kirim, diskon (kode promo), dan total akhir
- ✅ **Validasi form** — validasi real-time untuk data pengiriman dan form pembayaran simulasi
- 💳 **Simulasi Payment Gateway PayPal** — alur pembayaran tiruan dengan delay realistis dan nomor pesanan unik
- 🎬 **Smooth scrolling & micro-animation** — transisi halus pada navigasi, hover state, dan navbar

### Desain
- **Mobile-first responsive** menggunakan Flexbox & CSS Grid (breakpoint: mobile <600px, tablet 600–899px, desktop ≥900px)
- **Identitas visual khas**: palet warna "senja gunung" (terracotta, hijau lumut, krem kertas peta), tipografi *Fraunces* (display) + *Work Sans* (body), dan elemen garis kontur sebagai signature visual
- **Aksesibilitas dasar**: atribut `aria-label`, fokus keyboard terlihat (`:focus-visible`), dan dukungan `prefers-reduced-motion`

### Integrasi Analytics
Website ini menyertakan script **Google Analytics (GA4) dalam mode dummy** (`gtag.js` dengan Measurement ID contoh `G-XXXXXXXXXX`) di setiap halaman. Untuk penggunaan nyata, ganti ID tersebut dengan Measurement ID asli dari akun GA4 Anda. Penjelasan metrik yang dipantau (bounce rate, conversion rate, cart abandonment, dll.) dan bagaimana data tersebut digunakan untuk pengambilan keputusan bisnis dijelaskan lengkap di [`docs/BUSINESS_OVERVIEW.md`](docs/BUSINESS_OVERVIEW.md#9-rencana-penggunaan-data-analytics-untuk-pengambilan-keputusan).

---

## 🗂️ Struktur Folder

```
langkah-senja/
├── index.html              # Halaman utama (navbar, hero, kategori, produk unggulan)
├── katalog.html            # Halaman katalog produk + filter/search + modal detail
├── checkout.html           # Halaman keranjang & checkout 4-langkah
├── css/
│   └── style.css           # Seluruh styling (design tokens, layout, responsive)
├── js/
│   ├── products.js         # Data produk (array statis) + helper format Rupiah
│   ├── product-icons.js    # Ilustrasi SVG untuk setiap jenis produk
│   ├── cart.js              # Modul keranjang (localStorage): add/update/remove/clear
│   ├── catalog.js           # Logika filter, search, sort, dan modal detail produk
│   ├── checkout.js          # Logika multi-step checkout, validasi form, promo, simulasi bayar
│   └── main.js               # Navbar, smooth scroll, render produk unggulan, toast, newsletter
├── images/                  # (Disediakan untuk aset gambar tambahan jika diperlukan)
└── docs/
    └── BUSINESS_OVERVIEW.md # Dokumentasi bisnis lengkap (target market, model bisnis, dll.)
```

---

## 🛠️ Teknologi yang Digunakan

| Teknologi | Penggunaan |
|---|---|
| HTML5 | Struktur semantik tiap halaman |
| CSS3 (vanilla) | Flexbox & Grid untuk layout, custom properties untuk design tokens, media query untuk responsive |
| JavaScript (vanilla, ES6+) | Seluruh interaktivitas — tidak menggunakan framework/library eksternal apapun |
| Google Fonts | *Fraunces* (display) & *Work Sans* (body) |
| `localStorage` Web API | Persistensi data keranjang belanja antar sesi browser |

> **Catatan**: Proyek ini sengaja **tidak** menggunakan Bootstrap/Tailwind maupun framework JS (React/Vue/dll.) agar seluruh logika styling dan interaktivitas dapat dipahami dan diaudit langsung dari kode sumber, sesuai dengan persyaratan proyek untuk menggunakan HTML+CSS+JS murni.

---

## 🚀 Menjalankan Proyek Secara Lokal

Karena proyek ini murni front-end (tanpa backend/build step), Anda hanya perlu sebuah server statis sederhana:

```bash
# Clone repository
git clone https://github.com/<username-anda>/<nama-repo>.git
cd <nama-repo>

# Jalankan dengan Python (sudah terpasang di kebanyakan sistem)
python3 -m http.server 8080

# Atau dengan Node.js
npx serve .

# Lalu buka di browser:
# http://localhost:8080
```

Anda juga bisa langsung membuka `index.html` di browser tanpa server, namun beberapa browser membatasi akses tertentu pada protokol `file://`, sehingga menjalankan lewat server lokal lebih disarankan.

---

## 🌐 Deployment ke GitHub Pages

Berikut langkah-langkah lengkap untuk men-deploy proyek ini ke GitHub Pages:

### 1. Inisialisasi Git & Push ke GitHub
```bash
git init
git add .
git commit -m "Initial commit: struktur dasar proyek Langkah Senja"
git branch -M main
git remote add origin https://github.com/<username-anda>/<nama-repo>.git
git push -u origin main
```

### 2. Aktifkan GitHub Pages
1. Buka repository Anda di GitHub.
2. Masuk ke tab **Settings** → **Pages** (di sidebar kiri, bagian "Code and automation").
3. Pada bagian **Source**, pilih branch **`main`** dan folder **`/ (root)`**.
4. Klik **Save**.
5. Tunggu beberapa menit, lalu URL live Anda akan tersedia di bagian atas halaman tersebut, biasanya berformat:
   ```
   https://<username-anda>.github.io/<nama-repo>/
   ```
6. Salin URL tersebut dan perbarui bagian **Live Demo** di awal README ini.

### 3. Verifikasi
Buka URL live tersebut dan pastikan:
- Semua halaman (`index.html`, `katalog.html`, `checkout.html`) dapat diakses
- Gambar/ikon SVG tampil dengan benar
- Fitur keranjang & checkout berfungsi (coba tambah produk dan selesaikan simulasi checkout)

> 💡 **Tips**: Jika ada elemen yang tidak tampil setelah deploy, periksa path file (`css/style.css`, `js/...`) — pastikan semuanya relatif (tanpa `/` di awal) agar tetap berfungsi baik di root domain maupun di sub-path GitHub Pages (`/<nama-repo>/`).

---

## 📋 Riwayat Commit yang Disarankan

Sesuai persyaratan proyek untuk memiliki riwayat commit yang rapi dan bermakna, berikut struktur commit yang disarankan saat membangun ulang/melanjutkan proyek ini:

1. `Init: struktur folder dasar proyek`
2. `Add: halaman index.html dengan navbar dan hero banner`
3. `Add: halaman katalog produk dengan grid statis`
4. `Add: data produk dan ilustrasi SVG`
5. `Feat: implementasi keranjang belanja dengan localStorage`
6. `Feat: filter, search, dan sort produk di halaman katalog`
7. `Feat: modal detail produk`
8. `Feat: halaman checkout multi-step dengan validasi form`
9. `Feat: simulasi payment gateway PayPal`
10. `Style: responsive design untuk tablet dan mobile`
11. `Docs: tambahkan Business Overview dan README`
12. `Chore: integrasi Google Analytics (dummy) dan finalisasi sebelum deploy`

---

## 👥 Kontribusi Tim

*(Isi bagian ini dengan nama anggota tim dan pembagian tugas masing-masing jika dikerjakan secara berkelompok, maksimal 3 orang sesuai persyaratan proyek.)*

| Nama | Peran | Kontribusi |
|---|---|---|
| _Nama Anggota 1_ | _Front-end Developer_ | _Struktur HTML & komponen UI_ |
| _Nama Anggota 2_ | _Front-end Developer_ | _Logika JavaScript & interaktivitas_ |
| _Nama Anggota 3_ | _Business Analyst / Designer_ | _Dokumentasi bisnis & desain visual_ |

---

## 📄 Lisensi

Proyek ini dibuat untuk keperluan pembelajaran/akademik. Silakan gunakan, modifikasi, dan kembangkan sesuai kebutuhan.

---

## 📚 Dokumentasi Lengkap

Untuk detail aspek bisnis (target pasar, analisis kompetitor, model bisnis, strategi harga, rencana SEO & keamanan, serta rencana analytics), lihat:

➡️ **[docs/BUSINESS_OVERVIEW.md](docs/BUSINESS_OVERVIEW.md)**

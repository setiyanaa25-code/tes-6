# Business Overview — Langkah Senja

> Dokumen ini merupakan bagian dari proyek **Langkah Senja**, sebuah website e-commerce outdoor gear yang dibangun menggunakan HTML, CSS, dan JavaScript murni (vanilla). Dokumen ini menjelaskan aspek bisnis di balik produk teknis yang telah dibangun.

---

## 1. Profil Bisnis

### Nama Bisnis
**Langkah Senja**

### Deskripsi
Langkah Senja adalah toko outdoor gear daring yang menjual peralatan pendakian dan camping berkualitas — mulai dari tenda, tas carrier, sleeping bag, pakaian outdoor, hingga peralatan masak dan aksesoris pendakian. Nama "Langkah Senja" merepresentasikan perjalanan: setiap langkah pendaki punya cerita, dan senja adalah momen paling dikenang dalam setiap perjalanan — saat lelahnya perjalanan terbayar oleh pemandangan.

### Value Proposition
- **Gear teruji lapangan** — produk diseleksi berdasarkan pengalaman nyata di jalur pendakian Indonesia, bukan sekadar spesifikasi di atas kertas.
- **Harga transparan dan kompetitif** — tanpa biaya tersembunyi, dengan promo dan diskon yang jelas terlihat di setiap produk.
- **Pengalaman belanja yang personal** — kurasi kategori yang jelas dan deskripsi produk yang ramah, layaknya rekomendasi dari sesama pendaki, bukan katalog generik.
- **Kontribusi pada konservasi** — sebagian hasil penjualan dialokasikan ke program pelestarian jalur pendakian, menciptakan ikatan emosional dengan pelanggan yang peduli lingkungan.

---

## 2. Target Market & Segmentasi Pelanggan

### Target Market Utama
1. **Pendaki pemula (usia 18–28 tahun)** — mahasiswa dan pekerja muda yang baru mulai aktivitas outdoor, mencari gear dengan harga terjangkau namun tetap layak dipakai (entry-level hingga mid-range).
2. **Pendaki menengah/reguler (usia 25–40 tahun)** — sudah rutin mendaki atau camping, mencari peningkatan kualitas gear (upgrade dari starter pack ke gear yang lebih tahan lama).
3. **Komunitas & klub pendakian** — segmen B2B kecil yang berpotensi melakukan pembelian dalam jumlah (group buying untuk acara/ekspedisi komunitas).

### Segmentasi berdasarkan Perilaku
| Segmen | Karakteristik | Kebutuhan Utama |
|---|---|---|
| Pemula | Sensitif harga, mencari ulasan & panduan | Paket starter, panduan ukuran/pemilihan produk |
| Reguler/Hobi | Loyal pada brand yang terpercaya | Kualitas, durabilitas, variasi kategori |
| Komunitas | Pembelian dalam jumlah, butuh kecepatan respons | Diskon grup, ketersediaan stok |

### Demografi & Geografi
Berbasis di Bandung dengan target pengiriman ke seluruh Indonesia, dengan fokus geografis awal di kota-kota dengan akses gunung populer: Bandung, Malang, Yogyakarta, Bogor, dan Jakarta sebagai pasar dengan daya beli tinggi namun akses gunung yang lebih jauh (sehingga lebih bergantung pada belanja daring).

---

## 3. Analisis Pasar & Kompetitor

### Analisis Pasar Singkat
Industri outdoor gear di Indonesia tumbuh seiring meningkatnya popularitas aktivitas pendakian dan camping di kalangan muda, didorong oleh tren media sosial (konten pendakian di Instagram/TikTok) dan semakin banyaknya jalur wisata alam yang dibuka serta dikelola dengan baik. Permintaan bergeser dari sekadar "ikut tren" menjadi kebutuhan gear yang lebih fungsional dan tahan lama, membuka peluang bagi toko niche yang fokus pada kurasi kualitas dibanding sekadar variasi jumlah produk.

### Kompetitor & Diferensiasi

| Aspek | Kompetitor Marketplace Besar (Tokopedia/Shopee generik) | Toko Outdoor Spesialis Lain | **Langkah Senja** |
|---|---|---|---|
| Kurasi produk | Sangat luas, kualitas bervariasi | Fokus brand tertentu | Kurasi lintas brand, fokus kebutuhan medan |
| Identitas brand | Minim/tidak ada | Fungsional, jarang naratif | Naratif & emosional (perjalanan, senja) |
| Edukasi pembeli | Terbatas pada deskripsi singkat | Bervariasi | Deskripsi naratif + spesifikasi lengkap per produk |
| Kontribusi sosial | Umumnya tidak ada | Jarang dikomunikasikan | Kontribusi konservasi jalur sebagai bagian brand |

**Diferensiasi utama**: Langkah Senja tidak memposisikan diri sebagai marketplace serba-ada, melainkan sebagai *kurator* — toko yang dipercaya karena pemilihan produknya, bukan jumlahnya. Identitas visual dan naratif yang konsisten (gaya "jurnal ekspedisi") menjadi pembeda dari toko outdoor yang umumnya tampil generik.

---

## 4. Strategi Manajemen Produk & Katalog

### Struktur Kategori
Katalog dibagi menjadi 6 kategori utama agar navigasi tetap sederhana namun mencakup kebutuhan inti pendakian:
1. **Tenda & Shelter** — tenda, flysheet
2. **Tas & Carrier** — carrier, daypack
3. **Sleeping Gear** — sleeping bag, matras angin
4. **Pakaian Outdoor** — jaket, sepatu trekking
5. **Peralatan & Aksesoris** — headlamp, filter air, trekking pole
6. **Memasak & Logistik** — kompor portable

### Strategi Deskripsi & Visual Produk
Setiap produk memiliki dua lapis informasi:
- **Deskripsi singkat** (untuk grid katalog) — satu kalimat yang menonjolkan manfaat utama, bukan sekadar nama teknis.
- **Deskripsi lengkap + spesifikasi** (untuk halaman/modal detail) — narasi penggunaan di lapangan, dilengkapi spesifikasi teknis (berat, material, kapasitas) agar pembeli bisa membandingkan secara objektif.

Visual produk menggunakan ilustrasi vektor bergaya "sketsa garis" yang konsisten di seluruh katalog — pilihan ini menghindari ketergantungan pada foto produk yang belum tersedia di tahap awal bisnis, sekaligus memperkuat identitas visual yang khas dan tidak generik.

### Manajemen Stok & Penambahan Produk (Rencana ke Depan)
Pada tahap MVP ini, data produk dikelola secara statis di dalam kode (`js/products.js`). Untuk skala produksi, rencana pengembangan meliputi migrasi ke backend/CMS sederhana (mis. Headless CMS atau database) agar tim non-teknis dapat menambah/mengubah produk tanpa menyentuh kode.

---

## 5. Model Bisnis & Revenue Stream

### Model Bisnis
Langkah Senja beroperasi dengan model **B2C e-commerce retail** — membeli stok dari distributor/brand outdoor gear lokal maupun impor, kemudian menjualnya kembali dengan margin melalui platform sendiri (bukan reseller marketplace murni), agar memiliki kendali penuh atas pengalaman pelanggan dan data pelanggan.

### Revenue Stream
1. **Penjualan produk (utama)** — margin dari selisih harga beli grosir dan harga jual eceran, dengan rata-rata margin kategori outdoor gear berkisar 20–40%.
2. **Ongkos kirim** — sebagian dikenakan sebagai biaya layanan tambahan (tidak murni pass-through), menjadi kontribusi kecil terhadap revenue.
3. **Bundling/paket starter** (rencana lanjutan) — menjual paket gabungan (mis. "Paket Pendaki Pemula": tenda + sleeping bag + headlamp) dengan harga lebih menarik dibanding beli satuan, mendorong nilai transaksi rata-rata (AOV) lebih tinggi.
4. **Kemitraan komunitas** (rencana lanjutan) — kerja sama dengan komunitas/klub pendakian untuk pembelian grup dengan harga khusus.

---

## 6. Strategi Harga, Promosi, dan Diskon

### Strategi Harga
Menggunakan pendekatan **value-based pricing** — harga ditetapkan berdasarkan persepsi nilai dan kualitas produk (bukan sekadar harga termurah di pasar), didukung oleh deskripsi dan narasi produk yang meyakinkan pembeli bahwa harga sepadan dengan kualitas dan daya tahan gear.

Rentang harga produk saat ini: **Rp145.000 – Rp1.250.000**, mencakup kebutuhan dari aksesoris kecil hingga gear utama (tenda, carrier), agar dapat menjangkau baik pembeli starter maupun pembeli yang mencari upgrade.

### Strategi Promosi
- **Diskon produk tertentu** — ditandai badge "Diskon" pada produk dengan harga coret, menciptakan urgensi dan daya tarik visual di katalog.
- **Kode promo** — sistem kode promo (contoh: `SENJA10` untuk diskon 10%, `GUNUNG25K` untuk potongan tetap Rp25.000) yang dapat digunakan saat checkout, cocok untuk kampanye musiman atau kolaborasi dengan content creator outdoor.
- **Badge sosial-proof** — label "Terlaris" dan "Rating Tertinggi" pada produk untuk memanfaatkan efek bukti sosial dalam mendorong keputusan beli.
- **Newsletter** — pengumpulan email pelanggan melalui formulir berlangganan untuk kampanye promo musim pendakian berikutnya (re-engagement berbiaya rendah).

### Strategi Diskon
Diskon diterapkan secara selektif pada produk dengan perputaran stok tinggi (kompor, headlamp) untuk mendorong volume penjualan, serta pada produk premium (carrier, sepatu trekking) secara musiman untuk mendorong percobaan produk oleh segmen yang lebih sensitif harga.

---

## 7. Proses Checkout & Simulasi Payment Gateway

### Alur Checkout
Proses checkout dirancang dalam **4 langkah** agar pelanggan tidak merasa kewalahan (mengurangi cart abandonment):
1. **Keranjang** — tinjau produk, ubah jumlah, terapkan kode promo.
2. **Data Pengiriman** — formulir alamat dan pilihan metode pengiriman (Reguler/Express/Same Day), dengan validasi input secara real-time.
3. **Pembayaran** — simulasi gateway PayPal.
4. **Konfirmasi** — nomor pesanan unik sebagai bukti transaksi berhasil.

### Simulasi Payment Gateway: PayPal
Proyek ini menggunakan **simulasi PayPal** (bukan integrasi nyata) untuk mendemonstrasikan alur pembayaran tanpa memerlukan kredensial merchant sungguhan. Pada implementasi produksi sesungguhnya, integrasi akan dilakukan melalui:
- **PayPal Checkout SDK / REST API** — untuk memproses pembayaran kartu maupun saldo PayPal pelanggan secara aman, dengan transaksi diproses di sisi server (bukan client-side) demi keamanan.
- Verifikasi pembayaran melalui **webhook PayPal (IPN/Webhooks)** sebelum status pesanan diubah menjadi "Dibayar" di sistem.
- Penyimpanan data sensitif (jika ada) akan mengikuti standar **PCI-DSS**, meski pada praktiknya PayPal menangani sebagian besar data kartu sehingga toko tidak perlu menyimpan data kartu secara langsung.

Catatan penting: simulasi ini **tidak memproses transaksi nyata** dan tidak mengirimkan data apapun ke server PayPal — seluruh proses (termasuk delay "memproses pembayaran") berjalan di sisi browser pengguna untuk keperluan demonstrasi.

---

## 8. Rencana SEO, Keamanan, dan Pemeliharaan

### Rencana SEO
- **On-page SEO**: setiap halaman memiliki tag `<title>` dan `<meta description>` yang unik dan relevan dengan kata kunci (mis. "outdoor gear", "tenda pendakian", "carrier 60 liter").
- **Struktur URL & semantik HTML**: penggunaan heading (`h1`–`h3`) yang terstruktur, atribut `alt`/`aria-label` pada elemen visual, dan markup semantik (`<header>`, `<footer>`, `<nav>`, `<article>`) untuk membantu mesin pencari memahami konten.
- **Kecepatan halaman**: aset CSS/JS diorganisir secara modular dan ringan (tanpa framework berat), serta ilustrasi produk menggunakan SVG (vektor ringan) bukan gambar raster besar, agar waktu muat halaman tetap cepat — faktor penting untuk SEO dan pengalaman pengguna mobile.
- **Konten blog/jurnal pendakian (rencana lanjutan)**: artikel seputar tips pendakian dan gear akan ditambahkan untuk menangkap kata kunci pencarian informasional (top-of-funnel), bukan hanya kata kunci transaksional.

### Rencana Keamanan
- **HTTPS wajib** saat deployment (GitHub Pages secara default menyediakan HTTPS).
- **Validasi input di sisi client** (sudah diimplementasikan) sebagai lapisan pertama, dengan catatan bahwa **validasi di sisi server tetap wajib** pada implementasi backend nyata (validasi client-side dapat dilewati pengguna yang memodifikasi kode).
- **Tidak menyimpan data sensitif pembayaran** di localStorage maupun database sendiri — mengandalkan PayPal sebagai pihak yang menangani data kartu/pembayaran.
- **Sanitasi data pelanggan** sebelum disimpan ke database (pada implementasi backend) untuk mencegah serangan injeksi.

### Rencana Pemeliharaan
- **Pembaruan katalog rutin** — menambah/menghapus produk dan memperbarui status stok secara berkala (mingguan/bulanan).
- **Monitoring performa & bug** — pengecekan rutin terhadap error JavaScript dan kompatibilitas browser, terutama setelah perubahan kode.
- **Backup data** — setelah migrasi ke backend, pencadangan database pelanggan dan pesanan dilakukan secara terjadwal.
- **Pembaruan dependensi** — jika ke depan menggunakan library tambahan, dependensi diperbarui secara berkala untuk menutup celah keamanan.

---

## 9. Rencana Penggunaan Data Analytics untuk Pengambilan Keputusan

Website ini menyertakan integrasi **Google Analytics (dummy/simulasi)** melalui Google tag (`gtag.js`) di setiap halaman. Pada implementasi produksi, Measurement ID dummy (`G-XXXXXXXXXX`) akan diganti dengan ID asli dari akun GA4 milik bisnis.

### Metrik Utama yang Akan Dipantau

| Metrik | Definisi | Kegunaan untuk Bisnis |
|---|---|---|
| **Bounce Rate** | Persentase pengunjung yang meninggalkan situs setelah hanya melihat satu halaman | Mengindikasikan apakah halaman arrival (terutama homepage & halaman kampanye iklan) cukup menarik dan relevan |
| **Conversion Rate** | Persentase pengunjung yang menyelesaikan pembelian dari total pengunjung | Metrik inti keberhasilan bisnis; dipantau per kampanye/sumber traffic untuk menilai ROI pemasaran |
| **Cart Abandonment Rate** | Persentase pengguna yang menambah produk ke keranjang namun tidak menyelesaikan checkout | Mengidentifikasi titik gesekan (friction point) dalam alur checkout 4 langkah, misalnya step mana yang paling banyak ditinggalkan |
| **Average Order Value (AOV)** | Rata-rata nilai transaksi per pesanan | Mengevaluasi efektivitas strategi bundling/upsell dan menentukan ambang batas promo (mis. "gratis ongkir di atas Rp500.000") |
| **Produk Terpopuler/Halaman Terpopuler** | Produk & halaman dengan jumlah tampilan/klik tertinggi | Menjadi dasar keputusan stok, produk mana yang perlu ditambah variasinya, dan produk mana yang perlu promosi ekstra |
| **Sumber Traffic (Acquisition)** | Asal pengunjung (organik, sosial media, langsung, referral) | Mengarahkan alokasi anggaran pemasaran ke kanal yang paling efektif |
| **Waktu di Halaman (Engagement Time)** | Rata-rata durasi pengunjung berada di suatu halaman | Mengukur seberapa menarik konten deskripsi produk atau halaman kategori |
| **Tingkat Penggunaan Filter/Search** | Frekuensi penggunaan fitur filter kategori, harga, dan pencarian | Memahami pola pencarian pelanggan untuk menyempurnakan struktur kategori dan menambah produk yang sering dicari namun belum tersedia |

### Bagaimana Data Ini Digunakan dalam Pengambilan Keputusan
- Jika **bounce rate** tinggi pada halaman katalog → meninjau ulang desain visual atau kecepatan muat halaman.
- Jika **cart abandonment** tinggi pada step pembayaran → menyederhanakan formulir atau menambah opsi metode pembayaran.
- Jika **produk tertentu** memiliki tampilan tinggi namun konversi rendah → meninjau ulang harga, deskripsi, atau menambahkan ulasan pelanggan sebagai social proof.
- Data **sumber traffic** dengan konversi terbaik akan menjadi prioritas anggaran pemasaran digital ke depan (misalnya jika traffic dari Instagram terbukti menghasilkan konversi lebih tinggi dibanding pencarian Google, anggaran iklan dapat dialihkan).

---

## 10. Ringkasan Teknis Singkat (Referensi)

- **Teknologi**: HTML5, CSS3 (Flexbox & Grid), JavaScript ES6+ (vanilla, tanpa framework).
- **Struktur folder**: `index.html`, `katalog.html`, `checkout.html`, `css/style.css`, `js/` (modular per fitur: `products.js`, `product-icons.js`, `cart.js`, `catalog.js`, `checkout.js`, `main.js`), `docs/` (dokumentasi bisnis ini).
- **Penyimpanan data keranjang**: `localStorage` browser, dengan key `langkahSenja_cart`.
- **Hosting**: GitHub Pages (lihat README.md di root proyek untuk instruksi deployment).

---

*Dokumen ini disusun sebagai bagian dari pemenuhan persyaratan proyek akademik/portofolio dan dapat dikembangkan lebih lanjut sesuai kebutuhan bisnis riil.*

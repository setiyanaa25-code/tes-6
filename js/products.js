/* ==========================================================================
   PRODUCTS.JS
   Data produk Langkah Senja. Dalam aplikasi nyata, data ini akan diambil
   dari API/database backend. Untuk proyek ini, data disimpan sebagai
   array statis agar website tetap berjalan dengan HTML/CSS/JS murni
   (tanpa backend) sesuai persyaratan proyek.
   ========================================================================== */

const PRODUCTS = [
  {
    id: "ls-001",
    nama: "Tenda Dome Tendaki Borneo 4",
    kategori: "tenda",
    harga: 850000,
    hargaCoret: 1050000,
    rating: 4.8,
    terjual: 312,
    deskripsiSingkat: "Tenda dome 4 orang, tahan angin & hujan, setup 5 menit.",
    deskripsi: "Tenda dome kapasitas 4 orang dari Tendaki seri Borneo dengan double-layer waterproof rating 3000mm. Frame fiberglass yang ringan namun kokoh menghadapi angin gunung. Cocok untuk pendakian 2D1N hingga ekspedisi multi-hari. Termasuk footprint dan tas bawaan kompresi.",
    spesifikasi: ["Kapasitas: 4 orang", "Berat: 2.8 kg", "Material: Polyester 75D + Fiberglass pole", "Waterproof: 3000mm", "Warna: Biru Petrol / Kuning"],
    badge: "Terlaris",
    image: "images/products/tenda-dome-borneo.webp"
  },
  {
    id: "ls-002",
    nama: "Carrier Gregory Deva 60L",
    kategori: "tas",
    harga: 3200000,
    hargaCoret: null,
    rating: 4.9,
    terjual: 245,
    deskripsiSingkat: "Tas carrier 60 liter Gregory Deva dengan rangka adjustable & rain cover.",
    deskripsi: "Carrier premium 60 liter dari Gregory seri Deva dengan sistem back panel FreeFloat yang dapat disesuaikan untuk berbagai tinggi tubuh. Dilengkapi hip belt empuk berkontur untuk distribusi beban optimal saat trekking jarak jauh.",
    spesifikasi: ["Kapasitas: 60 Liter", "Berat: 2.1 kg", "Material: Nylon 100D Robic", "Fitur: FreeFloat suspension, hydration compatible", "Warna: Phantom Black"],
    badge: null,
    image: "images/products/carrier-gregory-deva-60l.webp"
  },
  {
    id: "ls-003",
    nama: "Sleeping Bag Soleil 350 Mummy",
    kategori: "tidur",
    harga: 480000,
    hargaCoret: 600000,
    rating: 4.6,
    terjual: 189,
    deskripsiSingkat: "Sleeping bag mummy Soleil 350 untuk suhu dingin hingga -5°C.",
    deskripsi: "Sleeping bag tipe mummy Soleil 350 dengan insulasi hollow fiber premium, nyaman digunakan pada suhu hingga -5°C. Lapisan dalam lembut anti-alergi dengan warna biru cobalt yang ikonik. Kompresi pack kecil agar mudah dibawa dalam carrier.",
    spesifikasi: ["Suhu nyaman: -5°C s/d 10°C", "Berat: 1.2 kg", "Tipe: Mummy", "Material luar: Ripstop Nylon", "Warna: Biru Cobalt / Oranye"],
    badge: "Diskon",
    image: "images/products/sleeping-bag-soleil-350.webp"
  },
  {
    id: "ls-004",
    nama: "Jaket Arc'teryx Beta AR Gore-Tex",
    kategori: "pakaian",
    harga: 8500000,
    hargaCoret: 9500000,
    rating: 4.9,
    terjual: 87,
    deskripsiSingkat: "Jaket Gore-Tex 3-layer, waterproof & windproof untuk segala medan.",
    deskripsi: "Jaket teknis premium Arc'teryx Beta AR dengan teknologi Gore-Tex Pro 3-layer, memberikan perlindungan total dari angin dan hujan di medan paling ekstrem. Didesain dengan potongan Athletic Fit untuk mobilitas penuh saat climbing dan hiking.",
    spesifikasi: ["Material: Gore-Tex Pro 3-layer", "Berat: 475 gram", "Fitur: Laminated pit-zip, helmet compatible hood", "Ukuran: XS - XXL", "Warna: Black"],
    badge: "Premium",
    image: "images/products/jaket-arcteryx-beta-ar.webp"
  },
  {
    id: "ls-005",
    nama: "Kompor TaffSport 5 Burner Ultralight",
    kategori: "memasak",
    harga: 175000,
    hargaCoret: null,
    rating: 4.7,
    terjual: 530,
    deskripsiSingkat: "Kompor portable 5 tungku lipat, daya 8800W, tahan angin.",
    deskripsi: "Kompor gas portable TaffSport dengan 5 tungku bertenaga tinggi 8800W, cocok untuk memasak cepat di camp. Desain lipat yang ringkas dengan windshield bawaan agar api tetap stabil di segala kondisi cuaca.",
    spesifikasi: ["Berat: 285 gram", "Material: Stainless steel + Alloy", "Daya output: 8800W", "Kompatibel: Tabung gas kanister & selang", "Termasuk: Tas pelindung"],
    badge: "Rating Tertinggi",
    image: "images/products/kompor-taffsport-5-burner.jpg"
  },
  {
    id: "ls-006",
    nama: "Headlamp Black Diamond Storm 450",
    kategori: "peralatan",
    harga: 680000,
    hargaCoret: 750000,
    rating: 4.8,
    terjual: 278,
    deskripsiSingkat: "Headlamp LED 450 lumens, waterproof IPX8, 4 mode cahaya.",
    deskripsi: "Headlamp andalan Black Diamond seri Storm 450 dengan output cahaya hingga 450 lumens dan ketahanan air IPX8 (tahan rendam hingga 1 meter). 4 mode pencahayaan termasuk lampu merah malam dan strobo darurat. Cocok untuk pendakian malam dan kondisi hujan.",
    spesifikasi: ["Output: 450 lumens", "Mode: Full / Dim / Red / Strobe", "Tahan air: IPX8", "Baterai: 3x AAA (termasuk)", "Berat: 110 gram"],
    badge: "Diskon",
    image: "images/products/headlamp-black-diamond-storm-450.webp"
  },
  {
    id: "ls-007",
    nama: "Matras Angin Inflatable Rhombus",
    kategori: "tidur",
    harga: 320000,
    hargaCoret: null,
    rating: 4.4,
    terjual: 156,
    deskripsiSingkat: "Matras angin ultralight dengan pompa kaki bawaan, anti bocor.",
    deskripsi: "Matras angin inflatable dengan desain romboid premium dan pompa kaki bawaan — tidak perlu meniup manual. Teknologi TPU anti bocor memberikan kenyamanan tidur tanpa menambah beban carrier. Dilengkapi bantal terintegrasi di bagian kepala.",
    spesifikasi: ["Berat: 520 gram", "Dimensi tergelar: 190 x 60 cm", "Material: TPU laminated nylon", "Fitur: Built-in foot pump, integrated pillow", "Warna: Navy Blue"],
    badge: null,
    image: "images/products/matras-angin-inflatable-rhombus.jpg"
  },
  {
    id: "ls-008",
    nama: "Sepatu Lafuma Women's Mid Climactive",
    kategori: "pakaian",
    harga: 950000,
    hargaCoret: 1150000,
    rating: 4.6,
    terjual: 143,
    deskripsiSingkat: "Sepatu hiking wanita Lafuma, waterproof Climactive, grip kuat.",
    deskripsi: "Sepatu hiking wanita Lafuma dengan teknologi Climactive waterproof yang menjaga kaki tetap kering sepanjang jalur. Outsole grip multi-arah untuk medan berbatu dan licin, dengan desain ramping yang tetap stylish untuk aktivitas outdoor harian.",
    spesifikasi: ["Material upper: Suede + Mesh breathable", "Outsole: Rubber grip multi-directional", "Fitur: Climactive waterproof membrane", "Ukuran: 36 - 42 (wanita)", "Warna: Black / Aqua"],
    badge: "Diskon",
    image: "images/products/sepatu-lafuma-womens-mid.jpg"
  },
  {
    id: "ls-009",
    nama: "Sepatu Trail Arc'teryx Aerios FL GTX",
    kategori: "pakaian",
    harga: 3200000,
    hargaCoret: null,
    rating: 4.8,
    terjual: 95,
    deskripsiSingkat: "Sepatu trail running Arc'teryx GORE-TEX, ringan & responsif.",
    deskripsi: "Sepatu trail running teknis Arc'teryx Aerios FL GTX dengan lapisan GORE-TEX untuk proteksi penuh dari cuaca. Bobot ultra-ringan dengan outsole Vibram Megagrip memberikan traksi luar biasa di segala permukaan basah maupun kering.",
    spesifikasi: ["Material upper: Mesh + GORE-TEX", "Outsole: Vibram Megagrip", "Fitur: GORE-TEX waterproof, ultra-lightweight", "Ukuran: 39 - 46", "Warna: Black"],
    badge: "Rating Tertinggi",
    image: "images/products/sepatu-arcteryx-aerios-fl-gtx.jpeg"
  },
  {
    id: "ls-010",
    nama: "Trekking Pole Tripole Foldable Cork",
    kategori: "peralatan",
    harga: 290000,
    hargaCoret: null,
    rating: 4.5,
    terjual: 203,
    deskripsiSingkat: "Tongkat trekking lipat Tripole, gagang gabus, adjustable.",
    deskripsi: "Sepasang trekking pole Tripole dengan sistem fold 3-segmen yang ringkas dibawa. Gagang gabus natural nyaman di tangan dan menyerap keringat, dengan wrap neoprene di bawah gagang untuk genggaman tambahan di tanjakan.",
    spesifikasi: ["Material: Aluminium alloy", "Panjang: Adjustable 65-130 cm", "Berat per pasang: 490 gram", "Grip: Cork + Neoprene wrap", "Termasuk: Tip karet & tas penyimpanan"],
    badge: null,
    image: "images/products/trekking-pole-tripole.webp"
  },
  {
    id: "ls-011",
    nama: "Flysheet Alltrek 3x3m Tarp",
    kategori: "tenda",
    harga: 295000,
    hargaCoret: 350000,
    rating: 4.6,
    terjual: 134,
    deskripsiSingkat: "Flysheet tarp Alltrek 3x3m serbaguna, tahan hujan & UV.",
    deskripsi: "Flysheet tarp Alltrek berukuran 3x3 meter yang multifungsi — dapat digunakan sebagai peneduh camp, tenda darurat, atau pelindung tambahan tenda utama saat hujan deras. Material ripstop cream yang tahan UV dan air.",
    spesifikasi: ["Dimensi: 3 x 3 meter", "Berat: 600 gram", "Material: Ripstop nylon waterproof + UV coating", "Termasuk: 8 guyline + 6 stake + tiang", "Warna: Krem / Sand"],
    badge: "Diskon",
    image: "images/products/flysheet-alltrek.webp"
  },
  {
    id: "ls-012",
    nama: "Daypack Deuter Futura 26SL",
    kategori: "tas",
    harga: 1450000,
    hargaCoret: null,
    rating: 4.7,
    terjual: 221,
    deskripsiSingkat: "Daypack 26L Deuter Futura SL khusus wanita, back system Aircomfort.",
    deskripsi: "Daypack Deuter Futura 26SL dirancang khusus untuk anatomi wanita dengan back system Aircomfort yang memungkinkan sirkulasi udara optimal di punggung. Cocok untuk hiking satu hari, trail ringan, atau penggunaan harian.",
    spesifikasi: ["Kapasitas: 26 Liter", "Berat: 1.1 kg", "Material: Polyamide 200D", "Fitur: Aircomfort back system, hydration compatible", "Warna: Black"],
    badge: null,
    image: "images/products/daypack-deuter-futura-26sl.webp"
  }
];

/* Helper: format angka ke Rupiah */
function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

/* Helper: ambil produk berdasarkan ID */
function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id);
}

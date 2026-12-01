export const portfolioCategories = [
  "Semua",
  "Branding & Visual",
  "Konten & Media Sosial",
  "UI/UX & Toko Online",
  "Website & Digital",
  "Edukasi & Pendampingan",
];

export const CROP_RATIOS = [
  { id: "4:3", label: "4:3 Standar", className: "aspect-[4/3]" },
  { id: "1:1", label: "1:1 Kotak", className: "aspect-square" },
  { id: "16:10", label: "16:10 Lebar", className: "aspect-[16/10]" },
];

export const statusStyles = {
  "Proyek Nyata": {
    bg: "#66CC69",
    text: "#231F20",
    border: "#231F20",
    tag: "TERVERIFIKASI",
    description:
      "Studi kasus nyata pelaksanaan proyek bersama pelaku usaha.",
  },
  Konsep: {
    bg: "#E5E56E",
    text: "#231F20",
    border: "#231F20",
    tag: "EKSPLORASI KONSEP",
    description:
      "Rancangan konsep visual dan komunikasi pemasaran produk (bukan dokumentasi proyek klien live).",
  },
  Simulasi: {
    bg: "#245B8F",
    text: "#FFFFFF",
    border: "#245B8F",
    tag: "SIMULASI KAPABILITAS",
    description:
      "Simulasi artefak kerja digital dan modul edukasi untuk mendemonstrasikan standar deliverable.",
  },
};

export const portfolioProjects = [
  {
    id: "fresh-bite",
    title: "Fresh Bite",
    subtitle: "Branding, Kemasan & Aktivasi Promo UMKM Kuliner",
    status: "Proyek Nyata",
    categories: ["Branding & Visual", "Konten & Media Sosial"],
    clientType: "UMKM Kuliner Kemasan",
    periodLabel: "Event Wisuda UNNES",
    summary:
      "Studi kasus nyata pendampingan UMKM kuliner Fresh Bite mencakup identitas visual, desain kemasan & label, konten bulanan, hingga aktivasi materi promosi event wisuda UNNES dengan hasil 100% habis terjual.",
    challenge:
      "Produk kuliner rumahan Fresh Bite perlu tampil menonjol, higienis, dan meyakinkan di momen keramaian event wisuda UNNES agar mudah dikenali pembeli dalam waktu singkat serta mendorong pembelian paket secara cepat.",
    solution:
      "Tim menyusun identitas visual yang segar, merancang label kemasan yang jelas dan menarik perhatian, menyiapkan materi promosi cetak maupun digital khusus momentum wisuda, serta menyelaraskan komunikasi konten media sosial.",
    servicesUsed: [
      "Logo & Identitas Visual",
      "Desain Kemasan & Label",
      "Paket Konten Bulanan",
      "Desain Promo & Event",
    ],
    metrics: [
      {
        value: "87",
        label: "Produk / Paket Terjual",
        detail: "Total unit produk dan paket yang terjual selama periode aktivasi",
      },
      {
        value: "100%",
        label: "Habis Terjual",
        detail: "Seluruh stok terjual habis saat event wisuda UNNES",
      },
      {
        value: "Rp767.000",
        label: "Omzet Tercatat",
        detail: "Pendapatan kotor yang tercatat dari penjualan proyek",
      },
      {
        value: "~25%",
        label: "Margin Keuntungan",
        detail: "Margin sekitar 25% dari total penjualan produk/paket",
      },
    ],
    photoMeta: {
      "01-open-po-sandwich.jpg": {
        caption: "Poster Open Pre-Order Sandwich Fresh Bite (UNNES)",
        alt: "Poster Open Pre-Order Sandwich Fresh Bite daerah UNNES dan sekitarnya",
        cropPosition: "object-center",
      },
      "02-daftar-harga-satuan-bundle.jpg": {
        caption: "Daftar Harga Satuan & Bundle Fresh Bite",
        alt: "Poster daftar harga satuan dan paket bundle Fresh Bite",
        cropPosition: "object-center",
      },
      "03-promo-order-sandwich.jpg": {
        caption: "Konten Promo Order Our Sandwich (Real Pict)",
        alt: "Poster promosi foto asli produk sandwich Fresh Bite",
        cropPosition: "object-center",
      },
      "04-dokumentasi-produk-kemasan.jpg": {
        caption: "Dokumentasi Produk Sandwich & Minuman Berlabel Fresh Bite",
        alt: "Kolase foto produk sandwich dan minuman botol berlabel Fresh Bite",
        cropPosition: "object-center",
      },
      "05-testimoni-pembeli-transaksi.jpg": {
        caption: "Dokumentasi Pembeli & Bukti Transaksi Fresh Bite",
        alt: "Kolase foto pelanggan dan bukti transaksi pembelian Fresh Bite",
        cropPosition: "object-center",
      },
    },
    placeholderPhotos: [
      {
        id: "fb-slot-1",
        filename: "01-logo-identitas.jpg",
        alt: "Slot foto Logo dan Identitas Visual Fresh Bite",
        caption: "Logo & Identitas Visual Fresh Bite",
        cropPosition: "object-center",
        expectedPath: "public/portfolio/fresh-bite/",
      },
      {
        id: "fb-slot-2",
        filename: "02-kemasan-label.jpg",
        alt: "Slot foto Desain Kemasan dan Label Fresh Bite",
        caption: "Desain Kemasan & Label Produk",
        cropPosition: "object-center",
        expectedPath: "public/portfolio/fresh-bite/",
      },
      {
        id: "fb-slot-3",
        filename: "03-konten-sosmed.jpg",
        alt: "Slot foto Materi Konten Media Sosial Fresh Bite",
        caption: "Materi Konten Media Sosial",
        cropPosition: "object-center",
        expectedPath: "public/portfolio/fresh-bite/",
      },
      {
        id: "fb-slot-4",
        filename: "04-aktivasi-wisuda-unnes.jpg",
        alt: "Slot foto Dokumentasi Event Wisuda UNNES Fresh Bite",
        caption: "Aktivasi Promo Event Wisuda UNNES",
        cropPosition: "object-center",
        expectedPath: "public/portfolio/fresh-bite/",
      },
      {
        id: "fb-slot-5",
        filename: "05-produk-paket-siap-jual.jpg",
        alt: "Slot foto Paket Produk Fresh Bite Siap Jual",
        caption: "Dokumentasi Paket Produk Siap Jual",
        cropPosition: "object-center",
        expectedPath: "public/portfolio/fresh-bite/",
      },
    ],
    galleryPanels: [
      {
        id: "fb-logo",
        badge: "Proyek Nyata: Preview Komponen",
        title: "Logo & Identitas Visual Fresh Bite",
        subtitle: "Sistem warna segar, tipografi mudah dibaca pada jarak dekat maupun media sosial.",
        accent: "#66CC69",
        highlights: ["Logotype Fresh Bite", "Palet warna segar higienis", "Penerapan stempel & stiker"],
      },
      {
        id: "fb-packaging",
        badge: "Proyek Nyata: Preview Komponen",
        title: "Desain Kemasan & Label Produk",
        subtitle: "Label kemasan informatif yang menonjolkan nama produk dan daya tarik paket.",
        accent: "#E5E56E",
        highlights: ["Label depan kemasan", "Informasi varian rasa", "Layout siap cetak"],
      },
      {
        id: "fb-content",
        badge: "Proyek Nyata: Preview Komponen",
        title: "Materi Konten Media Sosial",
        subtitle: "Pola konten terstruktur untuk membangun minat sebelum hari event.",
        accent: "#D30B40",
        highlights: ["Teaser pra-event", "Katalog paket pilihan", "Info pemesanan langsung"],
      },
      {
        id: "fb-event",
        badge: "Proyek Nyata: Preview Komponen",
        title: "Desain Promo Event Wisuda UNNES",
        subtitle: "Materi promosi tematik yang mendukung capaian 87 paket dan 100% habis terjual.",
        accent: "#245B8F",
        highlights: ["Banner booth event", "Flyer paket wisuda", "Panggilan beli cepat"],
      },
    ],
    beforeAfter: {
      hasPhotos: true,
      note: "Sebanyak 5 materi visual promosi dan dokumentasi produk serta transaksi pelanggan Fresh Bite telah terpasang di galeri ini.",
      beforeSummary:
        "Kemasan polos tanpa label identitas yang seragam dan promosi belum terhubung ke momentum event wisuda secara visual.",
      afterSummary:
        "Hadir dengan identitas logo, label kemasan siap cetak, materi konten bulanan, serta promo tematik event wisuda UNNES: terjual 87 produk/paket (100% habis terjual, omzet Rp767.000, margin ~25%).",
    },
  },
  {
    id: "damar-catering",
    title: "Damar Catering",
    subtitle: "Desain Materi Promosi & Visual Menu Kuliner",
    status: "Proyek Nyata",
    categories: ["Konten & Media Sosial", "Branding & Visual"],
    clientType: "UMKM Kuliner & Katering",
    periodLabel: "Desember 2024",
    summary:
      "Produksi 4 poster promosi media sosial untuk Damar Catering yang menampilkan dua menu unggulan, Ayam Suwir Sambal Balado dan Ayam Suwir Salted Egg, masing-masing dalam dua eksplorasi tata letak.",
    challenge:
      "Menu katering perlu tampil menggugah selera di feed Instagram dengan informasi harga (15k/pc), varian rasa, dan jadwal ketersediaan (12-15 Desember) yang langsung terbaca dalam sekali lihat.",
    solution:
      "Menyusun dua arah visual bernuansa hangat (merah untuk varian pedas sambal balado dan oranye untuk varian gurih salted egg) lengkap dengan lencana harga kontras tinggi, foto hidangan utama, dan elemen dekoratif kuliner.",
    servicesUsed: [
      "Desain Promo & Event",
      "Paket Konten Bulanan",
      "Logo & Identitas Visual",
    ],
    metrics: [
      {
        value: "4 Poster",
        label: "Materi Promosi Menu",
        detail: "Empat desain feed Instagram siap publikasi untuk dua menu utama",
      },
      {
        value: "2 Varian",
        label: "Menu Unggulan",
        detail: "Ayam Suwir Sambal Balado dan Ayam Suwir Salted Egg",
      },
      {
        value: "2 Layout",
        label: "Eksplorasi Komposisi",
        detail: "Dua variasi tata letak berbeda untuk setiap varian menu",
      },
    ],
    photoMeta: {
      "01-menu-pedas-sambal-balado-v1.jpg": {
        caption: "Poster Menu Pedas Spesial: Ayam Suwir Sambal Balado (Layout 1)",
        alt: "Poster promosi Damar Catering Menu Pedas Spesial Ayam Suwir Sambal Balado variasi 1",
        cropPosition: "object-center",
      },
      "02-menu-pedas-sambal-balado-v2.jpg": {
        caption: "Poster Menu Pedas Spesial: Ayam Suwir Sambal Balado (Layout 2)",
        alt: "Poster promosi Damar Catering Menu Pedas Spesial Ayam Suwir Sambal Balado variasi 2",
        cropPosition: "object-center",
      },
      "03-menu-spesial-salted-egg-v1.jpg": {
        caption: "Poster Menu Spesial: Ayam Suwir Salted Egg (Layout 1)",
        alt: "Poster promosi Damar Catering Menu Spesial Ayam Suwir Salted Egg variasi 1",
        cropPosition: "object-center",
      },
      "04-menu-spesial-gurih-salted-egg-v2.jpg": {
        caption: "Poster Menu Spesial Gurih: Ayam Suwir Salted Egg (Layout 2)",
        alt: "Poster promosi Damar Catering Menu Spesial Gurih Ayam Suwir Salted Egg variasi 2",
        cropPosition: "object-center",
      },
    },
    placeholderPhotos: [],
    beforeAfter: {
      hasPhotos: true,
      note: "Galeri menampilkan 4 variasi akhir poster promosi menu Damar Catering untuk dua tema hidangan.",
      beforeSummary:
        "Foto hidangan tanpa bingkai identitas katering, hierarki tipografi promo, maupun penanda jadwal ketersediaan.",
      afterSummary:
        "Tersedia 4 materi poster terkurasi dengan identitas Damar Catering, harga Rp15.000/pc yang menonjol, serta jadwal promo 12-15 Desember 2024.",
    },
  },
  {
    id: "kalola",
    title: "Kalola",
    subtitle: "Konsep Seri 5 Frame Materi Promosi & Mockup Aplikasi UMKM",
    status: "Konsep",
    categories: ["Konten & Media Sosial", "UI/UX & Toko Online"],
    clientType: "Konsep Aplikasi Manajemen Usaha UMKM",
    periodLabel: "Eksplorasi Konsep Desain",
    summary:
      "Kalola adalah rancangan konsep materi promosi aplikasi manajemen usaha UMKM yang disajikan dalam seri lima frame narasi visual beserta preview antarmuka aplikasi.",
    challenge:
      "Pelaku UMKM sering merasa aplikasi pembukuan dan stok terlalu rumit dan teknis. Dibutuhkan narasi visual promosi lima frame yang hangat, runtut, dan langsung menjawab keresahan harian pemilik usaha.",
    solution:
      "Merancang seri 5 frame materi promosi media sosial yang saling menyambung: mulai dari pemetaan masalah pencatatan manual hingga ajakan mencoba antarmuka aplikasi Kalola yang ringkas dan ramah pengguna.",
    servicesUsed: [
      "Paket Konten Bulanan",
      "Desain Promo & Event",
      "Desain UI/UX App/Web",
    ],
    metrics: [
      {
        value: "5 Frame",
        label: "Seri Materi Promosi",
        detail: "Alur cerita visual carousel dari masalah hingga CTA",
      },
      {
        value: "Konsep UI",
        label: "Mockup Aplikasi",
        detail: "Preview antarmuka manajemen stok, kasir, dan arus kas",
      },
      {
        value: "Konsep",
        label: "Status Eksplorasi",
        detail: "Karya konsep internal (bukan proyek klien komersial aktif)",
      },
    ],
    photoMeta: {
      "01-mockup-katalog-kalola.png": {
        caption: "Mockup Mobile Kalola: Katalog Produk & Status Stok",
        alt: "Tampilan mockup layar mobile aplikasi Kalola untuk katalog produk UMKM",
        cropPosition: "object-top",
      },
      "02-fitur-unggulan-kalola.png": {
        caption: "Fitur Unggulan Kalola: Kasir Digital, Stok, Laporan & QRIS",
        alt: "Slide ringkasan empat fitur unggulan aplikasi Kalola",
        cropPosition: "object-top",
      },
    },
    placeholderPhotos: [
      {
        id: "kalola-slot-1",
        filename: "01-frame-problem-hook.jpg",
        alt: "Slot foto Konsep Kalola Frame 01 Problem Hook",
        caption: "Frame 01: Problem Hook Pembukuan UMKM",
        cropPosition: "object-center",
        expectedPath: "public/portfolio/kalola/",
      },
      {
        id: "kalola-slot-2",
        filename: "02-frame-product-intro.jpg",
        alt: "Slot foto Konsep Kalola Frame 02 Product Intro",
        caption: "Frame 02: Perkenalan Asisten Usaha Kalola",
        cropPosition: "object-center",
        expectedPath: "public/portfolio/kalola/",
      },
      {
        id: "kalola-slot-3",
        filename: "03-frame-core-ui.jpg",
        alt: "Slot foto Konsep Kalola Frame 03 Core UI",
        caption: "Frame 03: Pantau Stok & Transaksi",
        cropPosition: "object-center",
        expectedPath: "public/portfolio/kalola/",
      },
      {
        id: "kalola-slot-4",
        filename: "04-frame-arus-kas.jpg",
        alt: "Slot foto Konsep Kalola Frame 04 Arus Kas",
        caption: "Frame 04: Ringkasan Arus Kas & Margin",
        cropPosition: "object-center",
        expectedPath: "public/portfolio/kalola/",
      },
      {
        id: "kalola-slot-5",
        filename: "05-frame-cta-mockup.jpg",
        alt: "Slot foto Konsep Kalola Frame 05 CTA dan Mockup",
        caption: "Frame 05: Ajakan & Mockup Antarmuka",
        cropPosition: "object-center",
        expectedPath: "public/portfolio/kalola/",
      },
    ],
    frames: [
      {
        frame: "Frame 01",
        role: "Problem Hook",
        headline: "Masih Catat Pembukuan Usaha di Kertas?",
        caption:
          "Nota terselip dan stok tidak terpantau sering membuat pemilik UMKM kesulitan melihat untung bersih harian.",
        accent: "#D30B40",
      },
      {
        frame: "Frame 02",
        role: "Product Intro",
        headline: "Kenalan dengan Kalola, Asisten Usaha UMKM",
        caption:
          "Konsep aplikasi manajemen usaha yang dirancang dengan bahasa sederhana untuk usaha rumahan hingga toko berkembang.",
        accent: "#E5E56E",
      },
      {
        frame: "Frame 03",
        role: "Core UI Feature",
        headline: "Pantau Stok & Catat Transaksi dalam Satu Layar",
        caption:
          "Antarmuka ringkas memudahkan pemilik usaha mencatat penjualan harian tanpa langkah yang berbelit.",
        accent: "#245B8F",
      },
      {
        frame: "Frame 04",
        role: "Value Proposition",
        headline: "Ringkasan Arus Kas & Margin Usaha Lebih Jelas",
        caption:
          "Membantu pelaku usaha membaca pemasukan, pengeluaran, dan produk terlaris secara cepat setiap hari.",
        accent: "#66CC69",
      },
      {
        frame: "Frame 05",
        role: "Call to Action",
        headline: "Mulai Rapi Kelola Usaha dari Rumah",
        caption:
          "Penutup seri promosi dengan pesan penguatan ekosistem UMKM dan ajakan eksplorasi fitur.",
        accent: "#231F20",
      },
    ],
    appMockupPreview: {
      badge: "Konsep: Mockup Antarmuka",
      appName: "Kalola UMKM Manager",
      modules: [
        { label: "Penjualan Hari Ini", value: "Ringkasan Harian" },
        { label: "Stok Produk", value: "Pantauan Inventaris" },
        { label: "Catatan Kas", value: "Arus Masuk & Keluar" },
      ],
    },
    beforeAfter: {
      hasPhotos: true,
      note: "Proyek berstatus Konsep ini kini menampilkan 2 layar konsep UI mobile Kalola (katalog produk dan fitur unggulan) di galeri.",
      beforeSummary:
        "Konsep awal berupa ide fitur manajemen usaha tanpa alur visual promosi yang terstruktur.",
      afterSummary:
        "Tersusun sebagai seri 5 frame materi promosi yang runtut dan konsep UI mockup aplikasi yang komunikatif bagi pelaku UMKM.",
    },
  },
  {
    id: "layanan-digital-edukasi",
    title: "Layanan Digital & Edukasi",
    subtitle: "Simulasi 7 Artefak Pekerjaan UI/UX, Marketplace, Audit, Workshop & Web",
    status: "Simulasi",
    categories: [
      "UI/UX & Toko Online",
      "Website & Digital",
      "Edukasi & Pendampingan",
    ],
    clientType: "Simulasi Standar Deliverable Perusahaan",
    periodLabel: "Katalog Simulasi Layanan Digital",
    summary:
      "Kumpulan simulasi visual untuk memperlihatkan bentuk nyata luaran layanan digital dan edukasi PT Ruang Gemilang Kreatif: mulai dari prototype Figma hingga desain landing page dan modul workshop.",
    challenge:
      "Calon klien UMKM sering membutuhkan gambaran konkret mengenai wujud deliverable digital sebelum memilih paket, seperti bentuk laporan audit usability, slide workshop, atau tampilan toko marketplace.",
    solution:
      "Menyusun 7 preview simulasi terkurasi yang merepresentasikan struktur dan kualitas standar pekerjaan digital serta edukasi perusahaan, dengan pelabelan Simulasi yang tegas dan transparan.",
    servicesUsed: [
      "Desain UI/UX App/Web",
      "Tampilan Toko Marketplace",
      "Audit Usability",
      "Workshop Literasi Digital",
      "Pembuatan Website",
    ],
    metrics: [
      {
        value: "7 Artefak",
        label: "Preview Simulasi",
        detail: "Mewakili seluruh layanan digital, marketplace, audit, edukasi & web",
      },
      {
        value: "5 Layanan",
        label: "Cakupan Kategori",
        detail: "UI/UX, Toko Online, Audit, Workshop & Pengembangan Web",
      },
      {
        value: "Simulasi",
        label: "Status Transparan",
        detail: "Bukan proyek klien nyata, murni simulasi kapabilitas deliverable",
      },
    ],
    photoMeta: {},
    placeholderPhotos: [
      {
        id: "sim-slot-1",
        filename: "01-prototype-katalog.jpg",
        alt: "Slot foto Simulasi Prototype Figma UI/UX Katalog",
        caption: "Simulasi 01: Prototype Figma UI/UX Katalog",
        cropPosition: "object-center",
        expectedPath: "public/portfolio/layanan-digital-edukasi/",
      },
      {
        id: "sim-slot-2",
        filename: "02-alur-pemesanan.jpg",
        alt: "Slot foto Simulasi Desain Alur Pemesanan",
        caption: "Simulasi 02: Prototype Alur Pemesanan",
        cropPosition: "object-center",
        expectedPath: "public/portfolio/layanan-digital-edukasi/",
      },
      {
        id: "sim-slot-3",
        filename: "03-banner-marketplace.jpg",
        alt: "Slot foto Simulasi Mockup Banner Marketplace",
        caption: "Simulasi 03: Mockup Banner Marketplace",
        cropPosition: "object-center",
        expectedPath: "public/portfolio/layanan-digital-edukasi/",
      },
      {
        id: "sim-slot-4",
        filename: "04-listing-toko.jpg",
        alt: "Slot foto Simulasi Mockup Listing Toko Online",
        caption: "Simulasi 04: Mockup Listing Toko Online",
        cropPosition: "object-center",
        expectedPath: "public/portfolio/layanan-digital-edukasi/",
      },
      {
        id: "sim-slot-5",
        filename: "05-audit-usability.jpg",
        alt: "Slot foto Simulasi Cuplikan Laporan Audit Usability",
        caption: "Simulasi 05: Laporan Audit Usability",
        cropPosition: "object-center",
        expectedPath: "public/portfolio/layanan-digital-edukasi/",
      },
      {
        id: "sim-slot-6",
        filename: "06-modul-workshop.jpg",
        alt: "Slot foto Simulasi Slide Modul Workshop Literasi Digital",
        caption: "Simulasi 06: Slide Modul Workshop",
        cropPosition: "object-center",
        expectedPath: "public/portfolio/layanan-digital-edukasi/",
      },
    ],
    simulationItems: [
      {
        id: "sim-figma-katalog",
        number: "01",
        title: "Prototype Figma UI/UX Katalog",
        service: "Desain UI/UX App/Web",
        accent: "#245B8F",
        summary:
          "Simulasi tampilan katalog produk mobile & web dengan filter kategori, kartu produk bersih, dan hierarki harga yang jelas.",
        elements: ["Navigasi kategori produk", "Kartu varian & harga", "Tombol aksi keranjang / pesan"],
      },
      {
        id: "sim-alur-pemesanan",
        number: "02",
        title: "Prototype Desain Alur Pemesanan",
        service: "Desain UI/UX App/Web",
        accent: "#245B8F",
        summary:
          "Simulasi wireframe interaktif alur pemilihan produk hingga rancangan form pemesanan pada produk digital klien.",
        elements: ["Langkah 1: Pilih Produk", "Langkah 2: Rincian Pesanan", "Langkah 3: Konfirmasi Ringkas"],
      },
      {
        id: "sim-banner-marketplace",
        number: "03",
        title: "Mockup Banner Marketplace",
        service: "Tampilan Toko Marketplace",
        accent: "#D30B40",
        summary:
          "Simulasi tata letak header toko marketplace dengan highlight promo musiman, nilai utama produk, dan konsistensi warna brand.",
        elements: ["Banner utama toko 2:1", "Badge produk unggulan", "Pita informasi pengiriman"],
      },
      {
        id: "sim-listing-toko",
        number: "04",
        title: "Mockup Listing Toko Online",
        service: "Tampilan Toko Marketplace",
        accent: "#66CC69",
        summary:
          "Simulasi grid foto produk seragam dengan bingkai informasi ukuran, berat bersih, dan keunggulan produk agar etalase rapi.",
        elements: ["Template frame foto produk", "Label varian & neto", "Konsistensi etalase"],
      },
      {
        id: "sim-audit-usability",
        number: "05",
        title: "Cuplikan Laporan Audit Usability",
        service: "Audit Usability",
        accent: "#245B8F",
        summary:
          "Simulasi halaman laporan evaluasi UX yang memetakan tingkat temuan masalah, dampak ke pengguna, dan rekomendasi perbaikan.",
        elements: ["Skor kejelasan navigasi", "Temuan hambatan alur beli", "Prioritas perbaikan UX"],
      },
      {
        id: "sim-modul-workshop",
        number: "06",
        title: "Slide Modul Workshop Literasi Digital",
        service: "Workshop Literasi Digital",
        accent: "#E5E56E",
        summary:
          "Simulasi dek materi pelatihan yang disusun menggunakan bahasa non-teknis, langkah praktik langsung, dan lembar kerja UMKM.",
        elements: ["Agenda sesi interaktif", "Studi kasus sederhana", "Checklist praktik mandiri"],
      },
      {
        id: "sim-landing-page",
        number: "07",
        title: "Desain Landing Page Website",
        service: "Pembuatan Website",
        accent: "#231F20",
        summary:
          "Simulasi struktur landing page bisnis responsif dengan hero informatif, katalog produk, profil usaha, dan tombol kontak langsung.",
        elements: ["Hero bernarasi jelas", "Blok keunggulan & produk", "Akses kontak cepat responsif"],
      },
    ],
    beforeAfter: {
      hasPhotos: false,
      note: "Seluruh item dalam proyek ini berstatus Simulasi. Tambahkan tangkapan layar simulasi ke public/portfolio/layanan-digital-edukasi/ untuk menampilkan visual secara langsung.",
      beforeSummary:
        "Gambaran kebutuhan digital UMKM yang sering masih berupa deskripsi umum tanpa referensi bentuk hasil.",
      afterSummary:
        "Simulasi 7 artefak terstruktur yang memudahkan calon klien memahami standar output UI/UX, marketplace, audit, workshop, hingga website.",
    },
  },
];

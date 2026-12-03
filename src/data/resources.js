import { getWhatsAppUrl } from "@/data/contact";

export const workshopTopics = [
  {
    id: "foto-kemasan-rumahan",
    number: "01",
    title: "Foto & Kemasan Produk UMKM dari Rumah",
    category: "Branding & Visual",
    accent: "#66CC69",
    textOnAccent: "#231F20",
    duration: "1 Sesi Praktik (90 Menit)",
    format: "Tatap Muka / Online + Modul PDF",
    targetAudience: "UMKM Kuliner Kemasan & Produk Rumahan",
    summary:
      "Teknik memotret produk memakai kamera ponsel dengan cahaya alami jendela rumah serta menata label kemasan agar informatif dan layak pajang di etalase digital.",
    modules: [
      "Komposisi foto produk dengan properti sederhana dari rumah",
      "Hierarki informasi wajib pada label kemasan (nama, varian, berat, kontak)",
      "Penyesuaian warna foto di ponsel agar produk terlihat segar dan konsisten",
    ],
    deliverable:
      "Checklist pemotretan rumahan & template susunan informasi label siap cetak",
  },
  {
    id: "strategi-konten-instagram",
    number: "02",
    title: "Strategi Konten Konsisten Instagram & Reels",
    category: "Konten & Media Sosial",
    accent: "#D30B40",
    textOnAccent: "#FFFFFF",
    duration: "1 Sesi Praktik (120 Menit)",
    format: "Online Interaktif + Template Kalender",
    targetAudience: "UMKM Fesyen, Kriya & Kuliner Aktif Jualan",
    summary:
      "Menyusun pilar konten mingguan tanpa bingung ide harian, merancang hook visual 3 detik pertama di Reels, serta mengarahkan penonton ke pemesanan WhatsApp.",
    modules: [
      "Rumus 4 pilar konten UMKM: Edukasi, Proses Produksi, Bukti Pembeli, dan Promo",
      "Menulis caption ringkas dengan pola Masalah, Solusi, dan Ajakan Pesan",
      "Menyusun kalender unggahan 30 hari yang realistis untuk tim kecil",
    ],
    deliverable:
      "Template kalender konten 30 hari & 10 kerangka skrip Reels siap pakai",
  },
  {
    id: "optimasi-marketplace-katalog",
    number: "03",
    title: "Optimasi Etalase Marketplace & Katalog Digital",
    category: "UI/UX & Toko Online",
    accent: "#245B8F",
    textOnAccent: "#FFFFFF",
    duration: "1 Sesi Praktik (120 Menit)",
    format: "Audit Langsung + Panduan Praktis",
    targetAudience: "UMKM yang Baru Go-Digital & Pemilik Toko Online",
    summary:
      "Merapikan tampilan etalase marketplace, menyusun judul serta deskripsi produk yang mudah ditemukan pembeli, dan membuat alur katalog digital bebas bingung.",
    modules: [
      "Penataan banner toko dan kategori produk agar pelanggan langsung paham unggulan usaha",
      "Formula penulisan judul ramah pencarian dan deskripsi yang menjawab keraguan",
      "Alur pesan cepat dari bio media sosial ke katalog produk hingga konfirmasi WhatsApp",
    ],
    deliverable:
      "Audit langsung 1 etalase toko & template struktur deskripsi produk konversi tinggi",
  },
];

export const checklistCategories = [
  {
    id: "Branding & Kemasan",
    label: "Branding & Kemasan",
    accent: "#66CC69",
    textOnAccent: "#231F20",
    recommendedService: "Logo & Identitas Visual / Desain Kemasan & Label",
  },
  {
    id: "Konten & Promo",
    label: "Konten & Promo",
    accent: "#D30B40",
    textOnAccent: "#FFFFFF",
    recommendedService: "Paket Konten Bulanan / Desain Promo & Event",
  },
  {
    id: "Digital & Toko Online",
    label: "Digital & Toko Online",
    accent: "#245B8F",
    textOnAccent: "#FFFFFF",
    recommendedService: "Tampilan Toko Marketplace / Pembuatan Website",
  },
];

export const umkmChecklist = [
  {
    id: "chk-logo",
    number: "01",
    category: "Branding & Kemasan",
    shortLabel: "Logo jelas di ukuran kecil & cetak",
    statement:
      "Logo usaha mudah dikenali, terbaca jelas di foto profil media sosial, dan tajam saat dicetak pada stiker atau kemasan.",
    tip: "Uji logo pada ukuran avatar kecil (40x40 px) dan pastikan tetap terbaca dalam satu warna gelap/terang.",
  },
  {
    id: "chk-warna",
    number: "02",
    category: "Branding & Kemasan",
    shortLabel: "Palet warna & gaya visual konsisten",
    statement:
      "Warna brand dan gaya huruf dipakai konsisten di kemasan, banner toko, hingga unggahan media sosial.",
    tip: "Tetapkan 2 warna utama dan 1 warna aksen sebagai ciri khas agar pelanggan langsung mengingat usaha Anda.",
  },
  {
    id: "chk-label",
    number: "03",
    category: "Branding & Kemasan",
    shortLabel: "Label kemasan memuat info penting",
    statement:
      "Kemasan atau label produk sudah mencantumkan nama brand, varian, berat/isi bersih, serta kontak pemesanan ulang.",
    tip: "Pastikan penerima hadiah atau pembeli pertama bisa langsung memesan lagi hanya dengan membaca kemasan.",
  },
  {
    id: "chk-foto",
    number: "04",
    category: "Konten & Promo",
    shortLabel: "Foto produk terang, fokus & rapi",
    statement:
      "Foto produk utama memiliki pencahayaan terang, sudut pengambilan konsisten, dan latar bersih tanpa gangguan visual.",
    tip: "Gunakan cahaya alami dari samping jendela pagi hari dengan alas polos agar warna asli produk tetap akurat.",
  },
  {
    id: "chk-jadwal",
    number: "05",
    category: "Konten & Promo",
    shortLabel: "Konten media sosial tayang rutin",
    statement:
      "Akun media sosial memiliki jadwal unggahan teratur minimal 2–3 kali seminggu berisi edukasi produk, proses kerja, dan promo.",
    tip: "Sisihkan 1 jam per minggu untuk memotret stok konten sekaligus agar promosi tetap jalan saat sibuk produksi.",
  },
  {
    id: "chk-cta-promo",
    number: "06",
    category: "Konten & Promo",
    shortLabel: "Materi promo & cara pesan jelas",
    statement:
      "Setiap poster, feed, atau katalog promo mencantumkan keunggulan produk, kisaran harga/paket, dan cara pesan yang langsung terarah.",
    tip: "Tambahkan satu ajakan aksi (CTA) yang spesifik di setiap unggahan agar calon pembeli tahu langkah berikutnya.",
  },
  {
    id: "chk-etalase",
    number: "07",
    category: "Digital & Toko Online",
    shortLabel: "Etalase online & bio tertaut rapi",
    statement:
      "Tampilan toko marketplace atau bio media sosial sudah rapi dan memiliki tautan langsung ke katalog serta WhatsApp resmi usaha.",
    tip: "Kurangi jumlah klik dari melihat postingan hingga bertanya harga atau memesan produk.",
  },
  {
    id: "chk-alur-pesan",
    number: "08",
    category: "Digital & Toko Online",
    shortLabel: "Alur pemesanan & balasan cepat",
    statement:
      "Alur pemesanan (pilihan varian, estimasi pengiriman, dan konfirmasi bayar) sudah tertata sehingga pelanggan tidak bingung saat checkout.",
    tip: "Siapkan format pesan otomatis WhatsApp dan daftar harga ringkas dalam satu tampilan yang mudah dibaca di ponsel.",
  },
];

export const miniGuides = [
  {
    id: "panduan-label-kemasan",
    number: "01",
    title:
      "5 Elemen Wajib pada Label Kemasan UMKM agar Layak Jual di Marketplace",
    category: "Branding & Kemasan",
    accent: "#66CC69",
    textOnAccent: "#231F20",
    readTime: "3 Menit Baca",
    summary:
      "Kemasan adalah wiraniaga pertama produk Anda. Pelajari susunan informasi inti yang meningkatkan kepercayaan pembeli tanpa membuat desain terasa penuh.",
    keyTakeaways: [
      "Tempatkan nama brand dan nama produk dalam ukuran paling dominan di sepertiga atas kemasan.",
      "Tampilkan varian rasa/ukuran dengan warna pembeda yang kontras agar mudah dipilih dari foto katalog.",
      "Sertakan berat bersih, saran penyimpanan/kedaluwarsa, serta ringkasan komposisi di area belakang atau bawah.",
      "Cantumkan akun Instagram atau nomor WhatsApp pemesanan ulang di sudut yang mudah ditemukan.",
      "Sisakan ruang kosong (breathing room) minimal 15% di sekitar teks agar label tetap rapi saat dicetak kecil.",
    ],
    actionStep:
      "Foto kemasan Anda saat ini dengan ponsel dari jarak 1 meter — jika nama produk dan variannya belum langsung terbaca, saatnya menyederhanakan hierarki label.",
  },
  {
    id: "panduan-kalender-konten",
    number: "02",
    title:
      "Formula Kalender Konten 15 Menit untuk Pemilik Usaha yang Sibuk Produksi",
    category: "Konten & Promo",
    accent: "#D30B40",
    textOnAccent: "#FFFFFF",
    readTime: "4 Menit Baca",
    summary:
      "Tidak perlu memposting setiap hari untuk terlihat aktif. Gunakan pola mingguan sederhana agar promosi berjalan konsisten di sela kesibukan operasional.",
    keyTakeaways: [
      "Senin/Selasa — Konten Cerita & Proses: bagikan cuplikan bahan baku atau proses pengemasan yang membangun rasa percaya.",
      "Rabu/Kamis — Konten Edukasi & Manfaat: jawab pertanyaan yang paling sering ditanyakan pelanggan lewat WhatsApp.",
      "Jumat/Sabtu — Konten Penawaran & Paket: sorot paket hemat, produk terlaris, atau batas waktu pemesanan minggu ini.",
      "Gunakan 2–3 template desain tetap agar pembuatan feed lebih cepat dan tampilan profil Instagram terlihat seragam.",
    ],
    actionStep:
      "Tulis 3 pertanyaan tersering dari pembeli di chat WhatsApp hari ini — itu sudah menjadi 3 ide konten untuk minggu depan.",
  },
  {
    id: "panduan-audit-toko-online",
    number: "03",
    title:
      "Checklist Audit Cepat Alur Pesan WhatsApp & Toko Online agar Pembeli Tidak Kabur",
    category: "Digital & Toko Online",
    accent: "#245B8F",
    textOnAccent: "#FFFFFF",
    readTime: "4 Menit Baca",
    summary:
      "Banyak calon pembeli batal transaksi bukan karena produk kurang bagus, melainkan karena informasi harga, varian, atau cara pesan terlalu rumit ditemukan.",
    keyTakeaways: [
      "Pastikan pengunjung baru bisa memahami apa yang Anda jual dalam 5 detik pertama saat membuka bio IG atau banner toko.",
      "Susun judul produk marketplace dengan pola: Jenis Produk + Keunggulan Utama + Ukuran/Varian.",
      "Lengkapi deskripsi dengan 3 jawaban cepat: cocok untuk siapa, isi paket apa saja, dan estimasi waktu kirim.",
      "Untuk pemesanan WhatsApp, sediakan template format order singkat (Nama, Alamat, Pesanan, Jumlah) agar pembeli tinggal mengisi.",
    ],
    actionStep:
      "Coba pesan produk Anda sendiri dari akun ponsel lain: hitung berapa detik dan berapa kali klik hingga transaksi siap dibayar.",
  },
];

export function getReadinessLevel(scorePercent) {
  if (scorePercent >= 75) {
    return {
      tier: "Siap Naik Kelas",
      badgeBg: "#66CC69",
      badgeText: "#231F20",
      summary:
        "Fondasi branding, konten, dan alur digital usaha Anda sudah solid. Fokus berikutnya adalah konsistensi kampanye, katalog/website profesional, dan perluasan pasar.",
    };
  }
  if (scorePercent >= 38) {
    return {
      tier: "Siap Bertumbuh",
      badgeBg: "#E5E56E",
      badgeText: "#231F20",
      summary:
        "Usaha Anda sudah memiliki modal awal yang baik. Membereskan celah yang belum tercentang akan membantu menaikkan kepercayaan pembeli dan kecepatan transaksi.",
    };
  }
  return {
    tier: "Fondasi Awal",
    badgeBg: "#D30B40",
    badgeText: "#FFFFFF",
    summary:
      "Masih banyak peluang peningkatan cepat yang bisa langsung terasa dampaknya. Mulai dari merapikan identitas visual, foto produk utama, dan alur pesan pelanggan.",
  };
}

export function getChecklistWhatsAppUrl({ checkedIds = [], businessName = "" }) {
  const checkedSet = new Set(checkedIds);
  const uncheckedItems = umkmChecklist.filter(
    (item) => !checkedSet.has(item.id)
  );
  const scorePercent = Math.round(
    (checkedIds.length / umkmChecklist.length) * 100
  );
  const level = getReadinessLevel(scorePercent);

  const lines = [
    "Halo PT Ruang Gemilang Kreatif,",
    businessName.trim()
      ? `Saya dari usaha *${businessName.trim()}* baru saja mengisi Checklist Kesiapan UMKM Naik Kelas.`
      : "Saya baru saja mengisi Checklist Kesiapan UMKM Naik Kelas di website RGK.",
    "",
    `Skor kesiapan saat ini: *${scorePercent}% (${checkedIds.length}/${umkmChecklist.length} poin — ${level.tier})*`,
  ];

  if (uncheckedItems.length > 0) {
    lines.push("", "Poin yang ingin saya konsultasikan & tingkatkan:");
    uncheckedItems.forEach((item, index) => {
      lines.push(`${index + 1}. [${item.category}] ${item.shortLabel}`);
    });
  } else {
    lines.push(
      "",
      "Seluruh 8 poin dasar sudah terpenuhi. Saya ingin berdiskusi mengenai langkah ekspansi branding, website, atau konten lanjutan."
    );
  }

  lines.push("", "Mohon arahan layanan atau workshop yang paling sesuai. Terima kasih!");

  return getWhatsAppUrl(lines.join("\n"));
}

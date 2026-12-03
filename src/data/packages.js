import { getWhatsAppUrl } from "@/data/contact";

export const bundlingPackages = [
  {
    id: "paket-rintis-brand",
    tier: "Tier 01 — Fondasi Brand",
    name: "Paket Rintis Brand",
    tagline:
      "Identitas visual dan kemasan siap cetak untuk UMKM yang baru membangun merek atau menyegarkan tampilan produk.",
    priceEstimate: "Mulai Rp 1.250.000",
    basePrice: 1250000,
    priceNote:
      "Estimasi harga awal; penawaran final menyesuaikan jumlah varian produk, kompleksitas logo, dan kebutuhan file cetak.",
    duration: "10–14 Hari Kerja",
    recommendedFor:
      "UMKM Kuliner Kemasan, Kriya, Fesyen, dan Produk Rumahan",
    highlights: [
      "Desain logo utama & variasi penempatan merek",
      "Palet warna brand & panduan identitas visual (brand guideline)",
      "Desain 1 kemasan produk / label utama siap cetak",
      "File master lengkap (PDF/SVG/PNG resolusi tinggi)",
    ],
    accent: "#66CC69",
    textOnAccent: "#231F20",
    featured: false,
  },
  {
    id: "paket-naik-kelas-sosmed",
    tier: "Tier 02 — Paling Populer",
    name: "Paket Naik Kelas Sosmed & Promo",
    tagline:
      "Produksi konten media sosial bulanan dan materi kampanye promosi agar usaha tampil konsisten dan menarik pembeli.",
    priceEstimate: "Mulai Rp 1.500.000 / bulan",
    basePrice: 1500000,
    isRecurringMonthly: true,
    priceNote:
      "Estimasi harga awal per siklus bulanan; penawaran final menyesuaikan volume konten, jumlah materi promo, dan ruang lingkup kampanye.",
    duration: "Siklus 30 Hari Kerja",
    recommendedFor:
      "UMKM Aktif Jualan di Instagram, WhatsApp Business & Bazar",
    highlights: [
      "12 desain konten feed / carousel Instagram terkurasi",
      "4 cover & template visual Reels siap pakai",
      "Kalender konten bulanan & arahan pesan promosi",
      "2 desain poster / banner promo event atau musiman",
    ],
    accent: "#D30B40",
    textOnAccent: "#FFFFFF",
    featured: true,
  },
  {
    id: "paket-go-digital-umkm",
    tier: "Tier 03 — Ekspansi Digital",
    name: "Paket Go-Digital UMKM",
    tagline:
      "Bundling antarmuka digital, website profil usaha, etalase marketplace, dan pendampingan tim untuk siap jualan online.",
    priceEstimate: "Mulai Rp 2.950.000",
    basePrice: 2950000,
    priceNote:
      "Estimasi harga awal; penawaran final menyesuaikan jumlah halaman website, kebutuhan alur pemesanan, dan topik workshop.",
    duration: "14–21 Hari Kerja",
    recommendedFor:
      "UMKM Berkembang, Katering/Reseller, dan Brand Siap Go-Online",
    highlights: [
      "Desain UI/UX katalog digital & alur pemesanan (Prototype Figma)",
      "Pembuatan website profil usaha responsif bersama mitra developer",
      "Optimasi banner & tampilan awal toko marketplace",
      "1 sesi workshop literasi digital & panduan pengelolaan mandiri",
    ],
    accent: "#245B8F",
    textOnAccent: "#FFFFFF",
    featured: false,
  },
];

export const packageAddOns = [
  {
    id: "audit-usability",
    name: "Audit Usability",
    estimate: "+ Rp 450.000",
    priceValue: 450000,
    description:
      "Evaluasi kemudahan alur web/katalog digital lengkap dengan laporan temuan & rekomendasi perbaikan UX.",
  },
  {
    id: "tambahan-desain-label",
    name: "Tambahan Desain Label",
    estimate: "+ Rp 250.000",
    priceValue: 250000,
    description:
      "Penambahan 2 varian desain label atau kemasan siap cetak untuk lini rasa/ukuran produk lain.",
  },
  {
    id: "modul-workshop-privat",
    name: "Modul Workshop Privat",
    estimate: "+ Rp 500.000",
    priceValue: 500000,
    description:
      "Sesi pelatihan privat tim UMKM (daring atau area Semarang) beserta modul panduan digital praktis.",
  },
  {
    id: "setup-toko-marketplace",
    name: "Setup Toko Marketplace",
    estimate: "+ Rp 350.000",
    priceValue: 350000,
    description:
      "Desain banner storefront, frame foto produk seragam, dan penataan visual hingga 10 listing produk.",
  },
];

export function formatRupiah(amount) {
  return `Rp ${Number(amount || 0).toLocaleString("id-ID")}`;
}

export function getPackageWhatsAppUrl(
  pkgName,
  selectedAddOns = [],
  businessName = ""
) {
  const matchedPackage = bundlingPackages.find(
    (pkg) => pkg.name === pkgName || pkg.id === pkgName
  );
  const resolvedPkgName = matchedPackage
    ? matchedPackage.name
    : pkgName || "Paket Bundling UMKM";

  const resolvedAddOns = (Array.isArray(selectedAddOns) ? selectedAddOns : [])
    .map((item) => {
      if (typeof item === "string") {
        return (
          packageAddOns.find(
            (addOn) => addOn.id === item || addOn.name === item
          ) || { name: item, estimate: "", priceValue: 0 }
        );
      }
      return item;
    })
    .filter(Boolean);

  const trimmedBusinessName =
    typeof businessName === "string" ? businessName.trim() : "";

  const messageLines = [
    "Halo PT Ruang Gemilang Kreatif, saya ingin berkonsultasi mengenai paket bundling UMKM berikut:",
    "",
    `• Paket Dipilih: ${resolvedPkgName}${
      matchedPackage ? ` (${matchedPackage.priceEstimate})` : ""
    }`,
  ];

  if (trimmedBusinessName) {
    messageLines.push(`• Nama Usaha / UMKM: ${trimmedBusinessName}`);
  }

  if (resolvedAddOns.length > 0) {
    const addOnLabels = resolvedAddOns
      .map((item) =>
        item.estimate ? `${item.name} (${item.estimate})` : item.name
      )
      .join(", ");
    messageLines.push(`• Add-on Opsional: ${addOnLabels}`);
  } else {
    messageLines.push("• Add-on Opsional: Belum ada");
  }

  if (matchedPackage) {
    const addOnTotal = resolvedAddOns.reduce(
      (sum, item) => sum + (Number(item.priceValue) || 0),
      0
    );
    const totalStart = (matchedPackage.basePrice || 0) + addOnTotal;
    messageLines.push(
      `• Estimasi Mulai Total: ${formatRupiah(totalStart)}${
        matchedPackage.isRecurringMonthly ? " (paket dasar siklus bulanan)" : ""
      }`
    );
  }

  messageLines.push(
    "",
    "Mohon informasi rincian scope, linimasa pengerjaan, dan penawaran final sesuai kebutuhan usaha kami. Terima kasih!"
  );

  return getWhatsAppUrl(messageLines.join("\n"));
}

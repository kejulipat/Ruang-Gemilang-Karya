# PT Ruang Gemilang Kreatif — Company Profile Website

**Bersinar Bersama** — *Ruang untuk UMKM tumbuh berkembang.*

Repository ini berisi website **Company Profile resmi PT Ruang Gemilang Kreatif**, dibangun menggunakan Next.js 16 (App Router) dan Tailwind CSS v4 dengan pendekatan antarmuka bergaya *sharp brutalist* yang ringan, responsif, dan siap dipublikasikan.

- **Produksi / Live Site:** [https://ruang2k.vercel.app](https://ruang2k.vercel.app)

---

## Tujuan Pembuatan Website

Website ini dibuat sebagai etalase digital dan representasi resmi **PT Ruang Gemilang Kreatif** untuk:

1. Memperkenalkan identitas, filosofi brand (*"Bunga dari rumah"*), visi, misi, nilai inti, serta struktur organisasi perusahaan kepada calon klien UMKM, mitra, dan pemangku kepentingan.
2. Menyajikan katalog layanan kreatif dan digital secara interaktif agar pelaku usaha dapat memilih solusi yang paling relevan dengan tahap perkembangan bisnisnya.
3. Menjelaskan alur kerja kolaborasi secara transparan melalui tujuh tahapan pengerjaan yang runtut.
4. Menampilkan portofolio karya secara jujur dan terkurasi melalui galeri beranda maupun halaman showcase khusus, dengan pemisahan status yang jelas antara **Proyek Nyata**, **Konsep**, dan **Simulasi**.
5. Mempermudah calon klien menghubungi tim untuk konsultasi langsung melalui tautan kanal komunikasi resmi perusahaan tanpa formulir yang berbelit.

---

## Tentang PT Ruang Gemilang Kreatif

**PT Ruang Gemilang Kreatif** adalah perusahaan jasa kreatif dan digital yang berfokus membantu pelaku Usaha Mikro, Kecil, dan Menengah (UMKM) meningkatkan kualitas, daya saing, dan kehadiran digital bisnisnya.

Perusahaan hadir sebagai ruang kolaborasi yang hangat dan terarah bagi berbagai segmen usaha, khususnya:

- **UMKM Kuliner Kemasan** — produk makanan dan minuman olahan lokal.
- **UMKM Fesyen** — brand busana, kain lokal, dan aksesori.
- **UMKM Kriya** — kerajinan tangan dan produk suvenir lokal.
- **Produk Lokal Berbasis Rumahan** — usaha rintisan dari rumah yang siap naik kelas.

---

## Layanan yang Ditawarkan

Website ini merangkum sembilan layanan utama yang terbagi ke dalam empat kategori:

### 1. Konten & Media Sosial
- **Paket Konten Bulanan** — Desain feed Instagram, cover dan template Reels, serta kalender konten bulanan.
- **Desain Promo & Event** — Desain poster, banner, dan materi promosi musiman atau kegiatan khusus.

### 2. Branding & Visual
- **Logo & Identitas Visual** — Desain logo, palet warna brand, dan brand guideline.
- **Desain Kemasan & Label** — Desain kemasan produk, desain label, dan file desain siap cetak.

### 3. UI/UX & Toko Online
- **Desain UI/UX App/Web** — Prototype Figma, desain katalog digital, serta rancangan alur dan form pemesanan produk digital.
- **Tampilan Toko Marketplace** — Banner toko marketplace, desain foto produk, dan styling listing produk.
- **Audit Usability** — Dokumen laporan audit usability, temuan permasalahan UX, dan rekomendasi perbaikan pengalaman pengguna.

### 4. Pendampingan & Dev
- **Workshop Literasi Digital** — Sesi pelatihan, materi/modul digital, dan panduan praktis sesuai topik workshop.
- **Pembuatan Website** — Pengembangan website responsif sesuai kebutuhan bisnis dan peluncuran live melalui kolaborasi dengan mitra developer.

---

## Fitur Utama Website

- **Navigasi Sticky & Responsif** dengan penanda section aktif, menu mobile yang mudah dijangkau, dan akses langsung ke halaman showcase portofolio.
- **Compact Ruler Scrollbar (`0–100`)** di sisi layar dengan fitur *auto-hide* saat idle sebagai indikator progres membaca halaman.
- **Katalog Layanan Interaktif** dilengkapi filter kategori dan tombol konsultasi langsung per layanan.
- **Timeline Alur Kerja 7 Tahap** yang interaktif di desktop maupun mobile dengan *progress bar* bergaya *sharp brutalist*.
- **Galeri & Showcase Portofolio Terkurasi:**
  - Memisahkan status proyek secara transparan: **Proyek Nyata** (*Fresh Bite*, *Damar Catering*), **Konsep** (*Kalola*), dan **Simulasi** (*Layanan Digital & Edukasi*).
  - **Galeri Scroll Horizontal** di beranda dan halaman showcase khusus (`/portofolio` & `/portofolio/[id]`).
  - Pilihan rasio auto-crop seragam (`4:3`, `1:1`, `16:10`), filter kategori, modal detail studi kasus, serta **PhotoLightbox** untuk melihat foto secara penuh tanpa terpotong.
  - Pemindaian foto lokal otomatis dari folder `public/portfolio/` oleh server Next.js (`src/lib/portfolioPhotos.js`).
- **Struktur Organisasi Inti** yang menampilkan lima peran strategis dan manajerial perusahaan.
- **Optimisasi SEO & Open Graph** mencakup metadata, ikon/favicon, dan thumbnail preview `1200x630`.

---

## Halaman & Route

| Route | Deskripsi |
| :--- | :--- |
| `/` | Halaman utama (Hero, Tentang & Filosofi Logo, Layanan, Alur Kerja, Galeri Portofolio, Struktur Tim, Kontak). |
| `/portofolio` | Halaman showcase portofolio lengkap dengan filter kategori, kontrol rasio crop, dan tab *Semua Foto*. |
| `/portofolio/[id]` | Halaman galeri dan studi kasus detail per proyek (di-render statis melalui `generateStaticParams`). |

---

## Teknologi & Struktur Proyek

- **Framework:** Next.js 16 (App Router, Turbopack, React Compiler)
- **UI & Styling:** React 19, Tailwind CSS v4, tipografi (`Plus Jakarta Sans`, `Barlow Condensed`, `JetBrains Mono`)
- **Struktur Folder Utama:**
  - `src/app/` — Layout utama (`RulerScrollbar`, metadata SEO/OG), styling global, beranda (`/`), serta route showcase `/portofolio` dan `/portofolio/[id]` (beserta `loading.js` dan `error.js`).
  - `src/components/` — Komponen modular per section, *horizontal scroll rail*, *photo lightbox*, modal detail portofolio, dan *ruler scrollbar*.
  - `src/data/` — Pemisahan data konten statis (`company.js`, `services.js`, `workflow.js`, `portfolio.js`, `team.js`, dan `contact.js`).
  - `src/lib/` — Utilitas server, termasuk `portfolioPhotos.js` untuk membaca folder aset portofolio lokal secara otomatis.
  - `public/` — Aset logo resmi (`logo/`, `logos/`), gambar preview Open Graph (`og-image.png`), dan koleksi foto portofolio (`portfolio/`).

> **Catatan Konfigurasi Kontak:** Informasi tautan kontak dan media sosial dikelola secara terpusat di `src/data/contact.js` dan tidak dicantumkan di dalam dokumentasi ini.
>
> **Menambah Foto Portofolio:** Panduan penamaan dan penempatan aset foto lokal per proyek tersedia di [public/portfolio/README.md](public/portfolio/README.md).

---

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser untuk melihat tampilan pengembangan, atau jalankan lint dan build produksi:

```bash
npm run lint
npm run build
npm run start
```

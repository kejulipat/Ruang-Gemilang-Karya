# Panduan Menambahkan Foto Portofolio Lokal

Folder ini dibaca otomatis oleh server Next.js (`src/lib/portfolioPhotos.js`) untuk mengisi galeri scroll horizontal di beranda (`#portofolio`) maupun halaman `/portofolio` dan `/portofolio/[id]`.

## Cara Memasukkan Foto

1. Salin foto lokal Anda (ukuran atau rasio apa pun: potret, kotak, atau lanskap) dengan format `.jpg`, `.jpeg`, `.png`, `.webp`, atau `.avif` ke folder proyek yang sesuai:
   - `public/portfolio/fresh-bite/` : Foto proyek nyata Fresh Bite (kemasan, label, booth, event wisuda UNNES, produk).
   - `public/portfolio/kalola/` : Materi visual konsep seri 5 frame dan preview mockup Kalola.
   - `public/portfolio/layanan-digital-edukasi/` : Tangkapan layar simulasi UI/UX, marketplace, audit, modul workshop, atau website.
   - `public/portfolio/galeri/` : Foto dokumentasi tambahan atau karya lepas yang ingin tampil di tab "Semua Foto" di `/portofolio` dan strip foto beranda.

2. Menambah proyek/album baru secara otomatis:
   - Buat subfolder baru di dalam `public/portfolio/` (misal: `public/portfolio/kopi-nusantara/`) dan isi dengan foto.
   - Sistem akan otomatis membuat entri album baru di galeri horizontal dan halaman `/portofolio`.

## Auto-Crop & Penampil Asli

- Di kartu proyek, strip horizontal, dan grid showcase, semua foto dengan dimensi berbeda akan otomatis di-crop secara rapi (`object-cover`) mengikuti pilihan rasio (`4:3`, `1:1`, atau `16:10`) tanpa membuat foto gepeng atau terdistorsi.
- Saat pengunjung mengklik foto mana saja, **PhotoLightbox** akan menampilkan foto dalam ukuran proporsional penuh (`object-contain`, tanpa crop) agar seluruh detail desain tetap terlihat utuh.
- Penamaan file diurutkan secara natural (contoh: `01-kemasan.jpg`, `02-booth.jpg`, `10-testimoni.jpg`).

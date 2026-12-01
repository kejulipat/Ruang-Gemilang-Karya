"use client";

import Link from "next/link";

export default function PortfolioError({ reset }) {
  return (
    <div className="min-h-screen bg-[#F7F7F0] px-4 py-20 text-center text-[#231F20]">
      <div className="mx-auto max-w-xl bg-white p-8">
        <h1 className="font-display text-3xl font-black uppercase text-[#D30B40]">
          Gagal Memuat Galeri Portofolio
        </h1>
        <p className="mt-2 text-sm text-[#231F20]/80">
          Terjadi kendala saat membaca data portofolio atau direktori foto.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex min-h-11 items-center bg-[#231F20] px-5 py-2.5 text-sm font-bold text-[#E5E56E] hover:bg-[#D30B40] hover:text-white"
          >
            Coba Muat Ulang
          </button>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center bg-[#F7F7F0] px-5 py-2.5 text-sm font-bold text-[#231F20] hover:bg-[#E5E56E]"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}

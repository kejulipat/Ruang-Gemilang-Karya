import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getWhatsAppUrl } from "@/data/contact";

export const metadata = {
  title: "404 Halaman Tidak Ditemukan — PT Ruang Gemilang Kreatif",
  description:
    "Halaman yang Anda cari tidak tersedia atau telah dipindahkan. Kembali ke beranda atau jelajahi portofolio PT Ruang Gemilang Kreatif.",
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main
        id="not-found"
        data-section-label="404"
        className="relative flex-1 overflow-hidden border-b border-[#231F20]/15 bg-[#F7F7F0] text-[#231F20]"
      >
        {/* Subtle structural grid accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #231F20 1px, transparent 1px), linear-gradient(to bottom, #231F20 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative mx-auto flex max-w-7xl flex-col justify-center px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Left: Bold Editorial 404 Block */}
            <div className="border-2 border-[#231F20] bg-white p-8 shadow-[8px_8px_0_0_#231F20] sm:p-12 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-block bg-[#D30B40] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-white">
                  Error 404
                </span>
                <span className="ruler-mono border border-[#231F20] bg-[#E5E56E] px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-[#231F20]">
                  RUTE TIDAK DITEMUKAN
                </span>
              </div>

              <h1 className="font-display mt-6 text-6xl font-black uppercase leading-[0.88] tracking-tight text-[#231F20] sm:text-8xl">
                404 / HALAMAN TIDAK DITEMUKAN
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#231F20]/80 sm:text-lg">
                Tautan yang Anda tuju mungkin sudah dipindahkan, mengalami salah
                ketik pada alamat URL, atau belum tersedia. Anda dapat kembali
                ke beranda atau langsung melihat studi kasus portofolio kami.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/"
                  className="inline-flex min-h-11 items-center gap-2 border-2 border-[#231F20] bg-[#231F20] px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#D30B40] hover:border-[#D30B40] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F20]"
                >
                  <span aria-hidden="true">&larr;</span>
                  <span>Kembali ke Beranda</span>
                </Link>

                <Link
                  href="/portofolio"
                  className="inline-flex min-h-11 items-center gap-2 border-2 border-[#231F20] bg-[#E5E56E] px-6 py-3 text-sm font-bold uppercase tracking-wider text-[#231F20] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#66CC69] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F20]"
                >
                  <span>Lihat Portofolio</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>

            {/* Right: Quick Navigation Index */}
            <aside className="flex flex-col justify-between border-2 border-[#231F20] bg-[#231F20] p-8 text-white shadow-[8px_8px_0_0_#D30B40] lg:col-span-4">
              <div>
                <p className="ruler-mono text-xs font-bold uppercase tracking-[0.18em] text-[#E5E56E]">
                  Navigasi Cepat
                </p>
                <h2 className="font-display mt-2 text-3xl font-black uppercase tracking-tight text-white">
                  Akses Langsung
                </h2>
                <ul className="mt-6 space-y-2.5 border-t border-white/15 pt-5">
                  <li>
                    <Link
                      href="/#layanan"
                      className="flex min-h-11 items-center justify-between border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#E5E56E] hover:bg-white/12 hover:text-[#E5E56E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
                    >
                      <span>Layanan Kreatif & Digital</span>
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#paket"
                      className="flex min-h-11 items-center justify-between border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#E5E56E] hover:bg-white/12 hover:text-[#E5E56E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
                    >
                      <span>Paket Bundling UMKM</span>
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/edukasi"
                      className="flex min-h-11 items-center justify-between border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#E5E56E] hover:bg-white/12 hover:text-[#E5E56E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
                    >
                      <span>Edukasi & Checklist UMKM</span>
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="mt-8 border-t border-white/15 pt-5">
                <p className="text-xs leading-relaxed text-white/75">
                  Butuh bantuan langsung mencari informasi layanan kami?
                </p>
                <a
                  href={getWhatsAppUrl(
                    "Halo PT Ruang Gemilang Kreatif, saya ingin berkonsultasi mengenai layanan untuk usaha saya."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 bg-[#66CC69] px-4 py-2.5 text-sm font-extrabold uppercase tracking-wider text-[#231F20] transition-colors hover:bg-[#E5E56E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
                >
                  <span>Chat via WhatsApp</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

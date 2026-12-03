"use client";

import { useState } from "react";
import Link from "next/link";
import {
  checklistCategories,
  miniGuides,
  umkmChecklist,
  workshopTopics,
} from "@/data/resources";

const PREVIEW_ITEM_IDS = ["chk-logo", "chk-label", "chk-foto", "chk-etalase"];

export default function ResourcesSection() {
  const [checkedPreviewIds, setCheckedPreviewIds] = useState([]);

  const previewItems = umkmChecklist.filter((item) =>
    PREVIEW_ITEM_IDS.includes(item.id)
  );
  const previewScore = Math.round(
    (checkedPreviewIds.length / previewItems.length) * 100
  );

  const togglePreviewItem = (id) => {
    setCheckedPreviewIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="edukasi"
      data-section-label="Edukasi"
      className="flex min-h-[calc(100svh-4.5rem)] flex-col justify-center bg-[#F7F7F0] py-12 text-[#231F20] scroll-mt-18 sm:py-16 md:min-h-[calc(100dvh-4.5rem)] md:snap-start"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center bg-[#66CC69] px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#231F20]">
              Edukasi &amp; Literasi Digital
            </span>
            <h2 className="font-display mt-4 text-4xl font-black uppercase leading-[0.98] text-[#231F20] sm:text-5xl">
              Belajar Praktis &amp; Cek Kesiapan{" "}
              <span className="text-[#D30B40]">UMKM Naik Kelas</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#231F20]/75">
              Selain pendampingan produksi kreatif, kami menyediakan program
              workshop terapan, panduan ringkas, serta checklist evaluasi mandiri
              untuk membantu usaha Anda bertumbuh terarah.
            </p>
          </div>

          <Link
            href="/edukasi"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 bg-[#231F20] px-6 py-3 text-sm font-bold text-white transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#D30B40] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F20]"
          >
            <span>Buka Pusat Edukasi Lengkap</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        {/* Main Content Grid: 3 Workshop Tracks + Mini Interactive Checklist Preview */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left: 3 Workshop Tracks */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-7">
            <div className="grid grid-cols-1 gap-4">
              {workshopTopics.map((topic) => (
                <article
                  key={topic.id}
                  className="border-2 border-[#231F20] bg-white p-5 transition-colors hover:bg-[#FFFFFF]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="font-display slashed-zero bg-[#231F20] px-2.5 py-0.5 text-xs font-black text-[#E5E56E]">
                        {topic.number}
                      </span>
                      <span
                        className="px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider"
                        style={{
                          backgroundColor: topic.accent,
                          color: topic.textOnAccent,
                        }}
                      >
                        {topic.category}
                      </span>
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#231F20]/70">
                      {topic.duration}
                    </span>
                  </div>

                  <h3 className="font-display mt-3 text-xl font-black uppercase leading-snug text-[#231F20] sm:text-2xl">
                    {topic.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#231F20]/75">
                    {topic.summary}
                  </p>
                </article>
              ))}
            </div>

            {/* Compact Mini Guides Strip */}
            <div className="border-2 border-[#231F20] bg-[#E5E56E] p-4 sm:p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#231F20]">
                    {miniGuides.length} Mini Panduan Praktis Tersedia
                  </span>
                  <p className="mt-0.5 text-xs font-semibold text-[#231F20]/85">
                    Label kemasan, kalender konten 15 menit, hingga audit alur
                    order WhatsApp.
                  </p>
                </div>
                <Link
                  href="/edukasi#panduan"
                  className="inline-flex min-h-11 shrink-0 items-center justify-center bg-[#231F20] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#D30B40] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F20]"
                >
                  Baca Panduan &rarr;
                </Link>
              </div>
            </div>
          </div>

          {/* Right: Mini Interactive Checklist Preview */}
          <div className="flex flex-col justify-between border-2 border-[#231F20] bg-[#231F20] p-6 text-white lg:col-span-5">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-block bg-[#E5E56E] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#231F20]">
                    Pratinjau Interaktif
                  </span>
                  <h3 className="font-display mt-3 text-2xl font-black uppercase leading-tight text-white">
                    Checklist Kesiapan UMKM
                  </h3>
                </div>
                <div className="text-right">
                  <span className="font-display slashed-zero block text-3xl font-black leading-none text-[#E5E56E]">
                    {previewScore}%
                  </span>
                  <span className="mt-1 block text-[11px] font-bold text-white/70">
                    {checkedPreviewIds.length}/{previewItems.length} tercentang
                  </span>
                </div>
              </div>

              <div
                aria-hidden="true"
                className="mt-4 grid grid-cols-4 gap-1.5"
              >
                {previewItems.map((item, idx) => (
                  <span
                    key={item.id}
                    className={`h-2 transition-colors ${
                      idx < checkedPreviewIds.length
                        ? "bg-[#66CC69]"
                        : "bg-white/15"
                    }`}
                  />
                ))}
              </div>

              <p className="mt-4 text-xs leading-relaxed text-white/80">
                Uji cepat 4 poin utama di bawah ini, lalu lanjutkan 8 poin
                audit lengkap untuk mendapatkan rekomendasi konsultasi WhatsApp
                yang dipersonalisasi.
              </p>

              <div className="mt-4 space-y-2.5">
                {previewItems.map((item) => {
                  const isChecked = checkedPreviewIds.includes(item.id);
                  const catMeta = checklistCategories.find(
                    (c) => c.id === item.category
                  );
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="checkbox"
                      aria-checked={isChecked}
                      onClick={() => togglePreviewItem(item.id)}
                      className={`flex min-h-11 w-full items-start gap-3 border p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E] ${
                        isChecked
                          ? "border-[#66CC69] bg-white/12"
                          : "border-white/20 bg-white/5 hover:border-white/45"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border-2 ${
                          isChecked
                            ? "border-[#66CC69] bg-[#66CC69] text-[#231F20]"
                            : "border-white/60 bg-transparent text-transparent"
                        }`}
                      >
                        <svg
                          className="h-3.5 w-3.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="square"
                        >
                          <path d="M5 13l4 4L19 7" />
                        </svg>
                      </span>

                      <div className="min-w-0 flex-1">
                        <span
                          className="inline-block px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider"
                          style={{
                            backgroundColor: catMeta?.accent || "#E5E56E",
                            color: catMeta?.textOnAccent || "#231F20",
                          }}
                        >
                          {item.category}
                        </span>
                        <span className="mt-1 block text-xs font-bold leading-snug text-white">
                          {item.shortLabel}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 space-y-2.5">
              <Link
                href="/edukasi#checklist"
                className="flex min-h-11 w-full items-center justify-center gap-2 bg-[#D30B40] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#b50936] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
              >
                <span>Lengkapi 8 Poin Checklist</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link
                href="/edukasi#workshop"
                className="flex min-h-11 w-full items-center justify-center border border-white/25 bg-transparent px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white/85 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
              >
                Lihat Silabus &amp; Jadwal Workshop
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

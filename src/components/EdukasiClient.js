"use client";

import { useState } from "react";
import Link from "next/link";
import {
  checklistCategories,
  getChecklistWhatsAppUrl,
  getReadinessLevel,
  miniGuides,
  umkmChecklist,
  workshopTopics,
} from "@/data/resources";
import { getWhatsAppUrl } from "@/data/contact";
import { HouseFlowerWatermark } from "./BrandPattern";

export default function EdukasiClient() {
  const [checkedIds, setCheckedIds] = useState([]);
  const [businessName, setBusinessName] = useState("");
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [expandedGuideId, setExpandedGuideId] = useState(miniGuides[0].id);

  const checkedSet = new Set(checkedIds);
  const checkedCount = checkedIds.length;
  const totalCount = umkmChecklist.length;
  const scorePercent = Math.round((checkedCount / totalCount) * 100);
  const readiness = getReadinessLevel(scorePercent);

  const uncheckedItems = umkmChecklist.filter(
    (item) => !checkedSet.has(item.id)
  );

  const visibleChecklist =
    activeCategory === "Semua"
      ? umkmChecklist
      : umkmChecklist.filter((item) => item.category === activeCategory);

  const toggleItem = (id) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCheckAll = () => {
    setCheckedIds(umkmChecklist.map((item) => item.id));
  };

  const handleReset = () => {
    setCheckedIds([]);
  };

  const toggleGuide = (id) => {
    setExpandedGuideId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="bg-[#F7F7F0] text-[#231F20]">
      {/* Dark Editorial Hero */}
      <section className="relative overflow-hidden bg-[#231F20] py-14 text-white sm:py-20">
        <HouseFlowerWatermark
          className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 text-[#E5E56E]"
          opacity={0.06}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-white/70">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center hover:text-[#E5E56E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
            >
              Beranda
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#E5E56E]">Pusat Edukasi UMKM</span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center bg-[#E5E56E] px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#231F20]">
                Literasi Digital &amp; Self-Assessment
              </span>
              <h1 className="font-display mt-4 text-4xl font-black uppercase leading-[0.96] text-white sm:text-5xl lg:text-6xl">
                Ruang Edukasi &amp; Checklist{" "}
                <span className="text-[#E5E56E]">UMKM Naik Kelas</span>
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
                Evaluasi kesiapan branding, konten, dan toko online usaha Anda
                dalam 2 menit. Dapatkan peta celah prioritas, program workshop
                praktis, serta panduan ringkas yang langsung bisa diterapkan
                dari rumah.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#checklist"
                  className="inline-flex min-h-11 items-center gap-2 bg-[#D30B40] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#b50936] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
                >
                  <span>Mulai Checklist Mandiri</span>
                  <span aria-hidden="true">&darr;</span>
                </a>
                <a
                  href="#workshop"
                  className="inline-flex min-h-11 items-center gap-2 bg-white/10 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
                >
                  <span>Program Workshop</span>
                </a>
                <a
                  href="#panduan"
                  className="inline-flex min-h-11 items-center gap-2 bg-white/10 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
                >
                  <span>Panduan Praktis</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 lg:col-span-4">
              <div className="border border-white/15 bg-white/6 p-4">
                <span className="font-display slashed-zero block text-3xl font-black text-[#E5E56E]">
                  0{workshopTopics.length}
                </span>
                <span className="mt-1 block text-xs font-bold uppercase tracking-wider text-white/80">
                  Topik Workshop
                </span>
              </div>
              <div className="border border-white/15 bg-white/6 p-4">
                <span className="font-display slashed-zero block text-3xl font-black text-[#66CC69]">
                  0{totalCount}
                </span>
                <span className="mt-1 block text-xs font-bold uppercase tracking-wider text-white/80">
                  Poin Checklist
                </span>
              </div>
              <div className="border border-white/15 bg-white/6 p-4">
                <span className="font-display slashed-zero block text-3xl font-black text-[#D30B40]">
                  0{miniGuides.length}
                </span>
                <span className="mt-1 block text-xs font-bold uppercase tracking-wider text-white/80">
                  Mini Panduan
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Interactive Checklist Kesiapan UMKM Naik Kelas */}
      <section
        id="checklist"
        className="border-b border-[#231F20]/15 bg-[#F7F7F0] py-14 scroll-mt-20 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center bg-[#231F20] px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#E5E56E]">
                Alat Evaluasi Mandiri
              </span>
              <h2 className="font-display mt-3 text-3xl font-black uppercase leading-none text-[#231F20] sm:text-4xl lg:text-5xl">
                Checklist Kesiapan{" "}
                <span className="text-[#D30B40]">UMKM Naik Kelas</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#231F20]/80 sm:text-base">
                Centang poin yang sudah berjalan konsisten di usaha Anda. Poin
                yang belum tercentang otomatis dirangkum sebagai topik
                konsultasi prioritas.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCheckAll}
                className="inline-flex min-h-11 items-center border-2 border-[#231F20] bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#231F20] transition-colors hover:bg-[#E5E56E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F20]"
              >
                Centang Semua
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-11 items-center border-2 border-[#231F20]/25 bg-transparent px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#231F20] transition-colors hover:border-[#231F20] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F20]"
              >
                Reset
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left: Checklist Controls & Items */}
            <div className="lg:col-span-7">
              {/* Category Tabs */}
              <div
                role="group"
                aria-label="Filter kelompok checklist"
                className="flex flex-wrap gap-2"
              >
                <button
                  type="button"
                  aria-pressed={activeCategory === "Semua"}
                  onClick={() => setActiveCategory("Semua")}
                  className={`inline-flex min-h-11 items-center gap-2 px-4 py-2 text-xs font-extrabold uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F20] ${
                    activeCategory === "Semua"
                      ? "bg-[#231F20] text-[#E5E56E]"
                      : "border border-[#231F20]/20 bg-white text-[#231F20] hover:bg-[#E5E56E]"
                  }`}
                >
                  <span>Semua ({totalCount})</span>
                </button>
                {checklistCategories.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  const countInCat = umkmChecklist.filter(
                    (i) => i.category === cat.id
                  ).length;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`inline-flex min-h-11 items-center gap-2 px-4 py-2 text-xs font-extrabold uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F20] ${
                        isActive
                          ? ""
                          : "border border-[#231F20]/20 bg-white text-[#231F20] hover:bg-[#E5E56E]"
                      }`}
                      style={
                        isActive
                          ? {
                              backgroundColor: cat.accent,
                              color: cat.textOnAccent,
                            }
                          : undefined
                      }
                    >
                      <span>
                        {cat.label} ({countInCat})
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Checklist Cards */}
              <div className="mt-5 space-y-3">
                {visibleChecklist.map((item) => {
                  const isChecked = checkedSet.has(item.id);
                  const catMeta = checklistCategories.find(
                    (c) => c.id === item.category
                  );

                  return (
                    <div
                      key={item.id}
                      className={`border-2 transition-colors ${
                        isChecked
                          ? "border-[#231F20] bg-white"
                          : "border-[#231F20]/20 bg-white hover:border-[#231F20]"
                      }`}
                    >
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={isChecked}
                        onClick={() => toggleItem(item.id)}
                        className="flex min-h-11 w-full items-start gap-4 p-4 text-left sm:p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40]"
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border-2 transition-colors ${
                            isChecked
                              ? "border-[#231F20] bg-[#66CC69] text-[#231F20]"
                              : "border-[#231F20] bg-[#F7F7F0] text-transparent"
                          }`}
                        >
                          <svg
                            className="h-4 w-4"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="square"
                          >
                            <path d="M5 13l4 4L19 7" />
                          </svg>
                        </span>

                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-display slashed-zero text-sm font-black text-[#231F20]/60">
                              {item.number}
                            </span>
                            <span
                              className="px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider"
                              style={{
                                backgroundColor: catMeta?.accent || "#E5E56E",
                                color: catMeta?.textOnAccent || "#231F20",
                              }}
                            >
                              {item.category}
                            </span>
                            <span
                              className={`ml-auto text-[11px] font-extrabold uppercase tracking-wider ${
                                isChecked
                                  ? "text-[#1f6f22]"
                                  : "text-[#D30B40]"
                              }`}
                            >
                              {isChecked ? "Sudah Siap" : "Perlu Ditingkatkan"}
                            </span>
                          </div>

                          <p className="mt-2 text-sm font-bold leading-snug text-[#231F20] sm:text-base">
                            {item.shortLabel}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#231F20]/75 sm:text-sm">
                            {item.statement}
                          </p>
                          <p className="mt-2.5 border-l-2 border-[#E5E56E] bg-[#F7F7F0] px-3 py-2 text-xs text-[#231F20]/80">
                            <strong className="font-extrabold uppercase tracking-wider text-[#231F20]">
                              Tips Praktis:{" "}
                            </strong>
                            {item.tip}
                          </p>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Live Readiness Score & Tailored WhatsApp CTA */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="border-2 border-[#231F20] bg-[#231F20] p-6 text-white sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#E5E56E]">
                      Skor Kesiapan Usaha
                    </span>
                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="font-display slashed-zero text-5xl font-black leading-none text-white sm:text-6xl">
                        {scorePercent}%
                      </span>
                      <span className="text-xs font-bold text-white/75">
                        ({checkedCount}/{totalCount} poin)
                      </span>
                    </div>
                  </div>
                  <span
                    className="px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider"
                    style={{
                      backgroundColor: readiness.badgeBg,
                      color: readiness.badgeText,
                    }}
                  >
                    {readiness.tier}
                  </span>
                </div>

                {/* Sharp Segmented Progress Bar */}
                <div
                  className="mt-5 grid grid-cols-8 gap-1.5"
                  aria-hidden="true"
                >
                  {umkmChecklist.map((item, idx) => (
                    <span
                      key={item.id}
                      className={`h-2.5 transition-colors ${
                        idx < checkedCount ? "bg-[#66CC69]" : "bg-white/15"
                      }`}
                    />
                  ))}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-white/85">
                  {readiness.summary}
                </p>

                {/* Business Name Input */}
                <div className="mt-5">
                  <label
                    htmlFor="edukasi-business-name"
                    className="block text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#E5E56E]"
                  >
                    Nama Usaha / Brand (Opsional)
                  </label>
                  <input
                    id="edukasi-business-name"
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Contoh: Sambal Rumahan Ibu Sari"
                    className="mt-2 min-h-11 w-full border border-white/25 bg-white/8 px-3.5 py-2.5 text-sm text-white placeholder:text-white/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
                  />
                </div>

                {/* Gaps Summary */}
                <div className="mt-5 border border-white/15 bg-white/6 p-4">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#E5E56E]">
                    {uncheckedItems.length > 0
                      ? `Celah Prioritas (${uncheckedItems.length} Poin)`
                      : "Semua Fondasi Dasar Terpenuhi"}
                  </p>
                  {uncheckedItems.length > 0 ? (
                    <ul className="mt-2.5 space-y-1.5">
                      {uncheckedItems.slice(0, 5).map((gap) => (
                        <li
                          key={gap.id}
                          className="flex items-start gap-2 text-xs text-white/85"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#D30B40]"
                          />
                          <span>
                            <strong className="text-white">
                              [{gap.category}]
                            </strong>{" "}
                            {gap.shortLabel}
                          </span>
                        </li>
                      ))}
                      {uncheckedItems.length > 5 && (
                        <li className="text-xs font-semibold text-[#E5E56E]">
                          + {uncheckedItems.length - 5} poin lainnya ikut
                          terkirim di pesan konsultasi.
                        </li>
                      )}
                    </ul>
                  ) : (
                    <p className="mt-2 text-xs leading-relaxed text-white/85">
                      Luar biasa! Usaha Anda siap melangkah ke pembuatan katalog
                      website atau kampanye konten terstruktur bersama tim RGK.
                    </p>
                  )}
                </div>

                {/* Tailored WhatsApp CTA */}
                <a
                  href={getChecklistWhatsAppUrl({ checkedIds, businessName })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex min-h-11 w-full items-center justify-center gap-2 bg-[#D30B40] px-5 py-3.5 text-center text-sm font-bold text-white transition-colors hover:bg-[#b50936] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
                >
                  <span>Konsultasikan Hasil Checklist via WhatsApp</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
                <p className="mt-2.5 text-center text-[11px] text-white/65">
                  Skor {scorePercent}% dan daftar celah prioritas otomatis
                  terisi di pesan WhatsApp.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Section 2: 3 Program Workshop Literasi Digital */}
      <section
        id="workshop"
        className="border-b border-[#231F20]/15 bg-white py-14 scroll-mt-20 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center bg-[#E5E56E] px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#231F20]">
              Workshop Literasi Digital
            </span>
            <h2 className="font-display mt-3 text-3xl font-black uppercase leading-none text-[#231F20] sm:text-4xl lg:text-5xl">
              Tiga Program Pelatihan{" "}
              <span className="text-[#245B8F]">Praktis untuk UMKM</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#231F20]/80 sm:text-base">
              Dirancang khusus untuk pelaku usaha rumahan, komunitas UMKM, atau
              sesi pendampingan privat agar tim Anda langsung bisa praktik.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {workshopTopics.map((topic) => {
              const waTopicUrl = getWhatsAppUrl(
                `Halo PT Ruang Gemilang Kreatif, saya tertarik mengikuti atau menjadwalkan Workshop "${topic.title}". Boleh info jadwal dan mekanismenya?`
              );
              return (
                <article
                  key={topic.id}
                  className="flex flex-col justify-between border-2 border-[#231F20] bg-[#F7F7F0] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider"
                        style={{
                          backgroundColor: topic.accent,
                          color: topic.textOnAccent,
                        }}
                      >
                        {topic.category}
                      </span>
                      <span className="font-display slashed-zero text-2xl font-black text-[#231F20]/35">
                        {topic.number}
                      </span>
                    </div>

                    <h3 className="font-display mt-4 text-2xl font-black uppercase leading-tight text-[#231F20]">
                      {topic.title}
                    </h3>

                    <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-bold uppercase tracking-wider text-[#231F20]/75">
                      <span className="border border-[#231F20]/20 bg-white px-2.5 py-1">
                        {topic.duration}
                      </span>
                      <span className="border border-[#231F20]/20 bg-white px-2.5 py-1">
                        {topic.format}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#231F20]/85">
                      {topic.summary}
                    </p>

                    <div className="mt-5 border-t border-[#231F20]/15 pt-4">
                      <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#231F20]/70">
                        Materi yang Dipraktikkan
                      </p>
                      <ul className="mt-2.5 space-y-2">
                        {topic.modules.map((mod, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-[#231F20]/85"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 shrink-0"
                              style={{ backgroundColor: topic.accent }}
                            />
                            <span>{mod}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3">
                    <div className="border-l-4 border-[#231F20] bg-white px-3.5 py-2.5 text-xs">
                      <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#231F20]/65">
                        Luaran Workshop
                      </span>
                      <span className="mt-0.5 block font-bold text-[#231F20]">
                        {topic.deliverable}
                      </span>
                    </div>

                    <a
                      href={waTopicUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-11 w-full items-center justify-center gap-2 bg-[#231F20] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#D30B40] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F20]"
                    >
                      <span>Tanya Jadwal Workshop Ini</span>
                      <span aria-hidden="true">&rarr;</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Expandable Mini Guides */}
      <section id="panduan" className="bg-[#F7F7F0] py-14 scroll-mt-20 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center bg-[#66CC69] px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#231F20]">
                Panduan Ringkas UMKM
              </span>
              <h2 className="font-display mt-3 text-3xl font-black uppercase leading-none text-[#231F20] sm:text-4xl lg:text-5xl">
                Mini Panduan{" "}
                <span className="text-[#D30B40]">Siap Terapkan</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#231F20]/75">
              Klik salah satu panduan di bawah ini untuk membuka langkah
              praktis yang dapat langsung diterapkan hari ini.
            </p>
          </div>

          <div className="mt-8 space-y-4">
            {miniGuides.map((guide) => {
              const isOpen = expandedGuideId === guide.id;
              return (
                <article
                  key={guide.id}
                  className="border-2 border-[#231F20] bg-white"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`guide-panel-${guide.id}`}
                    onClick={() => toggleGuide(guide.id)}
                    className="flex min-h-11 w-full items-start justify-between gap-4 p-5 text-left transition-colors hover:bg-[#F7F7F0] sm:p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40]"
                  >
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display slashed-zero bg-[#231F20] px-2.5 py-0.5 text-xs font-black text-[#E5E56E]">
                          {guide.number}
                        </span>
                        <span
                          className="px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider"
                          style={{
                            backgroundColor: guide.accent,
                            color: guide.textOnAccent,
                          }}
                        >
                          {guide.category}
                        </span>
                        <span className="text-xs font-bold uppercase tracking-wider text-[#231F20]/65">
                          {guide.readTime}
                        </span>
                      </div>

                      <h3 className="font-display mt-3 text-xl font-black uppercase leading-snug text-[#231F20] sm:text-2xl">
                        {guide.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#231F20]/80">
                        {guide.summary}
                      </p>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center border-2 border-[#231F20] font-display text-xl font-black transition-colors ${
                        isOpen
                          ? "bg-[#D30B40] text-white"
                          : "bg-[#E5E56E] text-[#231F20]"
                      }`}
                    >
                      {isOpen ? "-" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      id={`guide-panel-${guide.id}`}
                      className="border-t-2 border-[#231F20] bg-[#F7F7F0] p-5 sm:p-6"
                    >
                      <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#231F20]/70">
                        Poin Utama Panduan
                      </p>
                      <ol className="mt-3 space-y-2.5">
                        {guide.keyTakeaways.map((point, index) => (
                          <li
                            key={index}
                            className="flex items-start gap-3 text-sm leading-relaxed text-[#231F20]/90"
                          >
                            <span className="font-display slashed-zero mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-[#231F20] text-xs font-black text-[#E5E56E]">
                              0{index + 1}
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ol>

                      <div className="mt-5 flex flex-col gap-4 border-2 border-[#231F20] bg-[#E5E56E] p-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <span className="block text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#231F20]">
                            Langkah Praktis Hari Ini
                          </span>
                          <p className="mt-1 text-sm font-bold text-[#231F20]">
                            {guide.actionStep}
                          </p>
                        </div>
                        <Link
                          href="/#kontak"
                          className="inline-flex min-h-11 shrink-0 items-center justify-center bg-[#231F20] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#D30B40] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F20]"
                        >
                          Konsultasi Tim RGK &rarr;
                        </Link>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

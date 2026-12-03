"use client";

import { useState } from "react";
import Link from "next/link";
import {
  faqCategories,
  faqCategoryColorMap,
  faqCategoryCounts,
  faqItems,
} from "@/data/faq";
import { getWhatsAppUrl } from "@/data/contact";

export default function FaqSection() {
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [openIds, setOpenIds] = useState(() => [faqItems[0]?.id].filter(Boolean));

  const filteredItems =
    selectedCategory === "Semua"
      ? faqItems
      : faqItems.filter((item) => item.category === selectedCategory);

  const toggleItem = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
    const nextItems =
      categoryId === "Semua"
        ? faqItems
        : faqItems.filter((item) => item.category === categoryId);

    if (
      nextItems.length > 0 &&
      !nextItems.some((item) => openIds.includes(item.id))
    ) {
      setOpenIds((prev) => [...prev, nextItems[0].id]);
    }
  };

  return (
    <section
      id="faq"
      data-section-label="FAQ"
      className="flex min-h-[calc(100svh-4.5rem)] flex-col justify-center border-t border-[#231F20]/10 bg-white py-12 text-[#231F20] scroll-mt-18 sm:py-16 md:min-h-[calc(100dvh-4.5rem)] md:snap-start"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Editorial Heading + Sticky CTA Box */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <span className="inline-flex items-center bg-[#E5E56E] px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#231F20]">
              FAQ UMKM
            </span>

            <h2 className="font-display mt-4 text-4xl font-black uppercase leading-[0.98] text-[#231F20] sm:text-5xl">
              Pertanyaan yang Sering{" "}
              <span className="text-[#D30B40]">Ditanyakan</span>
            </h2>

            <p className="mt-3 text-base leading-relaxed text-[#231F20]/75">
              Rangkuman jawaban praktis seputar alur pengerjaan, revisi, file
              yang Anda terima, hingga skema pembayaran untuk pelaku UMKM.
            </p>

            {/* Quick Facts Strip */}
            <div className="mt-6 grid grid-cols-2 border border-[#231F20] bg-[#F7F7F0]">
              <div className="border-r border-[#231F20] p-3.5">
                <span className="font-display block text-2xl font-black leading-none text-[#231F20]">
                  08
                </span>
                <span className="mt-1 block text-[11px] font-bold uppercase tracking-wider text-[#231F20]/75">
                  Topik Utama UMKM
                </span>
              </div>
              <div className="p-3.5">
                <span className="font-display block text-2xl font-black leading-none text-[#D30B40]">
                  GRATIS
                </span>
                <span className="mt-1 block text-[11px] font-bold uppercase tracking-wider text-[#231F20]/75">
                  Konsultasi Tahap 01
                </span>
              </div>
            </div>

            {/* Sharp Brutalist CTA Box */}
            <div className="mt-6 border-2 border-[#231F20] bg-[#231F20] p-6 text-white">
              <span className="inline-block bg-[#66CC69] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#231F20]">
                Tanya Langsung
              </span>
              <h3 className="font-display mt-3 text-2xl font-black uppercase leading-tight text-white">
                Masih Ada Pertanyaan Khusus Seputar Usahamu?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                Diskusikan kebutuhan spesifik UMKM Anda bersama tim kami tanpa
                komitmen awal.
              </p>

              <div className="mt-5 flex flex-col gap-2.5">
                <a
                  href={getWhatsAppUrl(
                    "Halo PT Ruang Gemilang Kreatif, saya ingin bertanya lebih lanjut mengenai layanan dan alur kerja sama untuk UMKM saya."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 bg-[#D30B40] px-5 py-3 text-sm font-bold text-white transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-[#b50936] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
                >
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                  >
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                  <span>Tanya via WhatsApp</span>
                </a>

                <Link
                  href="#kontak"
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 bg-[#E5E56E] px-5 py-3 text-sm font-bold text-[#231F20] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Ke Bagian Kontak &amp; Brief</span>
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                  >
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Category Filter Pills + Accessible Accordion */}
          <div className="lg:col-span-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              {/* Category Filter Pills */}
              <div
                role="group"
                aria-label="Filter kategori FAQ"
                className="flex flex-wrap gap-2"
              >
                {faqCategories.map((category) => {
                  const isActive = selectedCategory === category.id;
                  const count = faqCategoryCounts[category.id] || 0;

                  return (
                    <button
                      key={category.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => handleCategoryChange(category.id)}
                      className={`inline-flex min-h-11 items-center gap-2 border border-[#231F20] px-3.5 py-2 text-xs font-bold transition-[background-color,color,transform] duration-200 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F20] ${
                        isActive
                          ? "-translate-y-0.5"
                          : "bg-[#F7F7F0] text-[#231F20] hover:bg-[#E5E56E]"
                      }`}
                      style={
                        isActive
                          ? {
                              backgroundColor: category.accent,
                              color: category.textOnAccent,
                            }
                          : undefined
                      }
                    >
                      <span>{category.label}</span>
                      <span
                        className={`inline-flex h-5 min-w-5 items-center justify-center px-1.5 text-[11px] font-extrabold ${
                          isActive
                            ? "bg-black/20 text-current"
                            : "bg-[#231F20]/10 text-[#231F20]"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="text-xs font-bold uppercase tracking-wider text-[#231F20]/70">
                Menampilkan{" "}
                <span className="font-display text-base font-black text-[#D30B40]">
                  {filteredItems.length}
                </span>{" "}
                dari {faqItems.length} FAQ
              </p>
            </div>

            {/* Accordion List */}
            <div className="mt-6 space-y-3">
              {filteredItems.map((item) => {
                const isOpen = openIds.includes(item.id);
                const triggerId = `faq-trigger-${item.id}`;
                const panelId = `faq-panel-${item.id}`;
                const badgeStyle = faqCategoryColorMap[item.category] || {
                  accent: "#231F20",
                  textOnAccent: "#FFFFFF",
                };

                return (
                  <div
                    key={item.id}
                    className={`border-2 transition-colors duration-200 ${
                      isOpen
                        ? "border-[#231F20] bg-[#F7F7F0]"
                        : "border-[#231F20]/20 bg-white hover:border-[#231F20]"
                    }`}
                  >
                    <h3 className="m-0">
                      <button
                        id={triggerId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="flex min-h-11 w-full items-start justify-between gap-4 p-4 text-left sm:items-center sm:p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40]"
                      >
                        <div className="flex flex-1 items-start gap-3.5 sm:items-center sm:gap-4">
                          {/* Numbered Badge 01..08 */}
                          <span
                            className={`font-display inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#231F20] text-lg font-black leading-none transition-colors ${
                              isOpen
                                ? "bg-[#231F20] text-[#E5E56E]"
                                : "bg-[#E5E56E] text-[#231F20]"
                            }`}
                          >
                            {item.number}
                          </span>

                          <div className="min-w-0 flex-1">
                            <div className="mb-1.5 flex flex-wrap items-center gap-2">
                              <span
                                className="inline-block px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider"
                                style={{
                                  backgroundColor: badgeStyle.accent,
                                  color: badgeStyle.textOnAccent,
                                }}
                              >
                                {item.category}
                              </span>
                              <span className="text-[11px] font-bold text-[#231F20]/65">
                                {item.stageHint}
                              </span>
                            </div>

                            <span className="block text-base font-extrabold leading-snug text-[#231F20] sm:text-lg">
                              {item.question}
                            </span>
                          </div>
                        </div>

                        {/* Crisp +/- Indicator */}
                        <span
                          aria-hidden="true"
                          className={`font-display inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#231F20] text-2xl font-black leading-none transition-colors ${
                            isOpen
                              ? "bg-[#D30B40] text-white"
                              : "bg-white text-[#231F20]"
                          }`}
                        >
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        className="border-t border-[#231F20]/15 bg-white px-4 py-4 sm:px-5 sm:py-5"
                      >
                        <div className="sm:pl-14">
                          <p className="text-sm leading-relaxed text-[#231F20]/85 sm:text-base">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

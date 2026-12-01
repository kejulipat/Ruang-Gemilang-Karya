"use client";

import { useEffect } from "react";
import Link from "next/link";
import { statusStyles } from "@/data/portfolio";
import { getWhatsAppUrl } from "@/data/contact";
import PortfolioPhoto from "./PortfolioPhoto";

export default function PortfolioDetailModal({ project, onClose, onOpenPhoto }) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const badge = statusStyles[project.status] || statusStyles["Simulasi"];
  const photos = project.photos || [];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="portfolio-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-0 sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto bg-white text-[#231F20]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-20 flex items-start justify-between gap-4 bg-[#231F20] px-6 py-5 text-white sm:px-8">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center px-3 py-1 text-xs font-extrabold uppercase tracking-wider"
                style={{
                  backgroundColor: badge.bg,
                  color: badge.text,
                }}
              >
                Status: {project.status}
              </span>
              <span className="bg-white/10 px-3 py-1 text-xs font-bold text-[#E5E56E]">
                {project.clientType}
              </span>
            </div>

            <h3
              id="portfolio-modal-title"
              className="font-display mt-2.5 text-3xl font-black uppercase text-white sm:text-4xl"
            >
              {project.title}
            </h3>
            <p className="text-sm font-semibold text-white/75">
              {project.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail proyek"
            className="flex h-11 w-11 shrink-0 items-center justify-center bg-white/12 text-white transition-colors hover:bg-[#D30B40] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
          >
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="square"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-8 p-6 sm:p-8">
          {/* Project Photo Strip (Horizontal Scrollable) */}
          {photos.length > 0 && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#231F20]/75">
                  Galeri Foto ({photos.length} Foto, Auto-Crop)
                </h4>
                <Link
                  href={`/portofolio/${project.id}`}
                  onClick={onClose}
                  className="text-xs font-extrabold text-[#D30B40] underline-offset-4 hover:underline"
                >
                  Buka Halaman Proyek Lengkap &rarr;
                </Link>
              </div>
              <div className="horizontal-scroll-track mt-3 flex gap-3 overflow-x-auto pb-3">
                {photos.map((photo, idx) => (
                  <div
                    key={photo.id}
                    className="w-56 shrink-0 overflow-hidden bg-[#F7F7F0]"
                  >
                    <PortfolioPhoto
                      photo={photo}
                      aspectClass="aspect-[4/3]"
                      showCaptionOverlay
                      onClick={onOpenPhoto ? () => onOpenPhoto(idx) : undefined}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Project Info & Status Disclaimer */}
          <div className="bg-[#F7F7F0] p-5">
            <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#D30B40]">
              Informasi &amp; Status Proyek ({project.status})
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#231F20]">
              {project.summary}
            </p>
            <p className="mt-2 text-xs font-semibold text-[#231F20]/75">
              Keterangan Status: {badge.description}
            </p>
          </div>

          {/* Challenge & Creative Solution */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="bg-[#F7F7F0] p-5">
              <span className="inline-block bg-[#D30B40] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
                Tantangan Awal
              </span>
              <p className="mt-3 text-sm leading-relaxed text-[#231F20]/85">
                {project.challenge}
              </p>
            </div>

            <div className="bg-[#F7F7F0] p-5">
              <span className="inline-block bg-[#66CC69] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#231F20]">
                Solusi Kreatif
              </span>
              <p className="mt-3 text-sm leading-relaxed text-[#231F20]/85">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Services Used */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#231F20]/75">
              Layanan yang Digunakan
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {(project.servicesUsed || []).map((srv) => (
                <span
                  key={srv}
                  className="bg-[#231F20] px-4 py-1.5 text-xs font-bold text-[#E5E56E]"
                >
                  {srv}
                </span>
              ))}
            </div>
          </div>

          {/* Measurable Outcomes */}
          {Array.isArray(project.metrics) && project.metrics.length > 0 && (
            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#231F20]/75">
                Hasil Terukur &amp; Ringkasan Capaian
              </h4>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {project.metrics.map((m, idx) => (
                  <div
                    key={idx}
                    className="bg-[#231F20] p-4 text-white"
                  >
                    <p className="font-display text-2xl font-black text-[#E5E56E]">
                      {m.value}
                    </p>
                    <p className="mt-1 text-xs font-bold text-white">
                      {m.label}
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-white/75">
                      {m.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Fresh Bite Gallery Panels */}
          {project.galleryPanels && (
            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#231F20]/75">
                Rincian Komponen Proyek
              </h4>
              <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.galleryPanels.map((panel) => (
                  <div
                    key={panel.id}
                    className="bg-[#F7F7F0] p-4"
                  >
                    <span
                      className="inline-block px-2.5 py-0.5 text-[10px] font-extrabold uppercase"
                      style={{
                        backgroundColor: panel.accent,
                        color:
                          panel.accent === "#D30B40" ||
                          panel.accent === "#245B8F"
                            ? "#FFFFFF"
                            : "#231F20",
                      }}
                    >
                      {panel.badge}
                    </span>
                    <h5 className="mt-2.5 text-base font-extrabold text-[#231F20]">
                      {panel.title}
                    </h5>
                    <p className="mt-1 text-xs leading-relaxed text-[#231F20]/80">
                      {panel.subtitle}
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {panel.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="bg-white px-2.5 py-1 text-[11px] font-semibold text-[#231F20]"
                        >
                          {hl}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Kalola 5-Frame Promotional Series */}
          {project.frames && (
            <div className="space-y-5">
              <h4 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#231F20]/75">
                Rangkaian 5 Frame Konsep
              </h4>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {project.frames.map((frame) => (
                  <div
                    key={frame.frame}
                    className="flex flex-col justify-between bg-[#F7F7F0] p-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-base font-black text-[#231F20]">
                          {frame.frame}
                        </span>
                        <span className="bg-[#E5E56E] px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#231F20]">
                          Konsep: {frame.role}
                        </span>
                      </div>
                      <p className="mt-2.5 text-sm font-extrabold text-[#231F20]">
                        {frame.headline}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#231F20]/80">
                        {frame.caption}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {project.appMockupPreview && (
                <div className="bg-[#231F20] p-5 text-white">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="bg-[#E5E56E] px-3 py-0.5 text-[10px] font-extrabold uppercase text-[#231F20]">
                      {project.appMockupPreview.badge}
                    </span>
                    <span className="text-xs font-bold text-white/80">
                      {project.appMockupPreview.appName}
                    </span>
                  </div>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {project.appMockupPreview.modules.map((mod) => (
                      <div
                        key={mod.label}
                        className="bg-white/8 p-3.5"
                      >
                        <p className="text-[11px] font-bold text-[#E5E56E]">
                          {mod.label}
                        </p>
                        <p className="mt-1 text-sm font-extrabold text-white">
                          {mod.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 7 Digital & Education Simulation Artifacts */}
          {project.simulationItems && (
            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#231F20]/75">
                Daftar Artefak Simulasi
              </h4>
              <div className="mt-3 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {project.simulationItems.map((sim) => (
                  <div
                    key={sim.id}
                    className="bg-[#F7F7F0] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="bg-[#245B8F] px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-white">
                        Simulasi {sim.number}
                      </span>
                      <span className="text-[11px] font-bold text-[#231F20]/75">
                        {sim.service}
                      </span>
                    </div>
                    <h5 className="mt-2.5 text-sm font-extrabold text-[#231F20]">
                      {sim.title}
                    </h5>
                    <p className="mt-1 text-xs leading-relaxed text-[#231F20]/80">
                      {sim.summary}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {sim.elements.map((el) => (
                        <span
                          key={el}
                          className="bg-white px-2 py-0.5 text-[10px] font-bold text-[#231F20]"
                        >
                          {el}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Before / After Documentation */}
          {project.beforeAfter && (
            <div className="bg-[#F7F7F0] p-5">
              <h4 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#231F20]/75">
                Dokumentasi Sebelum dan Sesudah
              </h4>
              <p className="mt-2 bg-[#E5E56E]/45 px-3.5 py-2.5 text-xs font-semibold leading-relaxed text-[#231F20]">
                {project.beforeAfter.note}
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="bg-white p-4">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#231F20]/75">
                    Kondisi Awal (Sebelum)
                  </span>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#231F20]/85">
                    {project.beforeAfter.beforeSummary}
                  </p>
                </div>
                <div className="bg-[#66CC69]/20 p-4">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#231F20]">
                    Kondisi Hasil (Sesudah)
                  </span>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#231F20]">
                    {project.beforeAfter.afterSummary}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Modal Bottom CTA */}
          <div className="flex flex-col items-center justify-between gap-3 pt-2 sm:flex-row">
            <Link
              href={`/portofolio/${project.id}`}
              onClick={onClose}
              className="inline-flex min-h-11 w-full items-center justify-center bg-[#F7F7F0] px-5 py-2.5 text-sm font-bold text-[#231F20] hover:bg-[#E5E56E] sm:w-auto"
            >
              Halaman Galeri Penuh
            </Link>
            <a
              href={getWhatsAppUrl(
                `Halo PT Ruang Gemilang Kreatif, saya ingin berdiskusi setelah melihat portofolio "${project.title}" (${project.status}).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 bg-[#D30B40] px-6 py-3 text-sm font-bold text-white hover:bg-[#b50936] sm:w-auto"
            >
              <span>Diskusi Proyek Serupa via WhatsApp</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

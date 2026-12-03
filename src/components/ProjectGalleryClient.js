"use client";

import { useCallback, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { CROP_RATIOS, statusStyles } from "@/data/portfolio";
import { getWhatsAppUrl } from "@/data/contact";
import HorizontalScrollRail from "./HorizontalScrollRail";
import PortfolioPhoto from "./PortfolioPhoto";

const PhotoLightbox = dynamic(() => import("./PhotoLightbox"));

export default function ProjectGalleryClient({ project, otherProjects = [] }) {
  const [galleryMode, setGalleryMode] = useState("grid");
  const [cropRatioId, setCropRatioId] = useState("4:3");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const badge = statusStyles[project.status] || statusStyles["Simulasi"];
  const photos = project.photos || [];
  const activeCrop =
    CROP_RATIOS.find((ratio) => ratio.id === cropRatioId) || CROP_RATIOS[0];

  const handleCloseLightbox = useCallback(() => setLightboxIndex(null), []);
  const handleNavigateLightbox = useCallback(
    (nextIndex) => setLightboxIndex(nextIndex),
    []
  );

  return (
    <div className="bg-[#F7F7F0] text-[#231F20]">
      {/* Project Header */}
      <section
        data-section-label={project.title}
        className="bg-white py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs font-bold">
            <ol className="flex flex-wrap items-center gap-2 text-[#231F20]/75">
              <li>
                <Link
                  href="/"
                  className="hover:text-[#D30B40] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40]"
                >
                  Beranda
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/portofolio"
                  className="hover:text-[#D30B40] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40]"
                >
                  Showcase Portofolio
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-[#231F20]">{project.title}</li>
            </ol>
          </nav>

          <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <h1 className="font-display text-4xl font-black uppercase leading-[0.95] text-[#231F20] sm:text-6xl">
                {project.title}
              </h1>
              <p className="mt-2 text-base font-bold text-[#D30B40] sm:text-lg">
                {project.subtitle}
              </p>
              <p className="mt-3 text-base leading-relaxed text-[#231F20]/80">
                {project.summary}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span
                  className="px-3 py-1 text-xs font-extrabold uppercase tracking-wider"
                  style={{
                    backgroundColor: badge.bg,
                    color: badge.text,
                  }}
                >
                  Status: {project.status}
                </span>
                <span className="bg-[#F7F7F0] px-3 py-1 text-xs font-bold text-[#231F20]">
                  {project.clientType}
                </span>
                <span className="bg-[#F7F7F0] px-3 py-1 text-xs font-bold text-[#231F20]/75">
                  {project.periodLabel}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/portofolio"
                className="inline-flex min-h-11 items-center bg-[#F7F7F0] px-5 py-2.5 text-sm font-bold text-[#231F20] hover:bg-[#E5E56E]"
              >
                &larr; Semua Portofolio
              </Link>
              <a
                href={getWhatsAppUrl(
                  `Halo PT Ruang Gemilang Kreatif, saya ingin berdiskusi setelah melihat galeri "${project.title}" (${project.status}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center bg-[#D30B40] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#b50936]"
              >
                Konsultasi Proyek Serupa
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Multi-Photo Gallery Section */}
      <section data-section-label="Galeri Foto" className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col gap-4 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-black uppercase text-[#231F20] sm:text-3xl">
                Galeri Foto ({photos.length} Foto)
              </h2>
              <p className="mt-1 text-xs text-[#231F20]/75 sm:text-sm">
                Pilih tampilan Grid atau Scroll Horizontal. Klik foto untuk
                membuka ukuran asli tanpa crop.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="group"
                aria-label="Mode tampilan galeri proyek"
                className="inline-flex bg-[#F7F7F0] p-1"
              >
                <button
                  type="button"
                  aria-pressed={galleryMode === "grid"}
                  onClick={() => setGalleryMode("grid")}
                  className={`min-h-11 px-4 py-1.5 text-xs font-bold transition-colors ${
                    galleryMode === "grid"
                      ? "bg-[#231F20] text-[#E5E56E]"
                      : "text-[#231F20]"
                  }`}
                >
                  Grid Foto
                </button>
                <button
                  type="button"
                  aria-pressed={galleryMode === "horizontal"}
                  onClick={() => setGalleryMode("horizontal")}
                  className={`min-h-11 px-4 py-1.5 text-xs font-bold transition-colors ${
                    galleryMode === "horizontal"
                      ? "bg-[#231F20] text-[#E5E56E]"
                      : "text-[#231F20]"
                  }`}
                >
                  Scroll Horizontal
                </button>
              </div>

              <div
                role="group"
                aria-label="Pilih rasio auto-crop"
                className="flex flex-wrap gap-1.5"
              >
                {CROP_RATIOS.map((ratio) => {
                  const isActive = cropRatioId === ratio.id;
                  return (
                    <button
                      key={ratio.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setCropRatioId(ratio.id)}
                      className={`min-h-11 px-3.5 py-1.5 text-xs font-bold transition-colors ${
                        isActive
                          ? "bg-[#D30B40] text-white"
                          : "bg-[#F7F7F0] text-[#231F20] hover:bg-[#E5E56E]"
                      }`}
                    >
                      {ratio.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {photos.length === 0 ? (
            <div className="bg-white p-8 text-center">
              <p className="text-base font-bold text-[#231F20]">
                Belum ada foto di folder proyek ini.
              </p>
              <p className="ruler-mono mt-2 text-xs text-[#D30B40]">
                public/portfolio/{project.id}/
              </p>
            </div>
          ) : galleryMode === "grid" ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
              {photos.map((photo, idx) => (
                <div
                  key={photo.id}
                  className="overflow-hidden bg-white"
                >
                  <PortfolioPhoto
                    photo={photo}
                    aspectClass={activeCrop.className}
                    showCaptionOverlay
                    onClick={() => setLightboxIndex(idx)}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white p-5 sm:p-7">
              <HorizontalScrollRail
                label={`Filmstrip ${project.title}`}
                ariaLabel={`Galeri foto ${project.title} scroll horizontal`}
                itemCount={photos.length}
              >
                {photos.map((photo, idx) => (
                  <div
                    key={photo.id}
                    className="w-[74vw] max-w-[300px] shrink-0 snap-start overflow-hidden bg-[#F7F7F0] sm:w-[300px]"
                  >
                    <PortfolioPhoto
                      photo={photo}
                      aspectClass={activeCrop.className}
                      showCaptionOverlay
                      onClick={() => setLightboxIndex(idx)}
                    />
                  </div>
                ))}
              </HorizontalScrollRail>
            </div>
          )}

          {/* Metrics, Challenge & Solution, Services */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="bg-white p-6">
                <span className="inline-block bg-[#D30B40] px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                  Tantangan Awal
                </span>
                <p className="mt-3 text-sm leading-relaxed text-[#231F20]/85 sm:text-base">
                  {project.challenge}
                </p>
              </div>

              <div className="bg-white p-6">
                <span className="inline-block bg-[#66CC69] px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#231F20]">
                  Solusi Kreatif
                </span>
                <p className="mt-3 text-sm leading-relaxed text-[#231F20]/85 sm:text-base">
                  {project.solution}
                </p>
              </div>

              {project.beforeAfter && (
                <div className="bg-white p-6">
                  <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#231F20]/75">
                    Dokumentasi Sebelum dan Sesudah
                  </h2>
                  <p className="mt-2 bg-[#E5E56E]/45 px-3.5 py-2.5 text-xs font-semibold leading-relaxed text-[#231F20]">
                    {project.beforeAfter.note}
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="bg-[#F7F7F0] p-4">
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#231F20]/75">
                        Sebelum
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#231F20]/85">
                        {project.beforeAfter.beforeSummary}
                      </p>
                    </div>
                    <div className="bg-[#66CC69]/20 p-4">
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#231F20]">
                        Sesudah
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#231F20]">
                        {project.beforeAfter.afterSummary}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-6 lg:col-span-5">
              {Array.isArray(project.metrics) && project.metrics.length > 0 && (
                <div className="bg-[#231F20] p-6 text-white">
                  <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#E5E56E]">
                    Capaian &amp; Ringkasan
                  </h2>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {project.metrics.map((metric, idx) => (
                      <div
                        key={idx}
                        className="bg-white/8 p-4"
                      >
                        <p className="font-display text-2xl font-black text-[#E5E56E]">
                          {metric.value}
                        </p>
                        <p className="mt-1 text-xs font-bold text-white">
                          {metric.label}
                        </p>
                        <p className="mt-1 text-[11px] leading-snug text-white/75">
                          {metric.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-white p-6">
                <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#231F20]/75">
                  Layanan Terkait
                </h2>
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
            </div>
          </div>

          {/* Other Projects Links */}
          {otherProjects.length > 0 && (
            <div className="mt-12 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-2xl font-black uppercase text-[#231F20]">
                  Jelajahi Proyek Lainnya
                </h2>
                <Link
                  href="/portofolio"
                  className="text-xs font-extrabold text-[#D30B40] underline-offset-4 hover:underline"
                >
                  Lihat Semua di Showcase &rarr;
                </Link>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {otherProjects.map((item) => (
                  <Link
                    key={item.id}
                    href={`/portofolio/${item.id}`}
                    className="group flex items-center justify-between gap-4 bg-[#F7F7F0] p-4 transition-colors hover:bg-[#E5E56E]"
                  >
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#D30B40]">
                        {item.status}
                      </p>
                      <p className="font-display mt-0.5 text-2xl font-black uppercase text-[#231F20]">
                        {item.title}
                      </p>
                      <p className="text-xs text-[#231F20]/75">
                        {item.photos?.length || 0} Foto Tersedia
                      </p>
                    </div>
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center bg-[#231F20] text-sm font-bold text-[#E5E56E] group-hover:bg-[#D30B40] group-hover:text-white">
                      &rarr;
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {lightboxIndex !== null && (
        <PhotoLightbox
          photos={photos}
          activeIndex={lightboxIndex}
          onClose={handleCloseLightbox}
          onNavigate={handleNavigateLightbox}
        />
      )}
    </div>
  );
}

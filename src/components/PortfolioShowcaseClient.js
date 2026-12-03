"use client";

import { useCallback, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  CROP_RATIOS,
  portfolioCategories,
  statusStyles,
} from "@/data/portfolio";
import { getWhatsAppUrl } from "@/data/contact";
import HorizontalScrollRail from "./HorizontalScrollRail";
import PortfolioPhoto from "./PortfolioPhoto";

const PhotoLightbox = dynamic(() => import("./PhotoLightbox"));

const STATUS_FILTERS = ["Semua Status", "Proyek Nyata", "Konsep", "Simulasi"];

export default function PortfolioShowcaseClient({
  projects = [],
  extraPhotos = [],
}) {
  const [viewMode, setViewMode] = useState("all-photos");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [selectedStatus, setSelectedStatus] = useState("Semua Status");
  const [cropRatioId, setCropRatioId] = useState("4:3");
  const [lightboxState, setLightboxState] = useState({
    photos: [],
    index: null,
  });

  const handleCloseLightbox = useCallback(
    () => setLightboxState({ photos: [], index: null }),
    []
  );
  const handleNavigateLightbox = useCallback(
    (nextIndex) =>
      setLightboxState((prev) => ({
        ...prev,
        index: nextIndex,
      })),
    []
  );

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchCategory =
        selectedCategory === "Semua" ||
        project.categories?.includes(selectedCategory);
      const matchStatus =
        selectedStatus === "Semua Status" || project.status === selectedStatus;
      return matchCategory && matchStatus;
    });
  }, [projects, selectedCategory, selectedStatus]);

  const filteredPhotos = useMemo(() => {
    const projectPhotos = filteredProjects.flatMap(
      (project) => project.photos || []
    );
    const includeExtra =
      extraPhotos.length > 0 &&
      selectedCategory === "Semua" &&
      (selectedStatus === "Semua Status" || selectedStatus === "Proyek Nyata");

    return includeExtra ? [...projectPhotos, ...extraPhotos] : projectPhotos;
  }, [filteredProjects, extraPhotos, selectedCategory, selectedStatus]);

  const totalStats = useMemo(() => {
    const projectPhotoCount = projects.reduce(
      (sum, p) => sum + (p.photos?.length || 0),
      0
    );
    const realPhotoCount =
      projects.reduce((sum, p) => sum + (p.realPhotoCount || 0), 0) +
      extraPhotos.length;
    return {
      totalProjects: projects.length,
      totalPhotos: projectPhotoCount + extraPhotos.length,
      realPhotoCount,
    };
  }, [projects, extraPhotos]);

  const activeCrop =
    CROP_RATIOS.find((ratio) => ratio.id === cropRatioId) || CROP_RATIOS[0];

  const resetFilters = () => {
    setSelectedCategory("Semua");
    setSelectedStatus("Semua Status");
  };

  const openLightboxWithList = useCallback((list, index) => {
    if (!Array.isArray(list) || list.length === 0) return;
    setLightboxState({
      photos: list,
      index: Math.min(Math.max(index, 0), list.length - 1),
    });
  }, []);

  return (
    <div className="bg-[#F7F7F0] text-[#231F20]">
      {/* Editorial Showcase Header */}
      <section data-section-label="Showcase" className="bg-white py-12 sm:py-16">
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
              <li className="text-[#231F20]">Showcase Portofolio</li>
            </ol>
          </nav>

          <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <h1 className="font-display text-4xl font-black uppercase leading-[0.95] text-[#231F20] sm:text-6xl">
                Showcase Portofolio &amp; Galeri Karya
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#231F20]/80">
                Etalase visual untuk menampilkan banyak dokumentasi foto proyek,
                konsep desain, dan simulasi deliverable. Foto dengan ukuran atau
                rasio berbeda di-crop seragam di galeri dan dapat dibuka penuh
                tanpa terpotong.
              </p>
            </div>

            {/* Real Computed Metrics */}
            <div className="grid grid-cols-3 gap-3 sm:w-auto">
              <div className="bg-[#F7F7F0] px-4 py-3">
                <p className="font-display text-3xl font-black text-[#231F20]">
                  {totalStats.totalProjects}
                </p>
                <p className="text-xs font-bold text-[#231F20]/75">Proyek</p>
              </div>
              <div className="bg-[#F7F7F0] px-4 py-3">
                <p className="font-display text-3xl font-black text-[#D30B40]">
                  {totalStats.totalPhotos}
                </p>
                <p className="text-xs font-bold text-[#231F20]/75">
                  Total Tampilan
                </p>
              </div>
              <div className="bg-[#231F20] px-4 py-3 text-white">
                <p className="font-display text-3xl font-black text-[#E5E56E]">
                  {totalStats.realPhotoCount}
                </p>
                <p className="text-xs font-bold text-white/80">Foto Lokal</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter, View Mode & Crop Controls */}
      <section data-section-label="Filter Karya" className="bg-[#F7F7F0] pt-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* View Mode Toggle */}
            <div
              role="group"
              aria-label="Mode tampilan showcase"
              className="inline-flex w-full bg-white p-1 sm:w-auto"
            >
              <button
                type="button"
                aria-pressed={viewMode === "all-photos"}
                onClick={() => setViewMode("all-photos")}
                className={`min-h-11 flex-1 px-5 py-2 text-xs font-bold transition-colors sm:flex-initial sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40] ${
                  viewMode === "all-photos"
                    ? "bg-[#231F20] text-[#E5E56E]"
                    : "text-[#231F20] hover:bg-[#F7F7F0]"
                }`}
              >
                Semua Foto ({filteredPhotos.length})
              </button>
              <button
                type="button"
                aria-pressed={viewMode === "by-project"}
                onClick={() => setViewMode("by-project")}
                className={`min-h-11 flex-1 px-5 py-2 text-xs font-bold transition-colors sm:flex-initial sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40] ${
                  viewMode === "by-project"
                    ? "bg-[#231F20] text-[#E5E56E]"
                    : "text-[#231F20] hover:bg-[#F7F7F0]"
                }`}
              >
                Per Proyek ({filteredProjects.length})
              </button>
            </div>

            {/* Crop Ratio Selector */}
            <div
              role="group"
              aria-label="Pilih rasio auto-crop foto"
              className="flex flex-wrap items-center gap-2"
            >
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#231F20]/75">
                Auto-Crop:
              </span>
              {CROP_RATIOS.map((ratio) => {
                const isActive = cropRatioId === ratio.id;
                return (
                  <button
                    key={ratio.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setCropRatioId(ratio.id)}
                    className={`min-h-11 px-4 py-2 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40] ${
                      isActive
                        ? "bg-[#D30B40] text-white"
                        : "bg-white text-[#231F20] hover:bg-[#E5E56E]"
                    }`}
                  >
                    {ratio.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Category + Status Filters */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="group"
              aria-label="Filter kategori karya"
              className="flex flex-wrap gap-2"
            >
              {portfolioCategories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-11 px-4 py-2 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F20] ${
                      isActive
                        ? "bg-[#231F20] text-[#E5E56E]"
                        : "bg-white text-[#231F20] hover:bg-[#E5E56E]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div
              role="group"
              aria-label="Filter status proyek"
              className="flex flex-wrap gap-2"
            >
              {STATUS_FILTERS.map((status) => {
                const isActive = selectedStatus === status;
                return (
                  <button
                    key={status}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedStatus(status)}
                    className={`min-h-11 px-3.5 py-2 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F20] ${
                      isActive
                        ? "bg-[#E5E56E] text-[#231F20]"
                        : "bg-white text-[#231F20] hover:bg-[#231F20] hover:text-[#E5E56E]"
                    }`}
                  >
                    {status}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Main Gallery Content */}
      <section data-section-label="Galeri Karya" className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Empty State */}
          {((viewMode === "all-photos" && filteredPhotos.length === 0) ||
            (viewMode === "by-project" && filteredProjects.length === 0)) && (
            <div className="bg-white p-10 text-center">
              <h2 className="font-display text-3xl font-black uppercase text-[#231F20]">
                Tidak Ada Hasil yang Cocok
              </h2>
              <p className="mt-2 text-sm text-[#231F20]/75">
                Kombinasi kategori &ldquo;{selectedCategory}&rdquo; dan status
                &ldquo;{selectedStatus}&rdquo; belum memiliki item yang sesuai.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex min-h-11 items-center bg-[#231F20] px-6 py-2.5 text-sm font-bold text-[#E5E56E] hover:bg-[#D30B40] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40]"
              >
                Reset Semua Filter
              </button>
            </div>
          )}

          {/* View 1: All Photos Cropped Grid */}
          {viewMode === "all-photos" && filteredPhotos.length > 0 && (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
              {filteredPhotos.map((photo, index) => {
                const statusStyle =
                  statusStyles[photo.projectStatus] ||
                  statusStyles["Proyek Nyata"];
                return (
                  <div
                    key={photo.id}
                    className="flex flex-col overflow-hidden bg-white"
                  >
                    <PortfolioPhoto
                      photo={photo}
                      aspectClass={activeCrop.className}
                      onClick={() => openLightboxWithList(filteredPhotos, index)}
                    />
                    <div className="flex flex-1 flex-col justify-between gap-2 p-3 sm:p-4">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <span
                            className="px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider"
                            style={{
                              backgroundColor: statusStyle.bg,
                              color: statusStyle.text,
                            }}
                          >
                            {photo.projectStatus}
                          </span>
                          <span className="text-[11px] font-bold text-[#231F20]/70">
                            {photo.projectTitle}
                          </span>
                        </div>
                        <p className="mt-2 line-clamp-2 text-xs font-bold leading-snug text-[#231F20] sm:text-sm">
                          {photo.caption}
                        </p>
                      </div>

                      {photo.projectId && photo.projectId !== "galeri" && (
                        <Link
                          href={`/portofolio/${photo.projectId}`}
                          className="inline-flex min-h-11 items-center text-xs font-extrabold text-[#D30B40] underline-offset-4 hover:underline"
                        >
                          Detail Proyek &rarr;
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* View 2: Grouped By Project with Horizontal Scroll Rail */}
          {viewMode === "by-project" && filteredProjects.length > 0 && (
            <div className="space-y-10">
              {filteredProjects.map((project) => {
                const badge =
                  statusStyles[project.status] || statusStyles["Simulasi"];
                const projectPhotos = project.photos || [];

                return (
                  <article
                    key={project.id}
                    className="bg-white p-5 sm:p-8"
                  >
                    <div className="mb-6 flex flex-col gap-4 pb-2 lg:flex-row lg:items-end lg:justify-between">
                      <div className="max-w-2xl">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className="px-3 py-1 text-xs font-extrabold uppercase tracking-wider"
                            style={{
                              backgroundColor: badge.bg,
                              color: badge.text,
                            }}
                          >
                            {project.status}
                          </span>
                          <span className="bg-[#F7F7F0] px-3 py-1 text-xs font-bold text-[#231F20]/80">
                            {project.clientType}
                          </span>
                          <span className="ruler-mono text-xs font-bold text-[#231F20]/70">
                            {projectPhotos.length} Foto
                          </span>
                        </div>

                        <h2 className="font-display mt-3 text-3xl font-black uppercase text-[#231F20] sm:text-4xl">
                          {project.title}
                        </h2>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#231F20]/80">
                          {project.summary}
                        </p>
                      </div>

                      <Link
                        href={`/portofolio/${project.id}`}
                        className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 bg-[#231F20] px-5 py-2.5 text-sm font-bold text-[#E5E56E] transition-colors hover:bg-[#D30B40] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40]"
                      >
                        <span>Buka Halaman {project.title}</span>
                        <span aria-hidden="true">&rarr;</span>
                      </Link>
                    </div>

                    <HorizontalScrollRail
                      label={`Galeri ${project.title}`}
                      ariaLabel={`Foto proyek ${project.title} scroll horizontal`}
                      itemCount={projectPhotos.length}
                    >
                      {projectPhotos.map((photo, idx) => (
                        <div
                          key={photo.id}
                          className="w-[72vw] max-w-[280px] shrink-0 snap-start overflow-hidden bg-[#F7F7F0] sm:w-[280px]"
                        >
                          <PortfolioPhoto
                            photo={photo}
                            aspectClass={activeCrop.className}
                            showCaptionOverlay
                            onClick={() =>
                              openLightboxWithList(projectPhotos, idx)
                            }
                          />
                        </div>
                      ))}
                    </HorizontalScrollRail>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Bottom Consultation CTA */}
      <section
        data-section-label="Konsultasi"
        className="bg-[#231F20] py-14 text-white"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-black uppercase text-[#E5E56E] sm:text-4xl">
              Ingin Menyiapkan Portofolio &amp; Branding Usaha Anda?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/80 sm:text-base">
              Ceritakan kebutuhan kemasan, konten media sosial, atau tampilan
              digital usaha Anda bersama tim PT Ruang Gemilang Kreatif.
            </p>
          </div>
          <a
            href={getWhatsAppUrl(
              "Halo PT Ruang Gemilang Kreatif, saya baru melihat Showcase Portofolio dan ingin berkonsultasi untuk usaha saya."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 bg-[#D30B40] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#b50936] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
          >
            <span>Konsultasi via WhatsApp</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </section>

      {lightboxState.index !== null && (
        <PhotoLightbox
          photos={lightboxState.photos}
          activeIndex={lightboxState.index}
          onClose={handleCloseLightbox}
          onNavigate={handleNavigateLightbox}
        />
      )}
    </div>
  );
}

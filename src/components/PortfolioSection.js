"use client";

import { useCallback, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  CROP_RATIOS,
  portfolioCategories,
  statusStyles,
} from "@/data/portfolio";
import HorizontalScrollRail from "./HorizontalScrollRail";
import PortfolioCard from "./PortfolioCard";
import PortfolioPhoto from "./PortfolioPhoto";

const PortfolioDetailModal = dynamic(() => import("./PortfolioDetailModal"));
const PhotoLightbox = dynamic(() => import("./PhotoLightbox"));

export default function PortfolioSection({ projects = [], extraPhotos = [] }) {
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [cropRatioId, setCropRatioId] = useState("4:3");
  const [activeProject, setActiveProject] = useState(null);
  const [lightboxState, setLightboxState] = useState({
    photos: [],
    index: null,
  });

  const handleCloseModal = useCallback(() => setActiveProject(null), []);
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
    if (selectedCategory === "Semua") return projects;
    return projects.filter((project) =>
      project.categories?.includes(selectedCategory)
    );
  }, [projects, selectedCategory]);

  const filmstripPhotos = useMemo(() => {
    const projectPhotos = filteredProjects.flatMap(
      (project) => project.photos || []
    );
    if (selectedCategory === "Semua" && extraPhotos.length > 0) {
      return [...projectPhotos, ...extraPhotos];
    }
    return projectPhotos;
  }, [filteredProjects, extraPhotos, selectedCategory]);

  const totalShowcasePhotos = useMemo(() => {
    const fromProjects = projects.reduce(
      (acc, project) => acc + (project.photos?.length || 0),
      0
    );
    return fromProjects + extraPhotos.length;
  }, [projects, extraPhotos]);

  const activeCrop =
    CROP_RATIOS.find((ratio) => ratio.id === cropRatioId) || CROP_RATIOS[0];

  const openProjectPhotoLightbox = useCallback((project, photoIndex) => {
    const list = project?.photos || [];
    if (list.length === 0) return;
    setLightboxState({
      photos: list,
      index: Math.min(Math.max(photoIndex, 0), list.length - 1),
    });
  }, []);

  const openFilmstripLightbox = useCallback(
    (index) => {
      if (filmstripPhotos.length === 0) return;
      setLightboxState({
        photos: filmstripPhotos,
        index,
      });
    },
    [filmstripPhotos]
  );

  return (
    <>
      <section
        id="portofolio"
        data-section-label="Portofolio"
        className="flex min-h-[calc(100svh-4.5rem)] flex-col justify-center bg-[#F7F7F0] py-12 text-[#231F20] scroll-mt-18 sm:py-16 md:min-h-[calc(100dvh-4.5rem)] md:snap-start"
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading + Showcase Page CTA */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center bg-[#D30B40] px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-white">
              Galeri Portofolio
            </span>
            <h2 className="font-display mt-4 text-4xl font-black uppercase leading-[0.98] text-[#231F20] sm:text-5xl">
              Studi Kasus Nyata, Eksplorasi Konsep &amp; Simulasi Digital
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#231F20]/80">
              Geser secara horizontal untuk menelusuri proyek maupun foto karya,
              atau buka halaman showcase penuh untuk melihat seluruh galeri
              dengan auto-crop rapi.
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            <Link
              href="/portofolio"
              className="inline-flex min-h-11 items-center gap-2 bg-[#231F20] px-5 py-2.5 text-sm font-bold text-[#E5E56E] transition-colors hover:bg-[#D30B40] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40]"
            >
              <span>Buka Showcase Portofolio ({totalShowcasePhotos} Foto)</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>

            <div className="flex flex-wrap gap-2">
              {Object.entries(statusStyles).map(([statusName, style]) => (
                <span
                  key={statusName}
                  className="inline-flex items-center px-3 py-1 text-xs font-extrabold"
                  style={{
                    backgroundColor: style.bg,
                    color: style.text,
                  }}
                >
                  {statusName}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Category Filters */}
        <div
          role="group"
          aria-label="Filter kategori portofolio"
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {portfolioCategories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-11 px-4 py-2 text-xs font-bold transition-colors duration-200 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F20] ${
                  isActive
                    ? "bg-[#231F20] text-[#E5E56E]"
                    : "bg-white text-[#231F20] hover:bg-[#231F20] hover:text-[#E5E56E]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Horizontal Scrollable Project Cards */}
        {filteredProjects.length > 0 ? (
          <div className="mt-10">
            <HorizontalScrollRail
              label={`Proyek Terkurasi (${filteredProjects.length})`}
              ariaLabel="Daftar proyek portofolio scroll horizontal"
              itemCount={filteredProjects.length}
            >
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="w-[86vw] max-w-[360px] shrink-0 snap-start sm:w-[400px] sm:max-w-none lg:w-[440px]"
                >
                  <PortfolioCard
                    project={project}
                    onSelect={setActiveProject}
                    onOpenPhoto={openProjectPhotoLightbox}
                  />
                </div>
              ))}
            </HorizontalScrollRail>
          </div>
        ) : (
          <div className="mt-10 bg-white p-8 text-center sm:p-10">
            <p className="text-base font-bold text-[#231F20]">
              Belum ada proyek pada kategori &ldquo;{selectedCategory}&rdquo;.
            </p>
            <p className="mt-1.5 text-sm text-[#231F20]/75">
              Tampilkan kembali seluruh proyek untuk melihat daftar studi kasus
              dan galeri foto.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory("Semua")}
              className="mt-4 inline-flex min-h-11 items-center bg-[#231F20] px-5 py-2.5 text-sm font-bold text-[#E5E56E] hover:bg-[#D30B40] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40]"
            >
              Reset Filter Kategori
            </button>
          </div>
        )}

        </div>
      </section>

      {/* Horizontal Multi-Photo Filmstrip */}
      {filmstripPhotos.length > 0 && (
        <section
          id="strip-foto"
          data-section-label="Galeri Foto"
          className="flex min-h-[calc(100svh-4.5rem)] flex-col justify-center border-t border-[#231F20]/10 bg-[#F7F7F0] py-12 text-[#231F20] scroll-mt-18 sm:py-16 md:min-h-[calc(100dvh-4.5rem)] md:snap-start"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="bg-white p-5 sm:p-7">
            <div className="mb-5 flex flex-col gap-4 pb-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-2xl font-black uppercase text-[#231F20] sm:text-3xl">
                  Strip Foto Karya ({filmstripPhotos.length} Foto)
                </h3>
                <p className="mt-1 text-xs text-[#231F20]/75 sm:text-sm">
                  Semua foto dengan berbagai dimensi otomatis di-crop seragam.
                  Klik foto mana saja untuk melihat ukuran penuh tanpa crop.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#231F20]/75">
                  Rasio Crop:
                </span>
                {CROP_RATIOS.map((ratio) => {
                  const isActive = cropRatioId === ratio.id;
                  return (
                    <button
                      key={ratio.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setCropRatioId(ratio.id)}
                      className={`min-h-11 px-3.5 py-1.5 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40] ${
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

            <HorizontalScrollRail
              label="Galeri Foto Horizontal"
              ariaLabel="Strip foto karya portofolio scroll horizontal"
              itemCount={filmstripPhotos.length}
              headerExtra={
                <Link
                  href="/portofolio"
                  className="text-xs font-extrabold text-[#D30B40] underline-offset-4 hover:underline"
                >
                  Lihat Grid Lengkap
                </Link>
              }
            >
              {filmstripPhotos.map((photo, index) => (
                <div
                  key={photo.id}
                  className="w-[70vw] max-w-[260px] shrink-0 snap-start overflow-hidden bg-[#F7F7F0] sm:w-[270px]"
                >
                  <PortfolioPhoto
                    photo={photo}
                    aspectClass={activeCrop.className}
                    showCaptionOverlay
                    onClick={() => openFilmstripLightbox(index)}
                  />
                </div>
              ))}
            </HorizontalScrollRail>
            </div>
          </div>
        </section>
      )}

      {/* Modal Detail Portofolio (code-split & loaded on demand) */}
      {activeProject && (
        <PortfolioDetailModal
          project={activeProject}
          onClose={handleCloseModal}
          onOpenPhoto={(photoIndex) =>
            openProjectPhotoLightbox(activeProject, photoIndex)
          }
        />
      )}

      {/* Lightbox Penampil Foto Utuh */}
      {lightboxState.index !== null && (
        <PhotoLightbox
          photos={lightboxState.photos}
          activeIndex={lightboxState.index}
          onClose={handleCloseLightbox}
          onNavigate={handleNavigateLightbox}
        />
      )}
    </>
  );
}

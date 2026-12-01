"use client";

import Link from "next/link";
import { statusStyles } from "@/data/portfolio";
import PortfolioPhoto from "./PortfolioPhoto";

export default function PortfolioCard({ project, onSelect, onOpenPhoto }) {
  const badge = statusStyles[project.status] || statusStyles["Simulasi"];
  const photos = project.photos || [];
  const coverPhoto = photos[0] || null;
  const thumbPhotos = photos.slice(0, 4);
  const extraCount = Math.max(0, photos.length - 4);

  return (
    <article className="flex h-full flex-col justify-between overflow-hidden bg-white transition-transform duration-300 hover:-translate-y-1">
      <div>
        {/* Cover Photo (auto-cropped 16:10, clickable to open full lightbox) */}
        <div className="relative bg-[#231F20]">
          {coverPhoto && (
            <PortfolioPhoto
              photo={coverPhoto}
              aspectClass="aspect-[16/10]"
              hasTopOverlay
              onClick={onOpenPhoto ? () => onOpenPhoto(project, 0) : undefined}
            />
          )}

          {/* Top Status & Photo Count Labels */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex flex-wrap items-center justify-between gap-2 p-3.5">
            <span
              className="px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider"
              style={{
                backgroundColor: badge.bg,
                color: badge.text,
              }}
            >
              {project.status}
            </span>
            <span className="ruler-mono bg-[#231F20]/90 px-3 py-1 text-[11px] font-bold text-[#E5E56E]">
              {photos.length} Foto
            </span>
          </div>
        </div>

        {/* Adaptive Cropped Thumbnail Strip */}
        {thumbPhotos.length > 0 && (
          <div
            className={`grid gap-1.5 bg-[#F7F7F0] p-2.5 ${
              thumbPhotos.length <= 2
                ? "grid-cols-2"
                : thumbPhotos.length === 3
                ? "grid-cols-3"
                : "grid-cols-4"
            }`}
          >
            {thumbPhotos.map((photo, index) => {
              const showMoreOverlay = index === 3 && extraCount > 0;
              return (
                <div
                  key={photo.id}
                  className="relative overflow-hidden bg-white"
                >
                  <PortfolioPhoto
                    photo={photo}
                    aspectClass="aspect-[4/3]"
                    onClick={
                      onOpenPhoto
                        ? () => onOpenPhoto(project, index)
                        : undefined
                    }
                  />
                  {showMoreOverlay && (
                    <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-[#231F20]/80 text-xs font-extrabold text-[#E5E56E]">
                      +{extraCount} Foto
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Card Body */}
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#D30B40]">
              {project.clientType}
            </p>
            <span className="text-[11px] font-semibold text-[#231F20]/70">
              {project.periodLabel}
            </span>
          </div>

          <h3 className="font-display mt-1.5 text-3xl font-black uppercase leading-none text-[#231F20]">
            {project.title}
          </h3>
          <p className="mt-1 text-xs font-bold text-[#231F20]/75">
            {project.subtitle}
          </p>

          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#231F20]/85">
            {project.summary}
          </p>

          {/* Compact Metrics Preview (up to 2 key highlights) */}
          {Array.isArray(project.metrics) && project.metrics.length > 0 && (
            <div className="mt-4 grid grid-cols-2 gap-2">
              {project.metrics.slice(0, 2).map((metric, idx) => (
                <div
                  key={idx}
                  className="bg-[#F7F7F0] px-3 py-2"
                >
                  <p className="font-display text-xl font-black text-[#231F20]">
                    {metric.value}
                  </p>
                  <p className="text-[11px] font-semibold text-[#231F20]/75">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Services Used */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {(project.servicesUsed || []).slice(0, 3).map((serviceName) => (
              <span
                key={serviceName}
                className="bg-[#F7F7F0] px-2.5 py-1 text-[11px] font-semibold text-[#231F20]"
              >
                {serviceName}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Card Footer Dual Actions */}
      <div className="flex flex-wrap gap-2 px-5 pb-5 pt-1 sm:px-6 sm:pb-6">
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex min-h-11 flex-1 items-center justify-center bg-[#F7F7F0] px-4 py-2.5 text-xs font-bold text-[#231F20] transition-colors hover:bg-[#E5E56E] sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40]"
        >
          Ringkasan Cepat
        </button>
        <Link
          href={`/portofolio/${project.id}`}
          className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 bg-[#231F20] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#D30B40] sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40]"
        >
          <span>Buka Galeri</span>
          <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </article>
  );
}

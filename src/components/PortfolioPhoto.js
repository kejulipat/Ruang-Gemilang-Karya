"use client";

import { useState } from "react";

export default function PortfolioPhoto({
  photo,
  aspectClass = "aspect-[4/3]",
  cropPosition,
  priority = false,
  className = "",
  showCaptionOverlay = false,
  hasTopOverlay = false,
  onClick,
  badgeText,
}) {
  const [loadedSrc, setLoadedSrc] = useState(null);
  const [errorSrc, setErrorSrc] = useState(null);

  const src = photo?.src || null;
  const isPlaceholder = Boolean(photo?.isPlaceholder || !src);
  const hasError = Boolean(src && errorSrc === src);
  const isLoaded = Boolean(src && loadedSrc === src);
  const effectiveCrop = cropPosition || photo?.cropPosition || "object-center";

  const content = (
    <div
      className={`relative w-full overflow-hidden bg-[#EAEAE0] ${aspectClass} ${className}`}
    >
      {/* Honest Placeholder or Error Fallback */}
      {(isPlaceholder || hasError) && (
        <div
          className={`flex h-full w-full flex-col justify-between bg-[#231F20] p-4 text-white ${
            hasTopOverlay ? "pt-14" : ""
          }`}
        >
          {!hasTopOverlay && (
            <div className="flex items-center justify-between gap-2">
              <span className="bg-[#E5E56E] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#231F20]">
                {hasError ? "Gagal Muat Foto" : "Slot Foto Lokal"}
              </span>
              {photo?.projectStatus && (
                <span className="text-[10px] font-bold uppercase tracking-wider text-white/75">
                  {photo.projectStatus}
                </span>
              )}
            </div>
          )}

          <div className="my-auto py-2 text-left">
            <p className="text-xs font-extrabold leading-snug text-white sm:text-sm">
              {photo?.caption || "Dokumentasi Proyek"}
            </p>
            <p className="ruler-mono mt-1.5 break-all text-[10px] text-[#E5E56E]">
              {hasError
                ? `File tidak terbaca: ${photo?.filename || "gambar"}`
                : `Taruh foto di: ${photo?.expectedPath || "public/portfolio/"}`}
            </p>
          </div>

          <div className="flex items-center justify-between pt-2 text-[10px] font-semibold text-white/75">
            <span>Auto-crop aktif</span>
            <span>Klik untuk detail</span>
          </div>
        </div>
      )}

      {/* Real Local Photo with Auto-Crop (object-cover) & Loading State */}
      {!isPlaceholder && !hasError && (
        <>
          {!isLoaded && (
            <div
              aria-hidden="true"
              className="absolute inset-0 z-0 flex items-center justify-center bg-[#EAEAE0] px-3 text-center"
            >
              <span className="text-[11px] font-bold text-[#231F20]/70">
                Memuat foto...
              </span>
            </div>
          )}

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={photo?.alt || photo?.caption || "Foto portofolio"}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            onLoad={() => setLoadedSrc(src)}
            onError={() => setErrorSrc(src)}
            className={`relative z-10 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${effectiveCrop}`}
          />

          {badgeText && (
            <span className="absolute left-3 top-3 z-20 bg-[#231F20]/90 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#E5E56E]">
              {badgeText}
            </span>
          )}

          {showCaptionOverlay && photo?.caption && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#231F20]/95 via-[#231F20]/70 to-transparent px-3.5 pb-3 pt-10 text-left">
              {photo?.projectTitle && (
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#E5E56E]">
                  {photo.projectTitle}
                </p>
              )}
              <p className="mt-0.5 line-clamp-2 text-xs font-bold leading-snug text-white">
                {photo.caption}
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={`Lihat foto ${photo?.caption || "portofolio"} dalam ukuran penuh`}
        className="group block w-full cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40]"
      >
        {content}
      </button>
    );
  }

  return content;
}

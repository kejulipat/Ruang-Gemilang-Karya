"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { getWhatsAppUrl } from "@/data/contact";
import { statusStyles } from "@/data/portfolio";

export default function PhotoLightbox({
  photos,
  activeIndex,
  onClose,
  onNavigate,
}) {
  const thumbListRef = useRef(null);
  const closeBtnRef = useRef(null);

  const isOpen =
    Array.isArray(photos) &&
    photos.length > 0 &&
    activeIndex !== null &&
    activeIndex >= 0 &&
    activeIndex < photos.length;

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        onNavigate((activeIndex + 1) % photos.length);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        onNavigate((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, photos, onClose, onNavigate]);

  useEffect(() => {
    if (!isOpen || !thumbListRef.current) return;
    const activeThumb = thumbListRef.current.querySelector(
      `[data-thumb-index="${activeIndex}"]`
    );
    activeThumb?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [isOpen, activeIndex]);

  if (!isOpen) return null;

  const activePhoto = photos[activeIndex];
  const statusStyle =
    statusStyles[activePhoto.projectStatus] || statusStyles["Proyek Nyata"];
  const hasMultiple = photos.length > 1;
  const canOpenProject =
    activePhoto.projectId && activePhoto.projectId !== "galeri";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Penampil foto portofolio: ${activePhoto.caption}`}
      className="fixed inset-0 z-50 flex flex-col bg-[#141112]/95 text-white"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 bg-[#231F20] px-4 py-3 sm:px-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex min-w-0 items-center gap-3">
          <span className="ruler-mono bg-white/10 px-2.5 py-1 text-xs font-bold text-[#E5E56E]">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(photos.length).padStart(2, "0")}
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="truncate text-sm font-extrabold text-white">
                {activePhoto.projectTitle || "Portofolio"}
              </p>
              {activePhoto.projectStatus && (
                <span
                  className="px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider"
                  style={{
                    backgroundColor: statusStyle.bg,
                    color: statusStyle.text,
                  }}
                >
                  {activePhoto.projectStatus}
                </span>
              )}
            </div>
            <p className="truncate text-xs text-white/75">
              {activePhoto.caption}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {canOpenProject && (
            <Link
              href={`/portofolio/${activePhoto.projectId}`}
              onClick={onClose}
              className="hidden min-h-11 items-center bg-white/12 px-4 text-xs font-bold text-white transition-colors hover:bg-[#E5E56E] hover:text-[#231F20] sm:inline-flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
            >
              Halaman Proyek
            </Link>
          )}
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup penampil foto"
            className="inline-flex h-11 min-w-11 items-center justify-center gap-1.5 bg-white/12 px-3.5 text-xs font-bold text-white transition-colors hover:bg-[#D30B40] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
          >
            <span>Tutup</span>
            <svg
              aria-hidden="true"
              className="h-4 w-4"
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
      </div>

      {/* Main Uncropped Photo Stage */}
      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden px-3 py-4 sm:px-14"
        onClick={(e) => e.stopPropagation()}
      >
        {hasMultiple && (
          <button
            type="button"
            onClick={() =>
              onNavigate((activeIndex - 1 + photos.length) % photos.length)
            }
            aria-label="Foto sebelumnya"
            className="absolute left-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-[#231F20] text-white transition-colors hover:bg-[#D30B40] sm:left-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
          >
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="square"
              strokeLinejoin="miter"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
        )}

        <div className="flex max-h-full max-w-full flex-col items-center justify-center">
          {activePhoto.isPlaceholder || !activePhoto.src ? (
            <div className="w-full max-w-xl bg-[#231F20] p-6 sm:p-8">
              <span className="inline-block bg-[#E5E56E] px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#231F20]">
                Slot Foto Lokal (Belum Ada File Gambar)
              </span>
              <h3 className="font-display mt-4 text-3xl font-black uppercase text-white">
                {activePhoto.caption}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                Foto dengan ukuran atau rasio apa pun yang dimasukkan ke folder
                proyek akan tampil ter-crop rapi di galeri dan muncul dalam
                ukuran penuh (tanpa crop) di penampil ini.
              </p>
              <div className="mt-4 bg-black/35 p-3.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-white/70">
                  Lokasi folder drop-in
                </p>
                <p className="ruler-mono mt-1 break-all text-xs font-semibold text-[#E5E56E]">
                  {activePhoto.expectedPath ||
                    `public/portfolio/${activePhoto.projectId}/`}
                </p>
              </div>
            </div>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={activePhoto.src}
              alt={activePhoto.alt || activePhoto.caption}
              className="max-h-[64vh] w-auto max-w-full object-contain"
            />
          )}
        </div>

        {hasMultiple && (
          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % photos.length)}
            aria-label="Foto berikutnya"
            className="absolute right-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-[#231F20] text-white transition-colors hover:bg-[#D30B40] sm:right-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
          >
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="square"
              strokeLinejoin="miter"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        )}
      </div>

      {/* Bottom Info + Horizontal Thumbnail Strip */}
      <div
        className="bg-[#231F20] px-4 py-3 sm:px-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold text-white/85">
              Tampilan penuh tanpa crop. Gunakan tombol panah keyboard atau
              pilih thumbnail di bawah.
            </p>
            <a
              href={getWhatsAppUrl(
                `Halo PT Ruang Gemilang Kreatif, saya tertarik berkonsultasi mengenai portofolio "${activePhoto.projectTitle}" (${activePhoto.caption}).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center bg-[#D30B40] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#b50936] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
            >
              Konsultasi Karya Serupa
            </a>
          </div>

          {hasMultiple && (
            <div
              ref={thumbListRef}
              className="horizontal-scroll-track flex gap-2 overflow-x-auto pb-1.5"
              aria-label="Daftar thumbnail foto"
            >
              {photos.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-thumb-index={idx}
                    onClick={() => onNavigate(idx)}
                    aria-label={`Pilih foto ${idx + 1}: ${item.caption}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative h-14 w-14 shrink-0 overflow-hidden transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E] ${
                      isActive ? "opacity-100" : "opacity-55 hover:opacity-95"
                    }`}
                  >
                    {item.isPlaceholder || !item.src ? (
                      <div className="flex h-full w-full items-center justify-center bg-white/10 text-[10px] font-bold text-[#E5E56E]">
                        {String(idx + 1).padStart(2, "0")}
                      </div>
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.src}
                        alt={item.caption}
                        className="h-full w-full object-cover"
                      />
                    )}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-1 bg-[#E5E56E]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

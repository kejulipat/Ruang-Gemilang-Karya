"use client";

import { useEffect, useRef, useState } from "react";
import { getWhatsAppUrl } from "@/data/contact";

const SCROLL_THRESHOLD_PX = 360;

export default function FloatingActions() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const toggleBtnRef = useRef(null);

  useEffect(() => {
    let ticking = false;

    const updateVisibility = () => {
      const nextVisible = window.scrollY > SCROLL_THRESHOLD_PX;
      setVisible(nextVisible);
      if (!nextVisible) {
        setOpen(false);
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateVisibility);
      }
    };

    updateVisibility();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleBackToTop = () => {
    setOpen(false);
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <div
      ref={containerRef}
      aria-hidden={!visible}
      className={`fixed bottom-4 right-4 z-40 transition-[opacity,transform] duration-200 md:bottom-6 md:right-16 ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <div
        id="floating-actions-menu"
        role="group"
        aria-label="Menu aksi cepat"
        aria-hidden={!visible || !open}
        className={`absolute bottom-full right-0 mb-2.5 flex flex-col items-end gap-2.5 transition-[opacity,transform] duration-200 ${
          visible && open
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-2 scale-95 opacity-0"
        }`}
      >
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setOpen(false)}
          tabIndex={visible && open ? 0 : -1}
          aria-label="Konsultasi cepat via WhatsApp"
          className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap border-2 border-[#231F20] bg-[#66CC69] px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider text-[#231F20] shadow-[4px_4px_0_0_#231F20] transition-[transform,background-color] duration-150 hover:-translate-y-0.5 hover:bg-[#E5E56E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40]"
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
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={handleBackToTop}
          tabIndex={visible && open ? 0 : -1}
          aria-label="Kembali ke atas halaman"
          className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap border-2 border-[#231F20] bg-[#231F20] px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider text-[#E5E56E] shadow-[4px_4px_0_0_#D30B40] transition-[transform,background-color,color] duration-150 hover:-translate-y-0.5 hover:bg-[#D30B40] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
        >
          <svg
            aria-hidden="true"
            className="h-4 w-4 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="square"
            strokeLinejoin="miter"
          >
            <path d="M12 19V5M5 12l7-7 7 7" />
          </svg>
          <span>Ke Atas</span>
        </button>
      </div>

      <button
        ref={toggleBtnRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        tabIndex={visible ? 0 : -1}
        aria-expanded={open}
        aria-controls="floating-actions-menu"
        aria-label={open ? "Tutup menu aksi cepat" : "Buka menu aksi cepat"}
        className={`inline-flex h-12 w-12 items-center justify-center border-2 border-[#231F20] transition-[transform,background-color,color] duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E] ${
          open
            ? "bg-[#D30B40] text-white shadow-[4px_4px_0_0_#231F20] hover:bg-[#231F20] hover:text-[#E5E56E]"
            : "bg-[#231F20] text-[#E5E56E] shadow-[4px_4px_0_0_#D30B40] hover:bg-[#D30B40] hover:text-white"
        }`}
      >
        <svg
          aria-hidden="true"
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="square"
          strokeLinejoin="miter"
        >
          {open ? (
            <>
              <path d="M6 6l12 12" />
              <path d="M18 6l-12 12" />
            </>
          ) : (
            <>
              <path d="M4 7h16" />
              <path d="M4 12h16" />
              <path d="M4 17h16" />
            </>
          )}
        </svg>
      </button>
    </div>
  );
}

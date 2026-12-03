"use client";

import { useEffect, useState } from "react";
import { getWhatsAppUrl } from "@/data/contact";

const SCROLL_THRESHOLD_PX = 360;

export default function FloatingActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ticking = false;

    const updateVisibility = () => {
      setVisible(window.scrollY > SCROLL_THRESHOLD_PX);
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

  const handleBackToTop = () => {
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
      aria-hidden={!visible}
      className={`fixed bottom-4 right-4 z-40 flex items-center gap-2 transition-[opacity,transform] duration-200 md:bottom-6 md:right-16 ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={visible ? 0 : -1}
        aria-label="Konsultasi cepat via WhatsApp"
        className="inline-flex min-h-11 items-center gap-2 border-2 border-[#231F20] bg-[#66CC69] px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider text-[#231F20] shadow-[4px_4px_0_0_#231F20] transition-[transform,background-color] duration-150 hover:-translate-y-0.5 hover:bg-[#E5E56E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40]"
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
        tabIndex={visible ? 0 : -1}
        aria-label="Kembali ke atas halaman"
        className="inline-flex min-h-11 items-center gap-1.5 border-2 border-[#231F20] bg-[#231F20] px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider text-[#E5E56E] shadow-[4px_4px_0_0_#D30B40] transition-[transform,background-color,color] duration-150 hover:-translate-y-0.5 hover:bg-[#D30B40] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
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
  );
}

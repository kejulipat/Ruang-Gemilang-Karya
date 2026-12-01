"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export default function HorizontalScrollRail({
  label,
  ariaLabel,
  itemCount = 0,
  headerExtra = null,
  children,
}) {
  const trackRef = useRef(null);
  const [scrollState, setScrollState] = useState({
    canLeft: false,
    canRight: false,
    progress: 0,
  });

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 4) {
      setScrollState({ canLeft: false, canRight: false, progress: 100 });
      return;
    }
    const left = el.scrollLeft;
    setScrollState({
      canLeft: left > 4,
      canRight: left < maxScroll - 4,
      progress: Math.min(100, Math.max(0, (left / maxScroll) * 100)),
    });
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const rafId = window.requestAnimationFrame(updateScrollState);

    el.addEventListener("scroll", updateScrollState, { passive: true });
    let resizeObserver = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(updateScrollState);
      resizeObserver.observe(el);
    } else {
      window.addEventListener("resize", updateScrollState);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      el.removeEventListener("scroll", updateScrollState);
      if (resizeObserver) {
        resizeObserver.disconnect();
      } else {
        window.removeEventListener("resize", updateScrollState);
      }
    };
  }, [updateScrollState, itemCount]);

  const scrollByDirection = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.78));
    el.scrollBy({
      left: direction * step,
      behavior: "smooth",
    });
  };

  return (
    <div className="min-w-0">
      {/* Rail Header with Sharp Controls */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          {label && (
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#231F20]">
              {label}
            </p>
          )}
          <span className="text-xs font-semibold text-[#231F20]/75">
            Geser horizontal atau gunakan tombol panah
          </span>
          {headerExtra}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByDirection(-1)}
            disabled={!scrollState.canLeft}
            aria-label={`Geser ke kiri pada ${label || "daftar"}`}
            className="inline-flex h-11 w-11 items-center justify-center bg-[#231F20] text-[#E5E56E] transition-colors hover:bg-[#D30B40] hover:text-white disabled:cursor-not-allowed disabled:bg-[#231F20]/15 disabled:text-[#231F20]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40]"
          >
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="square"
              strokeLinejoin="miter"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => scrollByDirection(1)}
            disabled={!scrollState.canRight}
            aria-label={`Geser ke kanan pada ${label || "daftar"}`}
            className="inline-flex h-11 w-11 items-center justify-center bg-[#231F20] text-[#E5E56E] transition-colors hover:bg-[#D30B40] hover:text-white disabled:cursor-not-allowed disabled:bg-[#231F20]/15 disabled:text-[#231F20]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40]"
          >
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="square"
              strokeLinejoin="miter"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Horizontal Scroll Container */}
      <div
        ref={trackRef}
        role="region"
        aria-label={ariaLabel || label || "Daftar scroll horizontal"}
        tabIndex={0}
        className="horizontal-scroll-track flex min-w-0 snap-x snap-mandatory gap-4 overflow-x-auto pb-4 scroll-smooth sm:gap-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D30B40]"
      >
        {children}
      </div>

      {/* Sharp Progress Track */}
      {(scrollState.canLeft || scrollState.canRight) && (
        <div
          aria-hidden="true"
          className="mt-2 h-1.5 w-full overflow-hidden bg-[#231F20]/12"
        >
          <div
            className="h-full bg-[#D30B40] transition-[width] duration-150"
            style={{ width: `${Math.max(18, scrollState.progress)}%` }}
          />
        </div>
      )}
    </div>
  );
}

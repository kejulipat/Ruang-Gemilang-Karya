"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "./BrandLogo";
import { getWhatsAppUrl } from "@/data/contact";

const NAV_ITEMS = [
  { id: "tentang", label: "Tentang", href: "/#tentang" },
  { id: "layanan", label: "Layanan", href: "/#layanan" },
  { id: "paket", label: "Paket", href: "/#paket" },
  { id: "alur-kerja", label: "Alur Kerja", href: "/#alur-kerja" },
  { id: "portofolio", label: "Portofolio", href: "/portofolio" },
  { id: "edukasi", label: "Edukasi", href: "/edukasi" },
  { id: "tim", label: "Tim", href: "/#tim" },
];

const MOBILE_NAV_ITEMS = [
  ...NAV_ITEMS,
  { id: "faq", label: "FAQ", href: "/#faq" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [scrolled, setScrolled] = useState(false);

  const isPortfolioRoute = pathname.startsWith("/portofolio");
  const isEdukasiRoute = pathname.startsWith("/edukasi");

  useEffect(() => {
    let ticking = false;
    const updateScrolled = () => {
      setScrolled(window.scrollY > 24);
      ticking = false;
    };
    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScrolled);
      }
    };
    updateScrolled();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = [
      "beranda",
      "tentang",
      "filosofi-logo",
      "nilai",
      "layanan",
      "paket",
      "alur-kerja",
      "portofolio",
      "strip-foto",
      "testimoni",
      "edukasi",
      "tim",
      "faq",
      "kontak",
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const mapToNavSection = (id) => {
      if (id === "beranda") return "";
      if (id === "filosofi-logo" || id === "nilai") return "tentang";
      if (id === "strip-foto") return "portofolio";
      if (
        id === "paket" ||
        id === "testimoni" ||
        id === "edukasi" ||
        id === "faq"
      ) {
        return id;
      }
      return id;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(mapToNavSection(entry.target.id));
          }
        });
      },
      { rootMargin: "-28% 0px -55% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const handleMobileLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled ? "bg-[#231F20]/95 backdrop-blur-md" : "bg-[#231F20]"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Company Logo & Companion Legal Name */}
        <Link
          href={pathname === "/" ? "#beranda" : "/"}
          aria-label="Kembali ke beranda PT Ruang Gemilang Kreatif"
          className="group flex items-center gap-2 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5E56E]"
        >
          <BrandLogo
            variant="white"
            type="full"
            showLegalName
            legalNameClassName="text-white group-hover:text-[#E5E56E] transition-colors"
            imageClassName="h-9 sm:h-10 w-auto"
            priority
          />
        </Link>

        {/* Right: Desktop Navigation + WhatsApp CTA */}
        <nav
          aria-label="Navigasi utama"
          className="hidden lg:flex items-center gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              (item.id === "portofolio" && isPortfolioRoute) ||
              (item.id === "edukasi" && isEdukasiRoute) ||
              (pathname === "/" && activeSection === item.id);
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`relative whitespace-nowrap px-2.5 py-2 text-[13px] font-semibold transition-colors duration-200 xl:px-3.5 xl:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E] ${
                  isActive
                    ? "bg-white/12 text-[#E5E56E]"
                    : "text-white/85 hover:bg-white/8 hover:text-white"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-1/2 h-1 w-4 -translate-x-1/2 bg-[#D30B40]"
                  />
                )}
              </Link>
            );
          })}

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap bg-[#D30B40] px-4 py-2.5 text-xs font-bold text-white transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#b50936] xl:ml-3 xl:px-5 xl:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
          >
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="square"
              strokeLinejoin="miter"
            >
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
            <span>Konsultasi Gratis</span>
          </a>
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 bg-[#D30B40] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#b50936] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
          >
            <span>Konsultasi</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-panel"
            aria-label={
              mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
            }
            className="inline-flex h-11 w-11 items-center justify-center bg-white/12 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
          >
            {mobileOpen ? (
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="square"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="square"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Panel (thumb-friendly) */}
      {mobileOpen && (
        <div
          id="mobile-navigation-panel"
          className="bg-[#1B1819] px-4 pb-6 pt-4 lg:hidden"
        >
          <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#E5E56E]">
            PT Ruang Gemilang Kreatif
          </p>
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-1.5">
            {MOBILE_NAV_ITEMS.map((item) => {
              const isActive =
                (item.id === "portofolio" && isPortfolioRoute) ||
                (item.id === "edukasi" && isEdukasiRoute) ||
                (pathname === "/" && activeSection === item.id);
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={handleMobileLinkClick}
                  className={`flex min-h-11 items-center justify-between px-4 py-3 text-base font-semibold transition-colors ${
                    isActive
                      ? "bg-[#E5E56E] text-[#231F20]"
                      : "bg-white/5 text-white hover:bg-white/10"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 ${
                      isActive ? "bg-[#D30B40]" : "bg-white/30"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="mt-4">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleMobileLinkClick}
              className="flex min-h-11 w-full items-center justify-center gap-2 bg-[#D30B40] px-5 py-3.5 text-base font-bold text-white hover:bg-[#b50936]"
            >
              <span>Konsultasi Gratis via WhatsApp</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

import { companyProfile } from "@/data/company";
import { getWhatsAppUrl } from "@/data/contact";
import { BrandLogo, HouseFlowerWatermark } from "./BrandPattern";

export default function HeroSection() {
  return (
    <section
      id="beranda"
      data-section-label="Beranda"
      className="relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-center overflow-hidden bg-[#231F20] text-white scroll-mt-18 md:min-h-[calc(100dvh-4.5rem)] md:snap-start"
    >
      {/* Geometric house-flower watermark backdrop */}
      <HouseFlowerWatermark
        className="pointer-events-none absolute -right-24 -top-20 h-105 w-105 text-[#E5E56E]"
        opacity={0.04}
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Brand Headline, Narrative, CTAs, and 4 Focus Pillars */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 bg-white/8 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#E5E56E]">
              <span
                aria-hidden="true"
                className="h-2 w-2 bg-[#D30B40]"
              />
              <span>{companyProfile.legalName}</span>
            </div>

            <h1 className="font-display mt-6 text-5xl font-black uppercase leading-[0.94] tracking-tight text-white sm:text-6xl lg:text-[78px]">
              Bersinar{" "}
              <span className="relative inline-block text-[#E5E56E]">
                Bersama
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1.5 left-0 h-2 w-full bg-[#D30B40]"
                />
              </span>
            </h1>

            <p className="mt-5 text-xl font-bold tracking-tight text-white sm:text-2xl">
              {companyProfile.subTagline}.
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              {companyProfile.heroDescription}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2.5 bg-[#D30B40] px-7 py-4 text-base font-bold text-white transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#b50936] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
              >
                <span>Konsultasi Sekarang</span>
                <svg
                  aria-hidden="true"
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                >
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>

              <a
                href="#layanan"
                className="inline-flex min-h-11 items-center justify-center gap-2 bg-white px-7 py-4 text-base font-bold text-[#231F20] transition-colors duration-200 hover:bg-[#E5E56E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
              >
                <span>Lihat Katalog Layanan</span>
              </a>
            </div>

            {/* 4 Focus Pillars Strip */}
            <div className="mt-10 grid grid-cols-2 gap-4 pt-4 sm:grid-cols-4">
              {companyProfile.heroHighlights.map((pillar) => (
                <div key={pillar.id} className="bg-white/6 p-3.5">
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 shrink-0"
                      style={{ backgroundColor: pillar.accent }}
                    />
                    <span className="font-display text-lg font-extrabold uppercase tracking-wide text-white">
                      {pillar.title}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-snug text-white/75">
                    {pillar.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Editorial Studio Visual Showcase Composition */}
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Background geometric offset block */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 bg-white/8"
              />

              {/* Primary Signature Identity Card (#D30B40 on #E5E56E) */}
              <div className="relative bg-[#E5E56E] p-6 text-[#231F20]">
                <div className="flex items-center justify-between gap-2 pb-2">
                  <span className="inline-flex items-center bg-[#231F20] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#E5E56E]">
                    &ldquo;{companyProfile.logoQuote}&rdquo;
                  </span>
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#D30B40]">
                    STUDIO PREVIEW
                  </span>
                </div>

                <div className="my-5 flex flex-col items-start gap-3">
                  <BrandLogo
                    variant="magenta"
                    type="full"
                    imageClassName="h-14 sm:h-16 w-auto"
                    priority
                  />
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#231F20]/85">
                    {companyProfile.legalName} / {companyProfile.tagline}
                  </p>
                </div>

                {/* Creative & Digital Showcase Mockups */}
                <div className="grid grid-cols-12 gap-3 pt-1">
                  {/* Mockup 1: Packaging & Brand Card */}
                  <div className="col-span-7 bg-[#231F20] p-4 text-white">
                    <div className="flex items-center justify-between">
                      <span className="bg-[#66CC69] px-2 py-0.5 text-[10px] font-extrabold uppercase text-[#231F20]">
                        Branding &amp; Kemasan
                      </span>
                      <span className="text-[10px] font-semibold text-white/75">
                        Mockup
                      </span>
                    </div>
                    <div className="mt-3 bg-white/8 p-3">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#66CC69]">
                          <span className="font-display text-sm font-black text-[#231F20]">
                            FB
                          </span>
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-white">
                            Studi Kasus: Fresh Bite
                          </p>
                          <p className="truncate text-[11px] text-white/75">
                            100% Habis Terjual / Wisuda UNNES
                          </p>
                        </div>
                      </div>
                      <div className="mt-3 grid grid-cols-2 gap-2 text-center">
                        <div className="bg-white/10 px-2 py-1.5">
                          <span className="block font-display text-base font-black text-[#E5E56E]">
                            87
                          </span>
                          <span className="block text-[10px] text-white/75">
                            Paket Terjual
                          </span>
                        </div>
                        <div className="bg-white/10 px-2 py-1.5">
                          <span className="block font-display text-base font-black text-[#66CC69]">
                            ~25%
                          </span>
                          <span className="block text-[10px] text-white/75">
                            Margin
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Mockup 2: UI/UX & Social Content Card */}
                  <div className="col-span-5 flex flex-col justify-between bg-white p-3.5 text-[#231F20]">
                    <div>
                      <span className="inline-block bg-[#245B8F] px-2 py-0.5 text-[10px] font-extrabold uppercase text-white">
                        UI/UX &amp; Feed
                      </span>
                      <p className="mt-2 text-xs font-extrabold leading-snug">
                        Kalola Konsep App
                      </p>
                      <p className="mt-0.5 text-[10px] text-[#231F20]/70">
                        5 Frame Promo
                      </p>
                    </div>

                    {/* Mini mobile UI wireframe illustration */}
                    <div className="mt-3 bg-[#F7F7F0] p-2">
                      <div className="flex items-center justify-between">
                        <span className="h-1.5 w-8 bg-[#231F20]/30" />
                        <span className="h-2 w-2 bg-[#D30B40]" />
                      </div>
                      <div className="mt-2 space-y-1.5">
                        <div className="flex h-5 items-center bg-[#245B8F]/20 px-1.5">
                          <span className="h-1.5 w-10 bg-[#245B8F]" />
                        </div>
                        <div className="grid grid-cols-2 gap-1">
                          <div className="h-6 bg-[#E5E56E]" />
                          <div className="h-6 bg-[#66CC69]/60" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Studio Bar */}
                <div className="mt-4 flex items-center justify-between bg-[#231F20]/10 px-3.5 py-2 text-xs font-semibold text-[#231F20]">
                  <span>9 Layanan Kreatif &amp; Digital Terkurasi</span>
                  <a
                    href="#portofolio"
                    className="font-bold text-[#D30B40] underline decoration-2 underline-offset-4 hover:text-[#231F20]"
                  >
                    Lihat Karya &rarr;
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

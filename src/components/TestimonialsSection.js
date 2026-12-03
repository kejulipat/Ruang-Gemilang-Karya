import Link from "next/link";
import {
  clientTestimonials,
  conceptCaseHighlight,
  impactHighlights,
} from "@/data/testimonials";
import { HouseFlowerWatermark } from "./BrandPattern";

export default function TestimonialsSection() {
  return (
    <section
      id="testimoni"
      data-section-label="Testimoni"
      className="relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-center overflow-hidden bg-[#231F20] py-12 text-white scroll-mt-18 sm:py-16 md:min-h-[calc(100dvh-4.5rem)] md:snap-start"
    >
      {/* Decorative geometric house-flower backdrop */}
      <HouseFlowerWatermark
        className="pointer-events-none absolute -left-24 -bottom-24 h-96 w-96 text-[#E5E56E]"
        opacity={0.04}
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center bg-[#D30B40] px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-white">
                Dampak &amp; Testimoni Klien
              </span>
              <span className="ruler-mono inline-flex items-center bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#E5E56E]">
                Data Terverifikasi &bull; Tanpa Kutipan Fiktif
              </span>
            </div>

            <h2 className="font-display mt-4 text-4xl font-black uppercase leading-[0.98] text-white sm:text-5xl">
              Bukti Dampak Nyata pada{" "}
              <span className="text-[#E5E56E]">Studi Kasus UMKM</span>
            </h2>

            <p className="mt-3 text-base leading-relaxed text-white/80">
              Seluruh angka dampak dan perbandingan sebelum&ndash;sesudah di bawah
              ini bersumber langsung dari arsip proyek nyata{" "}
              <strong className="font-bold text-white">Fresh Bite</strong> dan{" "}
              <strong className="font-bold text-white">Damar Catering</strong>,
              serta eksplorasi konsep{" "}
              <strong className="font-bold text-white">Kalola</strong>. Slot
              kutipan klien ditandai transparan sebagai draf hingga kutipan
              verbatim resmi diterima.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/portofolio"
              className="inline-flex min-h-11 items-center gap-2 bg-white px-5 py-3 text-sm font-bold text-[#231F20] transition-colors hover:bg-[#E5E56E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
            >
              <span>Jelajahi Semua Studi Kasus</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>

        {/* 4 Verified Agency & Case Impact Counters */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {impactHighlights.map((stat) => (
            <Link
              key={stat.id}
              href={stat.href}
              className="group relative flex flex-col justify-between bg-white/6 p-5 transition-[transform,background-color] duration-200 hover:-translate-y-1 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
            >
              <div
                aria-hidden="true"
                className="absolute left-0 top-0 h-1.5 w-full"
                style={{ backgroundColor: stat.accent }}
              />

              <div>
                <div className="flex items-center justify-between gap-2 pt-1">
                  <span
                    className="ruler-mono inline-flex px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider"
                    style={{
                      backgroundColor: stat.accent,
                      color: stat.textOnAccent,
                    }}
                  >
                    {stat.sourceTag}
                  </span>
                  <span className="ruler-mono text-xs font-bold text-white/50">
                    /{stat.number}
                  </span>
                </div>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-black uppercase leading-none text-white sm:text-5xl">
                    {stat.value}
                  </span>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#E5E56E]">
                    {stat.unit}
                  </span>
                </div>

                <h3 className="mt-2 text-sm font-bold text-white">
                  {stat.label}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                  {stat.detail}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs font-bold text-[#E5E56E] group-hover:text-white">
                <span>Lihat Detail Sumber</span>
                <span aria-hidden="true">&rarr;</span>
              </div>
            </Link>
          ))}
        </div>

        {/* Client Impact & Quote Template Cards (Fresh Bite & Damar Catering) */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {clientTestimonials.map((item) => (
            <article
              key={item.id}
              className="relative flex flex-col justify-between bg-[#F7F7F0] p-6 text-[#231F20] sm:p-8"
            >
              {/* Top Accent Strip */}
              <div
                aria-hidden="true"
                className="absolute left-0 top-0 h-2 w-full"
                style={{ backgroundColor: item.accent }}
              />

              <div>
                {/* Card Header: Client Identity & Honest Status */}
                <div className="flex flex-wrap items-start justify-between gap-3 pt-1">
                  <div className="flex items-center gap-3.5">
                    <div
                      className="font-display flex h-12 w-12 shrink-0 items-center justify-center text-xl font-black"
                      style={{
                        backgroundColor: item.accent,
                        color: item.textOnAccent,
                      }}
                    >
                      {item.monogram}
                    </div>
                    <div>
                      <h3 className="font-display text-3xl font-black uppercase leading-none text-[#231F20]">
                        {item.clientName}
                      </h3>
                      <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#D30B40]">
                        {item.clientType}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-1.5 sm:items-end">
                    <span className="inline-flex items-center bg-[#66CC69] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#231F20]">
                      {item.status}
                    </span>
                    <span className="ruler-mono text-[11px] font-bold text-[#231F20]/70">
                      {item.periodLabel}
                    </span>
                  </div>
                </div>

                {/* Case Summary */}
                <p className="mt-4 text-sm leading-relaxed text-[#231F20]/85">
                  {item.caseSummary}
                </p>

                {/* Verified Metrics Strip */}
                <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {item.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="bg-white p-3"
                    >
                      <p className="font-display text-xl font-black leading-none text-[#231F20] sm:text-2xl">
                        {metric.value}
                      </p>
                      <p className="mt-1 text-[11px] font-semibold leading-tight text-[#231F20]/75">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Before / After Comparison */}
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="border-l-4 border-[#D30B40] bg-white p-3.5">
                    <span className="ruler-mono text-[10px] font-extrabold uppercase tracking-widest text-[#D30B40]">
                      Sebelum Pendampingan
                    </span>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#231F20]/80">
                      {item.beforeAfter.before}
                    </p>
                  </div>

                  <div className="border-l-4 border-[#66CC69] bg-white p-3.5">
                    <span className="ruler-mono text-[10px] font-extrabold uppercase tracking-widest text-[#231F20]">
                      Sesudah Kolaborasi
                    </span>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#231F20]/90">
                      {item.beforeAfter.after}
                    </p>
                  </div>
                </div>

                {/* Transparent Quote Template Slot */}
                <div className="mt-5 border-2 border-dashed border-[#231F20]/25 bg-white/80 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="ruler-mono bg-[#231F20] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#E5E56E]">
                      {item.isDraftQuote
                        ? item.quoteStatusLabel
                        : "Kutipan Terverifikasi"}
                    </span>
                    {item.isDraftQuote && (
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#D30B40]">
                        Template Kutipan
                      </span>
                    )}
                  </div>

                  <blockquote className="mt-2.5 text-sm font-semibold italic leading-relaxed text-[#231F20]">
                    &ldquo;{item.draftQuotePlaceholder}&rdquo;
                  </blockquote>

                  <p className="mt-2 text-[11px] leading-relaxed text-[#231F20]/75">
                    {item.testimonialNote}
                  </p>
                </div>
              </div>

              {/* Card Footer: Services & Link to Case Study */}
              <div className="mt-6 flex flex-col gap-4 border-t border-[#231F20]/15 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {item.servicesUsed.map((service) => (
                    <span
                      key={service}
                      className="bg-[#231F20]/8 px-2.5 py-1 text-[11px] font-semibold text-[#231F20]"
                    >
                      {service}
                    </span>
                  ))}
                </div>

                <Link
                  href={item.projectUrl}
                  className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 bg-[#231F20] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#E5E56E] transition-colors hover:bg-[#D30B40] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40]"
                >
                  <span>Studi Kasus {item.clientName}</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Concept Case Strip (Kalola — Transparently Labeled) */}
        <div className="mt-6 flex flex-col justify-between gap-5 border-l-4 border-[#245B8F] bg-white/8 p-5 sm:p-6 lg:flex-row lg:items-center">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-[#E5E56E] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#231F20]">
                {conceptCaseHighlight.status}
              </span>
              <span className="ruler-mono text-[11px] font-bold uppercase tracking-wider text-white/75">
                {conceptCaseHighlight.clientType} &bull;{" "}
                {conceptCaseHighlight.periodLabel}
              </span>
            </div>

            <h3 className="font-display mt-2 text-2xl font-black uppercase text-white">
              {conceptCaseHighlight.title}:{" "}
              <span className="text-[#E5E56E]">
                5 Frame Narasi Promosi &amp; Mockup UI
              </span>
            </h3>

            <p className="mt-1.5 text-xs leading-relaxed text-white/80 sm:text-sm">
              {conceptCaseHighlight.summary}{" "}
              <span className="text-white/65">
                ({conceptCaseHighlight.transparencyNote})
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href={conceptCaseHighlight.projectUrl}
              className="inline-flex min-h-11 items-center justify-center gap-2 bg-[#245B8F] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#E5E56E] hover:text-[#231F20] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
            >
              <span>Lihat Konsep Kalola</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link
              href="#kontak"
              className="inline-flex min-h-11 items-center justify-center gap-2 bg-[#D30B40] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#b50936] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
            >
              <span>Diskusi Proyek Anda</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

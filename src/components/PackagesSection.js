"use client";

import { useState } from "react";
import {
  bundlingPackages,
  formatRupiah,
  getPackageWhatsAppUrl,
  packageAddOns,
} from "@/data/packages";

export default function PackagesSection() {
  const defaultPackage =
    bundlingPackages.find((pkg) => pkg.featured) || bundlingPackages[0];
  const [selectedPackageId, setSelectedPackageId] = useState(defaultPackage.id);
  const [selectedAddOnIds, setSelectedAddOnIds] = useState([]);
  const [businessName, setBusinessName] = useState("");

  const activePackage =
    bundlingPackages.find((pkg) => pkg.id === selectedPackageId) ||
    defaultPackage;

  const selectedAddOns = packageAddOns.filter((addOn) =>
    selectedAddOnIds.includes(addOn.id)
  );

  const addOnTotal = selectedAddOns.reduce(
    (total, addOn) => total + (addOn.priceValue || 0),
    0
  );
  const estimatedTotal = (activePackage.basePrice || 0) + addOnTotal;

  const whatsappUrl = getPackageWhatsAppUrl(
    activePackage.name,
    selectedAddOns,
    businessName
  );

  function toggleAddOn(addOnId) {
    setSelectedAddOnIds((prev) =>
      prev.includes(addOnId)
        ? prev.filter((id) => id !== addOnId)
        : [...prev, addOnId]
    );
  }

  return (
    <section
      id="paket"
      data-section-label="Paket"
      className="flex min-h-[calc(100svh-4.5rem)] flex-col justify-center border-t border-[#231F20]/10 bg-white py-12 text-[#231F20] scroll-mt-18 sm:py-16 md:min-h-[calc(100dvh-4.5rem)] md:snap-start"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center bg-[#E5E56E] px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#231F20]">
              Paket Bundling &amp; Estimasi
            </span>
            <h2 className="font-display mt-4 text-4xl font-black uppercase leading-[0.98] text-[#231F20] sm:text-5xl">
              Paket Solusi UMKM dengan{" "}
              <span className="text-[#D30B40]">Estimasi Transparan</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#231F20]/75">
              Pilih paket bundling sesuai fase pertumbuhan usaha Anda, tambahkan
              kebutuhan opsional di estimator, lalu kirim ringkasan scope
              langsung ke WhatsApp kami.
            </p>
          </div>

          <div className="max-w-sm border-l-4 border-[#231F20] bg-[#F7F7F0] px-5 py-3.5 text-xs leading-relaxed font-medium text-[#231F20]/85">
            <span className="block font-extrabold uppercase tracking-[0.12em] text-[#231F20]">
              Catatan Harga Awal
            </span>
            Seluruh angka merupakan estimasi mulai yang transparan. Nilai final
            disesuaikan dengan ruang lingkup &amp; kebutuhan riil UMKM Anda.
          </div>
        </div>

        {/* 3 Bundling Package Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {bundlingPackages.map((pkg) => {
            const isSelected = pkg.id === activePackage.id;

            return (
              <article
                key={pkg.id}
                className={`flex flex-col justify-between border-2 bg-[#F7F7F0] transition-[transform,border-color,box-shadow] duration-200 ${
                  isSelected
                    ? "border-[#231F20] shadow-[6px_6px_0_0_#231F20] -translate-y-0.5"
                    : "border-[#231F20]/20 hover:border-[#231F20]"
                }`}
              >
                <div>
                  {/* Package Accent Bar */}
                  <div
                    className="flex items-center justify-between gap-2 px-5 py-3"
                    style={{
                      backgroundColor: pkg.accent,
                      color: pkg.textOnAccent,
                    }}
                  >
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.14em]">
                      {pkg.tier}
                    </span>
                    {pkg.featured && (
                      <span className="bg-[#E5E56E] px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-[#231F20]">
                        Rekomendasi
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <h3 className="font-display text-2xl font-black uppercase leading-tight text-[#231F20] sm:text-3xl">
                      {pkg.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#231F20]/75">
                      {pkg.tagline}
                    </p>

                    {/* Starting Price */}
                    <div className="mt-5 border-y border-[#231F20]/15 bg-white p-4">
                      <span className="block text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#231F20]/65">
                        Estimasi Investasi Awal
                      </span>
                      <p className="font-display mt-1 text-3xl font-black uppercase leading-none text-[#D30B40]">
                        {pkg.priceEstimate}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#231F20]/70">
                        {pkg.priceNote}
                      </p>
                    </div>

                    {/* Metadata */}
                    <dl className="mt-4 grid grid-cols-1 gap-2.5 text-xs">
                      <div className="bg-white/75 px-3.5 py-2.5">
                        <dt className="font-extrabold uppercase tracking-[0.12em] text-[#231F20]/65">
                          Estimasi Durasi
                        </dt>
                        <dd className="mt-0.5 font-bold text-[#231F20]">
                          {pkg.duration}
                        </dd>
                      </div>
                      <div className="bg-white/75 px-3.5 py-2.5">
                        <dt className="font-extrabold uppercase tracking-[0.12em] text-[#231F20]/65">
                          Cocok Untuk
                        </dt>
                        <dd className="mt-0.5 font-bold text-[#231F20]">
                          {pkg.recommendedFor}
                        </dd>
                      </div>
                    </dl>

                    {/* Deliverables */}
                    <div className="mt-5">
                      <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#231F20]">
                        Deliverables Utama
                      </span>
                      <ul className="mt-3 space-y-2">
                        {pkg.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm leading-snug text-[#231F20]/85"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-2 w-2 shrink-0"
                              style={{ backgroundColor: pkg.accent }}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Select Package Button */}
                <div className="border-t border-[#231F20]/15 bg-white p-5">
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedPackageId(pkg.id)}
                    className={`inline-flex min-h-11 w-full items-center justify-center gap-2 px-5 py-3 text-sm font-extrabold uppercase tracking-wider transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40] ${
                      isSelected
                        ? "bg-[#231F20] text-[#E5E56E]"
                        : "border-2 border-[#231F20] bg-white text-[#231F20] hover:bg-[#E5E56E]"
                    }`}
                  >
                    {isSelected ? (
                      <>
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
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span>Terpilih di Estimator</span>
                      </>
                    ) : (
                      <span>Pilih Paket Ini</span>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive Add-On Selector & Quick Estimator Bar */}
        <div className="mt-10 grid grid-cols-1 border-2 border-[#231F20] bg-[#F7F7F0] lg:grid-cols-12">
          {/* Left Controls: Package Quick-Switch, Add-Ons & Business Name */}
          <div className="p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="inline-flex items-center bg-[#231F20] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#E5E56E]">
                  Quick Cost Estimator
                </span>
                <h3 className="font-display mt-2.5 text-2xl font-black uppercase text-[#231F20] sm:text-3xl">
                  Sesuaikan Add-On &amp; Scope Kebutuhan
                </h3>
              </div>

              {selectedAddOnIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedAddOnIds([])}
                  className="inline-flex min-h-11 items-center border border-[#231F20]/30 bg-white px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider text-[#231F20] transition-colors hover:border-[#D30B40] hover:text-[#D30B40] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F20]"
                >
                  Reset Add-On ({selectedAddOnIds.length})
                </button>
              )}
            </div>

            {/* Quick Package Selector Pills */}
            <div className="mt-6">
              <span className="block text-xs font-extrabold uppercase tracking-[0.14em] text-[#231F20]">
                1. Paket Utama
              </span>
              <div
                role="group"
                aria-label="Pilih paket utama di estimator"
                className="mt-2.5 flex flex-wrap gap-2"
              >
                {bundlingPackages.map((pkg) => {
                  const isActive = pkg.id === activePackage.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedPackageId(pkg.id)}
                      className={`inline-flex min-h-11 items-center px-3.5 py-2 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40] ${
                        isActive
                          ? "bg-[#231F20] text-[#E5E56E]"
                          : "border border-[#231F20]/25 bg-white text-[#231F20] hover:border-[#231F20] hover:bg-[#E5E56E]/50"
                      }`}
                    >
                      {pkg.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Add-Ons Toggle Grid */}
            <div className="mt-6">
              <span className="block text-xs font-extrabold uppercase tracking-[0.14em] text-[#231F20]">
                2. Tambah Add-On Opsional (Bisa Pilih Lebih dari Satu)
              </span>
              <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {packageAddOns.map((addOn) => {
                  const isChecked = selectedAddOnIds.includes(addOn.id);

                  return (
                    <button
                      key={addOn.id}
                      type="button"
                      aria-pressed={isChecked}
                      onClick={() => toggleAddOn(addOn.id)}
                      className={`flex min-h-11 flex-col justify-between border-2 p-4 text-left transition-[background-color,border-color,transform] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40] ${
                        isChecked
                          ? "border-[#231F20] bg-[#E5E56E] -translate-y-0.5"
                          : "border-[#231F20]/20 bg-white hover:border-[#231F20]"
                      }`}
                    >
                      <div className="flex w-full items-start justify-between gap-2">
                        <span className="text-sm font-extrabold text-[#231F20]">
                          {addOn.name}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`inline-flex h-5 w-5 shrink-0 items-center justify-center border border-[#231F20] text-xs font-black ${
                            isChecked
                              ? "bg-[#231F20] text-[#E5E56E]"
                              : "bg-white text-[#231F20]"
                          }`}
                        >
                          {isChecked ? "✓" : "+"}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#231F20]/75">
                        {addOn.description}
                      </p>
                      <span className="mt-2.5 inline-block bg-[#231F20] px-2 py-0.5 text-[11px] font-extrabold text-white">
                        {addOn.estimate}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Business Name Input */}
            <div className="mt-6">
              <label
                htmlFor="estimator-business-name"
                className="block text-xs font-extrabold uppercase tracking-[0.14em] text-[#231F20]"
              >
                3. Nama Usaha / UMKM Anda{" "}
                <span className="font-semibold normal-case tracking-normal text-[#231F20]/65">
                  (Opsional — otomatis disertakan di pesan WhatsApp)
                </span>
              </label>
              <input
                id="estimator-business-name"
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="Contoh: Kopi Seduh Nusantara / Damar Catering"
                className="mt-2 min-h-11 w-full border-2 border-[#231F20] bg-white px-4 py-2.5 text-sm font-semibold text-[#231F20] placeholder:font-normal placeholder:text-[#231F20]/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40]"
              />
            </div>
          </div>

          {/* Right Summary & WhatsApp CTA */}
          <div className="flex flex-col justify-between border-t-2 border-[#231F20] bg-[#231F20] p-6 text-white sm:p-8 lg:col-span-5 lg:border-t-0 lg:border-l-2">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-4">
                <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#E5E56E]">
                  Ringkasan Scope Pilihan
                </span>
                <span className="bg-white/10 px-2.5 py-1 text-[11px] font-bold text-white/90">
                  {activePackage.duration}
                </span>
              </div>

              {/* Selected Package Summary */}
              <div className="mt-5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-white/60">
                  Paket Utama
                </span>
                <div className="mt-1 flex items-baseline justify-between gap-3">
                  <p className="font-display text-2xl font-black uppercase text-white">
                    {activePackage.name}
                  </p>
                  <span className="shrink-0 text-xs font-extrabold text-[#E5E56E]">
                    {activePackage.priceEstimate}
                  </span>
                </div>
              </div>

              {/* Business Name Preview */}
              {businessName.trim() && (
                <div className="mt-4 border-l-2 border-[#66CC69] bg-white/5 px-3.5 py-2.5">
                  <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#66CC69]">
                    Nama Usaha
                  </span>
                  <span className="mt-0.5 block text-sm font-bold text-white">
                    {businessName.trim()}
                  </span>
                </div>
              )}

              {/* Selected Add-ons Breakdown */}
              <div className="mt-5 border-t border-white/15 pt-4">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-white/60">
                  Add-On Tambahan ({selectedAddOns.length})
                </span>
                {selectedAddOns.length > 0 ? (
                  <ul className="mt-2.5 space-y-2">
                    {selectedAddOns.map((addOn) => (
                      <li
                        key={addOn.id}
                        className="flex items-center justify-between gap-3 bg-white/5 px-3 py-2 text-xs"
                      >
                        <span className="font-semibold text-white">
                          + {addOn.name}
                        </span>
                        <span className="font-extrabold text-[#E5E56E]">
                          {addOn.estimate}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-xs leading-relaxed text-white/60">
                    Belum ada add-on tambahan. Pilih salah satu opsi di sebelah
                    kiri jika usaha Anda membutuhkan layanan ekstra.
                  </p>
                )}
              </div>

              {/* Total Starting Estimate */}
              <div className="mt-6 border-2 border-[#E5E56E]/60 bg-white/5 p-4">
                <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#E5E56E]">
                  Estimasi Mulai Total
                </span>
                <p className="font-display mt-1 text-3xl font-black uppercase text-white sm:text-4xl">
                  Mulai {formatRupiah(estimatedTotal)}
                  {activePackage.isRecurringMonthly && (
                    <span className="ml-1.5 font-sans text-xs font-bold normal-case text-white/75">
                      (paket dasar / bulan)
                    </span>
                  )}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-white/75">
                  {activePackage.priceNote}
                </p>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="mt-6 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2.5 bg-[#D30B40] px-6 py-4 text-center text-sm font-extrabold uppercase tracking-wider text-white transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#b50936] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
              >
                <svg
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                <span>Konsultasi Paket Ini via WhatsApp</span>
              </a>
              <p className="mt-2.5 text-center text-[11px] text-white/60">
                Pesan WhatsApp otomatis terisi sesuai paket, add-on, dan nama
                usaha Anda.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

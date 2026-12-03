"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { contactConfig, getWhatsAppUrl } from "@/data/contact";
import { servicesList } from "@/data/services";

const UMKM_CATEGORIES = [
  "Kuliner Kemasan",
  "Fesyen",
  "Kriya",
  "Rumahan",
  "Lainnya",
];

const BUDGET_OPTIONS = [
  "Fleksibel / Konsultasi Dulu",
  "< Rp1 Juta",
  "Rp1 - 3 Juta",
  "> Rp3 Juta",
];

export default function ConsultationForm() {
  const [businessName, setBusinessName] = useState("");
  const [category, setCategory] = useState("Kuliner Kemasan");
  const [selectedServices, setSelectedServices] = useState([]);
  const [budget, setBudget] = useState("Fleksibel / Konsultasi Dulu");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  const copyTimeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const toggleService = (serviceName) => {
    setSelectedServices((prev) =>
      prev.includes(serviceName)
        ? prev.filter((item) => item !== serviceName)
        : [...prev, serviceName]
    );
  };

  const formattedBrief = useMemo(() => {
    const cleanName = businessName.trim();
    const cleanNotes = notes.trim();
    const serviceLines =
      selectedServices.length > 0
        ? selectedServices.map((name, idx) => `  ${idx + 1}. ${name}`).join("\n")
        : "  - Belum dipilih (butuh rekomendasi tim)";

    return [
      "Halo PT Ruang Gemilang Kreatif, berikut brief konsultasi usaha kami:",
      "",
      `Nama Pemilik / Usaha : ${cleanName || "(Belum diisi)"}`,
      `Kategori UMKM        : ${category}`,
      `Estimasi Budget      : ${budget}`,
      "Layanan Diminati     :",
      serviceLines,
      `Catatan Singkat      : ${
        cleanNotes || "Ingin konsultasi awal untuk menentukan prioritas pengembangan usaha."
      }`,
    ].join("\n");
  }, [businessName, category, budget, selectedServices, notes]);

  const whatsappUrl = useMemo(
    () => getWhatsAppUrl(formattedBrief),
    [formattedBrief]
  );

  const emailUrl = useMemo(() => {
    const cleanName = businessName.trim();
    const subject = cleanName
      ? `Brief Konsultasi UMKM: ${cleanName} — PT Ruang Gemilang Kreatif`
      : contactConfig.email.subject;

    return `mailto:${contactConfig.email.address}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(formattedBrief)}`;
  }, [businessName, formattedBrief]);

  const handleCopyBrief = async () => {
    let didCopy = false;

    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(formattedBrief);
        didCopy = true;
      } catch {
        didCopy = false;
      }
    }

    if (!didCopy && typeof document !== "undefined") {
      const textarea = document.createElement("textarea");
      textarea.value = formattedBrief;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        didCopy = document.execCommand("copy");
      } catch {
        didCopy = false;
      }
      document.body.removeChild(textarea);
    }

    if (didCopy) {
      setCopied(true);
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
      copyTimeoutRef.current = setTimeout(() => {
        setCopied(false);
      }, 2500);
    }
  };

  const handleReset = () => {
    setBusinessName("");
    setCategory("Kuliner Kemasan");
    setSelectedServices([]);
    setBudget("Fleksibel / Konsultasi Dulu");
    setNotes("");
    setCopied(false);
  };

  const hasCustomInput =
    businessName.trim().length > 0 ||
    selectedServices.length > 0 ||
    notes.trim().length > 0 ||
    category !== "Kuliner Kemasan" ||
    budget !== "Fleksibel / Konsultasi Dulu";

  return (
    <div
      id="brief-konsultasi"
      className="mt-8 border-2 border-[#231F20] bg-white text-[#231F20]"
    >
      {/* Form Banner Header */}
      <div className="flex flex-col gap-4 border-b-2 border-[#231F20] bg-[#231F20] px-6 py-5 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <span className="inline-flex items-center bg-[#E5E56E] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#231F20]">
            Brief Konsultasi Interaktif
          </span>
          <h3 className="font-display mt-2.5 text-2xl font-black uppercase leading-none text-white sm:text-3xl">
            Susun Brief Usahamu dalam{" "}
            <span className="text-[#E5E56E]">1 Menit</span>
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <span className="border border-white/25 bg-white/5 px-3 py-2 text-xs font-bold text-white/85">
            {selectedServices.length} Layanan Dipilih
          </span>
          {hasCustomInput && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-11 items-center border border-white/30 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-[#231F20] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5E56E]"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Main 2-Column Editorial Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Input Controls */}
        <div className="space-y-6 p-6 sm:p-8 lg:col-span-7 lg:border-r-2 lg:border-[#231F20]">
          {/* 1. Nama Pemilik / Usaha */}
          <div>
            <label
              htmlFor="consultation-business-name"
              className="block text-xs font-extrabold uppercase tracking-[0.14em] text-[#231F20]"
            >
              01. Nama Pemilik / Usaha
            </label>
            <input
              id="consultation-business-name"
              type="text"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="Contoh: Ibu Rina — Keripik Tempe Sekar"
              className="mt-2.5 block min-h-11 w-full border-2 border-[#231F20] bg-[#F7F7F0] px-4 py-3 text-sm font-semibold text-[#231F20] placeholder:font-normal placeholder:text-[#231F20]/50 focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40]"
            />
          </div>

          {/* 2. Kategori UMKM */}
          <div>
            <span
              id="consultation-category-label"
              className="block text-xs font-extrabold uppercase tracking-[0.14em] text-[#231F20]"
            >
              02. Kategori UMKM
            </span>
            <div
              role="group"
              aria-labelledby="consultation-category-label"
              className="mt-2.5 flex flex-wrap gap-2"
            >
              {UMKM_CATEGORIES.map((item) => {
                const isActive = category === item;
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setCategory(item)}
                    className={`inline-flex min-h-11 items-center border-2 border-[#231F20] px-4 py-2 text-xs font-bold transition-colors sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40] ${
                      isActive
                        ? "bg-[#231F20] text-[#E5E56E]"
                        : "bg-white text-[#231F20] hover:bg-[#F7F7F0]"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Layanan yang Diminati */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span
                id="consultation-services-label"
                className="block text-xs font-extrabold uppercase tracking-[0.14em] text-[#231F20]"
              >
                03. Layanan yang Diminati (Pilih Satu atau Lebih)
              </span>
              <span className="text-[11px] font-semibold text-[#231F20]/70">
                Opsional — bisa lebih dari satu
              </span>
            </div>
            <div
              role="group"
              aria-labelledby="consultation-services-label"
              className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2"
            >
              {servicesList.map((service) => {
                const isSelected = selectedServices.includes(service.name);
                return (
                  <button
                    key={service.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleService(service.name)}
                    className={`flex min-h-11 items-center justify-between gap-2 border-2 border-[#231F20] px-3.5 py-2.5 text-left text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40] ${
                      isSelected
                        ? "bg-[#D30B40] text-white"
                        : "bg-[#F7F7F0] text-[#231F20] hover:bg-[#E5E56E]"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className={`ruler-mono text-[11px] font-extrabold ${
                          isSelected ? "text-[#E5E56E]" : "text-[#231F20]/65"
                        }`}
                      >
                        {service.number}
                      </span>
                      <span>{service.name}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-5 w-5 shrink-0 items-center justify-center border text-[11px] font-black ${
                        isSelected
                          ? "border-white bg-white text-[#D30B40]"
                          : "border-[#231F20]/40 bg-white text-transparent"
                      }`}
                    >
                      ✓
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Estimasi Target / Budget */}
          <div>
            <span
              id="consultation-budget-label"
              className="block text-xs font-extrabold uppercase tracking-[0.14em] text-[#231F20]"
            >
              04. Estimasi Target / Budget
            </span>
            <div
              role="group"
              aria-labelledby="consultation-budget-label"
              className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2"
            >
              {BUDGET_OPTIONS.map((option) => {
                const isActive = budget === option;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setBudget(option)}
                    className={`inline-flex min-h-11 items-center justify-between border-2 border-[#231F20] px-4 py-2.5 text-left text-xs font-bold transition-colors sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40] ${
                      isActive
                        ? "bg-[#66CC69] text-[#231F20]"
                        : "bg-white text-[#231F20] hover:bg-[#F7F7F0]"
                    }`}
                  >
                    <span>{option}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="ml-2 text-xs font-black text-[#231F20]"
                      >
                        ●
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5. Catatan Singkat */}
          <div>
            <label
              htmlFor="consultation-notes"
              className="block text-xs font-extrabold uppercase tracking-[0.14em] text-[#231F20]"
            >
              05. Catatan Singkat
            </label>
            <textarea
              id="consultation-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ceritakan target usaha, kendala visual/digital saat ini, atau jadwal peluncuran yang diinginkan..."
              className="mt-2.5 block min-h-24 w-full resize-y border-2 border-[#231F20] bg-[#F7F7F0] px-4 py-3 text-sm font-medium text-[#231F20] placeholder:text-[#231F20]/50 focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40]"
            />
          </div>
        </div>

        {/* Right: Live Preview + 3 Action Channels */}
        <div className="flex flex-col justify-between bg-[#F7F7F0] p-6 sm:p-8 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2 border-b-2 border-[#231F20] pb-3">
              <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#231F20]">
                Pratinjau Brief Otomatis
              </span>
              <span className="bg-[#E5E56E] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#231F20]">
                Live Preview
              </span>
            </div>

            <pre className="ruler-mono mt-4 max-h-80 overflow-x-auto overflow-y-auto whitespace-pre-wrap break-words border-2 border-[#231F20] bg-[#231F20] p-4 text-xs leading-relaxed text-[#F7F7F0]">
              {formattedBrief}
            </pre>

            <p className="mt-3 text-xs leading-relaxed text-[#231F20]/75">
              Brief di atas otomatis terisi sesuai pilihanmu dan siap langsung
              dikirim ke tim PT Ruang Gemilang Kreatif.
            </p>
          </div>

          <div className="mt-6 space-y-3">
            {/* Action 1: WhatsApp */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 w-full items-center justify-center gap-2.5 border-2 border-[#231F20] bg-[#D30B40] px-5 py-3.5 text-sm font-bold text-white transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#b50936] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F20]"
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
              <span>Kirim Brief via WhatsApp</span>
            </a>

            {/* Action 2: Email */}
            <a
              href={emailUrl}
              className="flex min-h-11 w-full items-center justify-center gap-2.5 border-2 border-[#231F20] bg-[#231F20] px-5 py-3.5 text-sm font-bold text-white transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#3a3436] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40]"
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
                <rect x="2" y="4" width="20" height="16" />
                <path d="M22 6l-10 7L2 6" />
              </svg>
              <span>Kirim via Email</span>
            </a>

            {/* Action 3: Salin Teks Brief */}
            <button
              type="button"
              onClick={handleCopyBrief}
              aria-live="polite"
              className={`flex min-h-11 w-full items-center justify-center gap-2.5 border-2 border-[#231F20] px-5 py-3.5 text-sm font-bold transition-[transform,background-color,color] duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D30B40] ${
                copied
                  ? "bg-[#66CC69] text-[#231F20]"
                  : "bg-white text-[#231F20] hover:bg-[#E5E56E]"
              }`}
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
                {copied ? (
                  <path d="M20 6L9 17l-5-5" />
                ) : (
                  <>
                    <rect x="9" y="9" width="13" height="13" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </>
                )}
              </svg>
              <span>{copied ? "Brief Tersalin ke Clipboard!" : "Salin Teks Brief"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

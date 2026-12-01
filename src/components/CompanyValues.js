import { companyProfile } from "@/data/company";

export default function CompanyValues() {
  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-block text-xs font-extrabold uppercase tracking-[0.18em] text-[#D30B40]">
            Nilai Perusahaan
          </span>
          <h3 className="font-display mt-2 text-3xl font-black uppercase tracking-tight text-[#231F20] sm:text-4xl">
            Empat Prinsip Kami Mendampingi UMKM
          </h3>
        </div>
        <p className="max-w-md text-sm text-[#231F20]/75">
          Setiap proyek dirancang dengan karakter kerja yang kolaboratif,
          relevan, hangat, dan berorientasi pada manfaat nyata.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {companyProfile.values.map((val) => {
          const isDarkCard = val.cardTheme === "dark";
          const isLimeCard = val.cardTheme === "lime";
          const isBlueCard = val.cardTheme === "blue";

          let cardClass = "bg-white text-[#231F20]";
          let subTextClass = "text-[#231F20]/80";
          let tagBg = "#66CC69";
          let tagText = "#231F20";

          if (isDarkCard) {
            cardClass = "bg-[#231F20] text-white";
            subTextClass = "text-white/80";
            tagBg = "#D30B40";
            tagText = "#FFFFFF";
          } else if (isLimeCard) {
            cardClass = "bg-[#E5E56E] text-[#231F20]";
            subTextClass = "text-[#231F20]/85";
            tagBg = "#231F20";
            tagText = "#E5E56E";
          } else if (isBlueCard) {
            cardClass = "bg-[#245B8F] text-white";
            subTextClass = "text-white/90";
            tagBg = "#FFFFFF";
            tagText = "#231F20";
          }

          return (
            <article
              key={val.id}
              className={`relative flex flex-col justify-between overflow-hidden p-6 transition-transform duration-200 hover:-translate-y-1 ${cardClass}`}
            >
              {/* Distinct sharp geometric corner accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 h-12 w-12 opacity-20"
                style={{ backgroundColor: val.accentBg }}
              />

              <div className="relative z-10">
                <div className="flex items-start justify-between gap-3">
                  <span
                    className="inline-flex px-2.5 py-1 text-[10px] font-extrabold uppercase leading-tight tracking-wide"
                    style={{ backgroundColor: tagBg, color: tagText }}
                  >
                    {val.tag}
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-display shrink-0 text-3xl font-black leading-none opacity-35"
                  >
                    {val.number}
                  </span>
                </div>

                <h4 className="font-display mt-6 text-2xl font-black uppercase tracking-tight">
                  {val.title}
                </h4>

                <p className={`mt-2.5 text-sm leading-relaxed ${subTextClass}`}>
                  {val.description}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-2 pt-2">
                <span
                  aria-hidden="true"
                  className="h-2 w-2"
                  style={{ backgroundColor: val.accentBg }}
                />
                <span className="text-xs font-bold opacity-80">
                  Nilai Inti {val.number}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

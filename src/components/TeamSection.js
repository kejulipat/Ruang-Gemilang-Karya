import { teamStructure } from "@/data/team";

export default function TeamSection() {
  return (
    <section
      id="tim"
      data-section-label="Tim"
      className="flex min-h-[calc(100svh-4.5rem)] flex-col justify-center bg-white py-12 text-[#231F20] scroll-mt-18 sm:py-16 md:min-h-[calc(100dvh-4.5rem)] md:snap-start"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center bg-[#231F20] px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#E5E56E]">
            Struktur Tim
          </span>
          <h2 className="font-display mt-4 text-4xl font-black uppercase leading-[0.98] text-[#231F20] sm:text-5xl">
            Organisasi &amp; Peran Inti Perusahaan
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#231F20]/75">
            {teamStructure.intro}
          </p>
        </div>

        {/* Org Chart Container */}
        <div className="mt-12">
          {/* Tier 1: Komisaris & Direktur Utama */}
          <div className="mx-auto max-w-4xl">
            <div className="mb-4 flex items-center justify-center">
              <span className="bg-[#F7F7F0] px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#231F20]">
                Tingkat 1: Dewan Pengawas &amp; Pimpinan Eksekutif
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {teamStructure.tier1.map((role) => (
                <article
                  key={role.id}
                  className="flex flex-col justify-between bg-[#231F20] p-6 text-white"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="font-display inline-flex h-10 w-10 items-center justify-center text-base font-black"
                        style={{
                          backgroundColor: role.accent,
                          color: role.badgeText,
                        }}
                      >
                        {role.number}
                      </span>
                      <span className="bg-white/10 px-3 py-1 text-[11px] font-bold text-[#E5E56E]">
                        {role.level}
                      </span>
                    </div>

                    <h3 className="font-display mt-5 text-3xl font-black uppercase text-white">
                      {role.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                      {role.responsibility}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 pt-2">
                    {role.focusTags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/90"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Tier 2: Tiga Manajer Divisi */}
          <div className="mt-10">
            <div className="mb-4 flex items-center justify-center">
              <span className="bg-[#F7F7F0] px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#231F20]">
                Tingkat 2: Jajaran Manajer Divisi
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {teamStructure.tier2.map((role) => {
                const accentBg =
                  role.accent === "#4486C1" ? "#245B8F" : role.accent;
                return (
                  <article
                    key={role.id}
                    className="relative flex flex-col justify-between overflow-hidden bg-[#F7F7F0] p-6 transition-transform duration-200 hover:-translate-y-1"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute left-0 top-0 h-1.5 w-full"
                      style={{ backgroundColor: accentBg }}
                    />

                    <div>
                      <div className="flex items-center justify-between gap-2 pt-1">
                        <span
                          className="font-display inline-flex h-9 w-9 items-center justify-center text-sm font-black"
                          style={{
                            backgroundColor: accentBg,
                            color: role.badgeText,
                          }}
                        >
                          {role.number}
                        </span>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#231F20]/75">
                          {role.level}
                        </span>
                      </div>

                      <h3 className="font-display mt-5 text-2xl font-black uppercase text-[#231F20]">
                        {role.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#231F20]/80">
                        {role.responsibility}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5 pt-2">
                      {role.focusTags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-white px-3 py-1 text-[11px] font-semibold text-[#231F20]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <p className="mt-8 text-center text-xs font-medium text-[#231F20]/75">
            {teamStructure.transparencyNote}
          </p>
        </div>
      </div>
    </section>
  );
}

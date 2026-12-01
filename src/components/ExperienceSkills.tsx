import {
  CERTIFICATIONS,
  COMPETITIONS_2025,
  TECH_STACK_GROUPS,
} from '../data/portfolioData';

export function ExperienceSkills() {
  return (
    <section
      id="experience"
      className="atlas-grid bg-[#F5F3EE] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-[#181A1F]/15 pb-6">
          <h2
            className="font-display text-3xl font-extrabold uppercase tracking-[-0.02em] text-[#181A1F] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Stack, Certifications &amp; 2025 Track
          </h2>
          <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[#4A4E57] sm:text-base">
            Fondasi teknis lintas AI, mobile, dan cloud, dilengkapi sertifikasi industri
            serta rekam jejak kompetisi sepanjang 2025.
          </p>
        </div>

        {/* Tech Stack Ledger */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TECH_STACK_GROUPS.map((group) => (
            <div
              key={group.group}
              className="border border-[#181A1F]/20 bg-[#FAF8F3] p-5"
            >
              <h3 className="border-b border-[#181A1F]/15 pb-3 font-mono text-xs font-bold uppercase tracking-wider text-[#007A3D]">
                {group.group}
              </h3>
              <ul className="mt-4 space-y-3.5">
                {group.items.map((item) => (
                  <li key={item.name} className="flex flex-col">
                    <span className="font-display text-base font-bold text-[#181A1F]">
                      {item.name}
                    </span>
                    <span className="text-xs leading-relaxed text-[#4A4E57]">
                      {item.role}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Certifications + 2025 Competitions Split */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Certifications (Transit Passes) */}
          <div className="lg:col-span-6">
            <h3 className="mb-4 font-display text-xl font-extrabold uppercase tracking-tight text-[#181A1F]">
              Verified Cloud &amp; AI Certifications
            </h3>
            <div className="divide-y divide-[#181A1F]/15 border border-[#181A1F]/20 bg-[#FAF8F3]">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="flex items-start justify-between gap-4 p-4 sm:p-5"
                >
                  <div>
                    <div className="font-display text-base font-bold text-[#181A1F]">
                      {cert.title}
                    </div>
                    <div className="mt-0.5 text-xs font-medium text-[#007A3D]">
                      {cert.issuer}
                    </div>
                    <div className="mt-1.5 text-xs leading-relaxed text-[#4A4E57]">
                      {cert.focus}
                    </div>
                  </div>
                  <span className="shrink-0 rounded border border-[#181A1F]/25 bg-[#F5F3EE] px-2.5 py-1 font-mono text-[11px] font-bold tabular-nums text-[#181A1F]">
                    {cert.code}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 2025 Competition History (Express Line) */}
          <div className="lg:col-span-6">
            <h3 className="mb-4 font-display text-xl font-extrabold uppercase tracking-tight text-[#181A1F]">
              2025 Competition History
            </h3>
            <div className="border border-[#181A1F]/20 bg-[#FAF8F3] p-5 sm:p-6">
              <div className="relative space-y-6 pl-6 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-[3px] before:bg-[#D63329]">
                {COMPETITIONS_2025.map((comp) => (
                  <div key={comp.name} className="relative">
                    <span className="absolute -left-6 top-1 h-4 w-4 rounded-full border-[3px] border-[#181A1F] bg-[#F5F3EE]" />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-display text-base font-bold text-[#181A1F]">
                        {comp.name}
                      </h4>
                      <span className="rounded bg-[#D63329] px-2 py-0.5 font-mono text-[10px] font-bold tabular-nums text-white">
                        {comp.year}
                      </span>
                    </div>
                    <div className="mt-0.5 font-mono text-xs font-semibold text-[#4A4E57]">
                      {comp.track}
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#2D3138]">
                      {comp.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ExperienceSkills;

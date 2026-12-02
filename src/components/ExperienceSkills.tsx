import {
  ACTIVITIES_HISTORY,
  CERTIFICATIONS,
  COMPETITIONS_2025,
  EDUCATION_HISTORY,
  isRealContent,
  LANGUAGES,
  TECH_STACK_GROUPS,
} from '../data/portfolioData';
import { Reveal } from './Reveal';

export function ExperienceSkills() {
  return (
    <section
      id="credentials"
      className="atlas-grid bg-[#F5F3EE] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-[#181A1F]/15 pb-6">
          <h2
            className="font-display text-3xl font-extrabold uppercase tracking-[-0.02em] text-[#181A1F] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Education, Stack &amp; Credentials
          </h2>
          <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[#4A4E57] sm:text-base">
            Riwayat pendidikan, aktivitas pengembangan, bahasa, tech stack inti, sertifikasi,
            serta kompetisi 2025.
          </p>
        </div>

        {/* Education, Activities & Languages */}
        <Reveal delayMs={70}>
          <div id="education" className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="border border-[#181A1F]/20 bg-[#FAF8F3] p-5 sm:p-6 lg:col-span-6">
              <h3 className="border-b border-[#181A1F]/15 pb-3 font-display text-lg font-extrabold uppercase tracking-tight text-[#181A1F]">
                Education
              </h3>
              <div className="mt-4 divide-y divide-[#181A1F]/12">
                {EDUCATION_HISTORY.map((edu) => (
                  <div key={`${edu.institution}-${edu.program}`} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-base font-bold text-[#181A1F]">
                        {edu.institution}
                      </span>
                      {isRealContent(edu.period) && (
                        <span className="rounded bg-[#007A3D] px-2.5 py-0.5 font-mono text-[11px] font-bold tabular-nums text-white">
                          {edu.period}
                        </span>
                      )}
                    </div>
                    <div className="mt-1 font-mono text-xs font-semibold text-[#007A3D]">
                      {edu.program}
                    </div>
                    {isRealContent(edu.focus) && (
                      <p className="mt-1.5 text-sm leading-relaxed text-[#2D3138]">{edu.focus}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-6">
              <div className="border border-[#181A1F]/20 bg-[#FAF8F3] p-5 sm:p-6">
                <h3 className="border-b border-[#181A1F]/15 pb-3 font-display text-lg font-extrabold uppercase tracking-tight text-[#181A1F]">
                  Experience &amp; Activities
                </h3>
                <div className="mt-4 divide-y divide-[#181A1F]/12">
                  {ACTIVITIES_HISTORY.map((act) => (
                    <div key={act.role} className="py-3 first:pt-0 last:pb-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold text-[#181A1F]">
                          {act.role}
                        </span>
                        <span className="font-mono text-[11px] font-semibold tabular-nums text-[#4A4E57]">
                          {act.period}
                        </span>
                      </div>
                      <div className="mt-0.5 font-mono text-xs text-[#007A3D]">{act.context}</div>
                      <p className="mt-1 text-xs leading-relaxed text-[#4A4E57]">{act.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-[#181A1F]/20 bg-[#FAF8F3] p-5 sm:p-6">
                <h3 className="border-b border-[#181A1F]/15 pb-3 font-display text-lg font-extrabold uppercase tracking-tight text-[#181A1F]">
                  Languages
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {LANGUAGES.map((lang) => (
                    <div
                      key={lang.language}
                      className="rounded border border-[#181A1F]/15 bg-[#F5F3EE] px-3.5 py-2.5"
                    >
                      <div className="font-display text-sm font-bold text-[#181A1F]">
                        {lang.language}
                      </div>
                      <div className="mt-0.5 font-mono text-xs font-semibold text-[#007A3D]">
                        {lang.proficiency}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Core Tech Stack Ledger */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TECH_STACK_GROUPS.map((group, idx) => (
            <Reveal key={group.group} delayMs={idx * 70}>
              <div className="motion-interactive h-full border border-[#181A1F]/20 bg-[#FAF8F3] p-5">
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
            </Reveal>
          ))}
        </div>

        {/* Certifications + 2025 Competitions Split */}
        <Reveal delayMs={140}>
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h3 className="mb-4 font-display text-xl font-extrabold uppercase tracking-tight text-[#181A1F]">
                Certifications
              </h3>
              <div className="divide-y divide-[#181A1F]/15 border border-[#181A1F]/20 bg-[#FAF8F3]">
                {CERTIFICATIONS.map((cert) => {
                  const hasIssuer = isRealContent(cert.issuer);
                  const hasDate = isRealContent(cert.date);

                  return (
                    <div
                      key={cert.title}
                      className="flex items-start justify-between gap-4 p-4 sm:p-5"
                    >
                      <div>
                        <div className="font-display text-base font-bold text-[#181A1F]">
                          {cert.title}
                        </div>
                        {(hasIssuer || hasDate) && (
                          <div className="mt-0.5 text-xs font-medium text-[#007A3D]">
                            {hasIssuer ? cert.issuer : ''}
                            {hasIssuer && hasDate ? ' · ' : ''}
                            {hasDate ? cert.date : ''}
                          </div>
                        )}
                        {isRealContent(cert.focus) && (
                          <div className="mt-1.5 text-xs leading-relaxed text-[#4A4E57]">
                            {cert.focus}
                          </div>
                        )}
                      </div>
                      {isRealContent(cert.code) && (
                        <span className="shrink-0 rounded border border-[#181A1F]/25 bg-[#F5F3EE] px-2.5 py-1 font-mono text-[11px] font-bold tabular-nums text-[#181A1F]">
                          {cert.code}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div id="competitions" className="lg:col-span-6">
              <h3 className="mb-4 font-display text-xl font-extrabold uppercase tracking-tight text-[#181A1F]">
                2025 Competition History
              </h3>
              <div className="border border-[#181A1F]/20 bg-[#FAF8F3] p-5 sm:p-6">
                <div className="relative space-y-6 pl-6 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-[3px] before:bg-[#D63329]">
                  {COMPETITIONS_2025.map((comp) => (
                    <div key={comp.name} className="relative">
                      <span className="absolute -left-6 top-1 h-4 w-4 rounded-full border-[3px] border-[var(--svg-node-stroke)] bg-[var(--svg-node-fill)]" />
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
                      <dl className="mt-2 space-y-1 text-xs leading-relaxed text-[#2D3138]">
                        <div>
                          <dt className="inline font-bold text-[#181A1F]">Peran: </dt>
                          <dd className="inline">{comp.role}</dd>
                        </div>
                        <div>
                          <dt className="inline font-bold text-[#181A1F]">Dibangun: </dt>
                          <dd className="inline">{comp.built}</dd>
                        </div>
                        {isRealContent(comp.outcome) && (
                          <div>
                            <dt className="inline font-bold text-[#181A1F]">Hasil: </dt>
                            <dd className="inline text-[#4A4E57]">{comp.outcome}</dd>
                          </div>
                        )}
                      </dl>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default ExperienceSkills;

import {
  ACTIVITIES_HISTORY,
  CERTIFICATIONS,
  COMPETITIONS_2025,
  EDUCATION_HISTORY,
  TECH_STACK_GROUPS,
} from '../data/portfolioData';
import { Reveal } from './Reveal';
import type { PortfolioTheme } from './ThemeSwitch';

interface ExperienceSkillsProps {
  theme?: PortfolioTheme;
}

export function ExperienceSkills({ theme = 'station' }: ExperienceSkillsProps) {
  const isTv = theme === 'tv';

  return (
    <section
      id="credentials"
      className={
        isTv
          ? 'zzz-stripes-light relative overflow-hidden py-16 text-[#111111] sm:py-20'
          : 'atlas-grid bg-[#F5F3EE] py-14 sm:py-20'
      }
    >
      {isTv && <div className="zzz-filmstrip absolute inset-x-0 top-0" aria-hidden="true" />}

      <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${isTv ? 'pt-4' : ''}`}>
        <div
          className={`flex items-center gap-4 pb-6 ${
            isTv ? 'border-b-2 border-[#111111]/15' : 'border-b border-[#181A1F]/15'
          }`}
        >
          {isTv && (
            <div className="-skew-x-12 rounded-xl bg-[#111111] px-5 py-2.5 text-[#D8FA00]">
              <span className="inline-block skew-x-12 font-display text-4xl leading-none tabular-nums">
                03
              </span>
            </div>
          )}
          <div>
            <h2
              className={`font-display uppercase tracking-[-0.02em] ${
                isTv
                  ? 'text-3xl text-[#111111] sm:text-5xl'
                  : 'text-3xl font-extrabold text-[#181A1F] sm:text-4xl'
              }`}
              style={{ textWrap: 'balance' }}
            >
              Education, Stack &amp; Credentials
            </h2>
            <p
              className={`mt-2 max-w-[65ch] text-sm leading-relaxed sm:text-base ${
                isTv ? 'text-[#52565E]' : 'text-[#4A4E57]'
              }`}
            >
              Riwayat pendidikan, aktivitas pengembangan, tech stack inti yang digunakan pada
              5 proyek, sertifikasi cloud/AI, serta kompetisi 2025.
            </p>
          </div>
        </div>

        {/* Education & Activities */}
        <Reveal delayMs={70}>
        <div id="education" className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div
            className={
              isTv
                ? 'rounded-[24px] border-2 border-[#111111] bg-[#FFFFFF] p-6 lg:col-span-6'
                : 'border border-[#181A1F]/20 bg-[#FAF8F3] p-5 sm:p-6 lg:col-span-6'
            }
          >
            <h3 className="border-b border-[#181A1F]/15 pb-3 font-display text-lg font-extrabold uppercase tracking-tight text-[#181A1F]">
              Education
            </h3>
            <div className="mt-4 space-y-4">
              {EDUCATION_HISTORY.map((edu) => (
                <div key={edu.program}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display text-base font-bold text-[#181A1F]">
                      {edu.institution}
                    </span>
                    <span
                      className={
                        isTv
                          ? 'rounded-full bg-[#111111] px-3 py-0.5 font-mono text-[11px] font-bold text-[#D8FA00]'
                          : 'rounded bg-[#007A3D] px-2.5 py-0.5 font-mono text-[11px] font-bold text-white'
                      }
                    >
                      {edu.period}
                    </span>
                  </div>
                  <div
                    className={`mt-1 font-mono text-xs font-semibold ${
                      isTv ? 'text-[#111111]' : 'text-[#007A3D]'
                    }`}
                  >
                    {edu.program}
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#2D3138]">{edu.focus}</p>
                </div>
              ))}
            </div>
          </div>

          <div
            className={
              isTv
                ? 'rounded-[24px] border-2 border-[#111111] bg-[#FFFFFF] p-6 lg:col-span-6'
                : 'border border-[#181A1F]/20 bg-[#FAF8F3] p-5 sm:p-6 lg:col-span-6'
            }
          >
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
                    <span className="font-mono text-[11px] font-semibold text-[#4A4E57]">
                      {act.period}
                    </span>
                  </div>
                  <div
                    className={`mt-0.5 font-mono text-xs ${
                      isTv ? 'font-bold text-[#111111]' : 'text-[#007A3D]'
                    }`}
                  >
                    {act.context}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#4A4E57]">{act.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        </Reveal>

        {/* Core Tech Stack Ledger */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TECH_STACK_GROUPS.map((group, idx) => (
            <Reveal key={group.group} delayMs={idx * 70}>
            <div
              className={
                isTv
                  ? 'motion-interactive h-full rounded-[24px] border-2 border-[#111111] bg-[#FFFFFF] p-6'
                  : 'motion-interactive h-full border border-[#181A1F]/20 bg-[#FAF8F3] p-5'
              }
            >
              <h3
                className={
                  isTv
                    ? 'inline-block rounded-full bg-[#111111] px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#D8FA00]'
                    : 'border-b border-[#181A1F]/15 pb-3 font-mono text-xs font-bold uppercase tracking-wider text-[#007A3D]'
                }
              >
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
          {/* Certifications */}
          <div className="lg:col-span-6">
            <h3 className="mb-4 font-display text-xl font-extrabold uppercase tracking-tight text-[#181A1F]">
              Cloud &amp; AI Certifications
            </h3>
            <div
              className={
                isTv
                  ? 'space-y-3 rounded-[24px] border-2 border-[#111111] bg-[#141518] p-5 text-[#F4F4F5]'
                  : 'divide-y divide-[#181A1F]/15 border border-[#181A1F]/20 bg-[#FAF8F3]'
              }
            >
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className={
                    isTv
                      ? 'flex items-start justify-between gap-4 rounded-xl border border-white/15 bg-[#1E2025] p-4'
                      : 'flex items-start justify-between gap-4 p-4 sm:p-5'
                  }
                >
                  <div>
                    <div
                      className={`font-display text-base font-bold ${
                        isTv ? 'text-[#FFFFFF]' : 'text-[#181A1F]'
                      }`}
                    >
                      {cert.title}
                    </div>
                    <div
                      className={`mt-0.5 text-xs font-medium ${
                        isTv ? 'text-[#D8FA00]' : 'text-[#007A3D]'
                      }`}
                    >
                      {cert.issuer} · {cert.date}
                    </div>
                    <div
                      className={`mt-1.5 text-xs leading-relaxed ${
                        isTv ? 'text-[#D4D4D8]' : 'text-[#4A4E57]'
                      }`}
                    >
                      {cert.focus}
                    </div>
                  </div>
                  <span
                    className={
                      isTv
                        ? '-skew-x-12 shrink-0 rounded bg-[#D8FA00] px-2.5 py-1 font-mono text-[11px] font-bold text-[#000000]'
                        : 'shrink-0 rounded border border-[#181A1F]/25 bg-[#F5F3EE] px-2.5 py-1 font-mono text-[11px] font-bold tabular-nums text-[#181A1F]'
                    }
                  >
                    <span className={isTv ? 'inline-block skew-x-12' : ''}>{cert.code}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 2025 Competition History */}
          <div id="competitions" className="lg:col-span-6">
            <h3 className="mb-4 font-display text-xl font-extrabold uppercase tracking-tight text-[#181A1F]">
              2025 Competition History
            </h3>
            <div
              className={
                isTv
                  ? 'rounded-[24px] border-2 border-[#111111] bg-[#FFFFFF] p-5 sm:p-6'
                  : 'border border-[#181A1F]/20 bg-[#FAF8F3] p-5 sm:p-6'
              }
            >
              <div
                className={`relative space-y-6 pl-6 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-[3px] ${
                  isTv ? 'before:bg-[#111111]' : 'before:bg-[#D63329]'
                }`}
              >
                {COMPETITIONS_2025.map((comp) => (
                  <div key={comp.name} className="relative">
                    <span
                      className={`absolute -left-6 top-1 h-4 w-4 rounded-full border-[3px] border-[#181A1F] ${
                        isTv ? 'bg-[#D8FA00]' : 'bg-[#F5F3EE]'
                      }`}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-display text-base font-bold text-[#181A1F]">
                        {comp.name}
                      </h4>
                      <span
                        className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold tabular-nums ${
                          isTv
                            ? 'rounded-full bg-[#111111] text-[#D8FA00]'
                            : 'bg-[#D63329] text-white'
                        }`}
                      >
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
                      <div>
                        <dt className="inline font-bold text-[#181A1F]">Hasil: </dt>
                        <dd className="inline text-[#4A4E57]">{comp.outcome}</dd>
                      </div>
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

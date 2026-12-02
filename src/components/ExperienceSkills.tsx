import {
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
      className="bg-[var(--map-ground)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-[var(--map-border)] pb-6">
          <h2
            className="font-display text-2xl font-extrabold tracking-[-0.02em] text-[var(--map-ink)] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Kredensial, Tech Stack &amp; Kompetisi
          </h2>
          <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[var(--map-muted)] sm:text-base">
            Pendidikan, bahasa, perangkat utama yang saya pakai membangun proyek, sertifikasi
            cloud/AI, dan rekam jejak kompetisi 2025.
          </p>
        </div>

        {/* Core Tech Stack Ledger */}
        <div className="mt-10 grid grid-cols-1 gap-8 border-b border-[var(--map-border)] pb-12 lg:grid-cols-3">
          {TECH_STACK_GROUPS.map((group) => (
            <div
              key={group.group}
              className="border-t-2 border-[var(--map-ink)] pt-4"
            >
              <h3 className="mb-4 font-sans text-sm font-bold text-[var(--transit-emerald-text)]">
                {group.group}
              </h3>
              <ul className="space-y-3.5">
                {group.items.map((item) => (
                  <li key={item.name} className="flex flex-col">
                    <span className="font-display text-base font-bold text-[var(--map-ink)]">
                      {item.name}
                    </span>
                    <span className="text-xs leading-relaxed text-[var(--map-muted)]">
                      {item.role}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Certifications + 2025 Competitions Split */}
        <Reveal delayMs={60}>
          <div className="mt-12 grid grid-cols-1 gap-8 border-b border-[var(--map-border)] pb-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h3 className="mb-4 font-display text-xl font-bold tracking-tight text-[var(--map-ink)]">
                Sertifikasi
              </h3>
              <div className="divide-y divide-[var(--map-border)] rounded border border-[var(--map-border)] bg-[var(--map-card)]">
                {CERTIFICATIONS.map((cert) => {
                  const hasIssuer = isRealContent(cert.issuer);
                  const hasDate = isRealContent(cert.date);

                  return (
                    <div
                      key={cert.title}
                      className="flex items-start justify-between gap-4 p-5"
                    >
                      <div>
                        <div className="font-display text-base font-bold text-[var(--map-ink)]">
                          {cert.title}
                        </div>
                        {(hasIssuer || hasDate) && (
                          <div className="mt-0.5 text-xs font-medium text-[var(--transit-emerald-text)]">
                            {hasIssuer ? cert.issuer : ''}
                            {hasIssuer && hasDate ? ' · ' : ''}
                            {hasDate ? (
                              <span className="font-mono tabular-nums">{cert.date}</span>
                            ) : (
                              ''
                            )}
                          </div>
                        )}
                        {isRealContent(cert.focus) && (
                          <div className="mt-1.5 text-xs leading-relaxed text-[var(--map-muted)]">
                            {cert.focus}
                          </div>
                        )}
                      </div>
                      {isRealContent(cert.code) && (
                        <span className="shrink-0 rounded border border-[var(--map-border-strong)] bg-[var(--map-ground)] px-2.5 py-1 font-mono text-xs font-bold tabular-nums text-[var(--map-ink)]">
                          {cert.code}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div id="competitions" className="lg:col-span-6">
              <h3 className="mb-4 font-display text-xl font-bold tracking-tight text-[var(--map-ink)]">
                Kompetisi 2025
              </h3>
              <div className="rounded border border-[var(--map-border)] bg-[var(--map-card)] p-6 sm:p-7">
                <div className="relative space-y-6 pl-6 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-[3px] before:bg-[var(--transit-red)]">
                  {COMPETITIONS_2025.map((comp) => (
                    <div key={comp.name} className="relative">
                      <span
                        className="absolute -left-6 top-1 h-4 w-4 rounded-full border-[3px] border-[var(--svg-node-stroke)] bg-[var(--svg-node-fill)]"
                        aria-hidden="true"
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-display text-base font-bold text-[var(--map-ink)]">
                          {comp.name}
                        </h4>
                        <span className="rounded bg-[var(--transit-red)] px-2 py-0.5 font-mono text-xs font-bold tabular-nums text-white">
                          {comp.year}
                        </span>
                      </div>
                      <div className="mt-0.5 font-sans text-xs font-semibold text-[var(--map-muted)]">
                        {comp.track}
                      </div>
                      <dl className="mt-2 space-y-1 text-xs leading-relaxed text-[var(--map-ink-soft)]">
                        <div>
                          <dt className="inline font-bold text-[var(--map-ink)]">Peran: </dt>
                          <dd className="inline">{comp.role}</dd>
                        </div>
                        <div>
                          <dt className="inline font-bold text-[var(--map-ink)]">Dibangun: </dt>
                          <dd className="inline">{comp.built}</dd>
                        </div>
                        {isRealContent(comp.outcome) && (
                          <div>
                            <dt className="inline font-bold text-[var(--map-ink)]">Hasil: </dt>
                            <dd className="inline text-[var(--map-muted)]">{comp.outcome}</dd>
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

        {/* Education & Languages */}
        <div
          id="education"
          className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <h3 className="mb-4 font-display text-lg font-bold tracking-tight text-[var(--map-ink)]">
              Pendidikan
            </h3>
            <div className="divide-y divide-[var(--map-border)] border-t border-[var(--map-border)]">
              {EDUCATION_HISTORY.map((edu) => (
                <div key={`${edu.institution}-${edu.program}`} className="py-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display text-base font-bold text-[var(--map-ink)]">
                      {edu.institution}
                    </span>
                    {isRealContent(edu.period) && (
                      <span className="rounded bg-[var(--transit-emerald-action)] px-2.5 py-0.5 font-mono text-xs font-bold tabular-nums text-white">
                        {edu.period}
                      </span>
                    )}
                  </div>
                  <div className="mt-1 font-sans text-xs font-semibold text-[var(--transit-emerald-text)]">
                    {edu.program}
                  </div>
                  {isRealContent(edu.focus) && (
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--map-ink-soft)]">
                      {edu.focus}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h3 className="mb-4 font-display text-lg font-bold tracking-tight text-[var(--map-ink)]">
              Bahasa
            </h3>
            <div className="divide-y divide-[var(--map-border)] border-t border-[var(--map-border)]">
              {LANGUAGES.map((lang) => (
                <div
                  key={lang.language}
                  className="flex items-center justify-between gap-4 py-4"
                >
                  <span className="font-display text-sm font-bold text-[var(--map-ink)]">
                    {lang.language}
                  </span>
                  <span className="font-sans text-xs font-semibold text-[var(--transit-emerald-text)]">
                    {lang.proficiency}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ExperienceSkills;

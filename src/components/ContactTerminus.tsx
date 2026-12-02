import { Reveal } from './Reveal';

export function ContactTerminus() {
  return (
    <section
      id="contact"
      className="border-t border-[var(--map-border)] bg-[var(--map-surface)] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal delayMs={60}>
          <div className="grid grid-cols-1 gap-8 rounded border border-[var(--map-border)] bg-[var(--map-card)] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2
                className="font-display text-2xl font-extrabold tracking-[-0.02em] text-[var(--map-ink)] sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                Kontak &amp; Kolaborasi
              </h2>

              <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-[var(--map-ink-soft)] sm:text-base">
                Terbuka untuk peluang magang maupun kolaborasi proyek AI dan full-stack. Email
                adalah jalur paling cepat untuk menghubungi saya.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="mailto:dheovan@dheovanalvian.my.id"
                  aria-label="Kirim email ke dheovan@dheovanalvian.my.id"
                  className="inline-flex items-center gap-2 rounded bg-[var(--transit-emerald-action)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--transit-emerald-action-hover)]"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="m3 7 9 6 9-6" />
                  </svg>
                  <span>dheovan@dheovanalvian.my.id</span>
                </a>

                <a
                  href="/cv-dheovan-winata-alvian.pdf"
                  download="cv-dheovan-winata-alvian.pdf"
                  aria-label="Unduh CV Dheovan Winata Alvian (PDF)"
                  className="inline-flex items-center gap-2 rounded border border-[var(--map-ink-btn)] bg-[var(--map-ink-btn)] px-4 py-2.5 text-sm font-semibold text-[var(--map-ink-btn-text)] transition-colors hover:bg-[var(--map-ink-btn-hover)]"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 4v12m0 0-4-4m4 4 4-4M4 20h16"
                    />
                  </svg>
                  <span>Unduh CV</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/dheovan-wa"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Buka profil LinkedIn Dheovan Winata Alvian di tab baru"
                  className="inline-flex items-center gap-2 rounded border border-[var(--map-border-strong)] bg-[var(--map-ground)] px-4 py-2.5 text-sm font-semibold text-[var(--map-ink)] transition-colors hover:border-[var(--map-ink)]"
                >
                  <span>LinkedIn</span>
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17 17 7M7 7h10v10" />
                  </svg>
                </a>

                <a
                  href="https://github.com/dheovanwa"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Buka GitHub Dheovan Winata Alvian di tab baru"
                  className="inline-flex items-center gap-2 rounded border border-[var(--map-border-strong)] bg-[var(--map-ground)] px-4 py-2.5 text-sm font-semibold text-[var(--map-ink)] transition-colors hover:border-[var(--map-ink)]"
                >
                  <span>GitHub (@dheovanwa)</span>
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17 17 7M7 7h10v10" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="border-t border-[var(--map-border)] pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <dl className="space-y-3 font-sans text-xs">
                <div className="flex items-center justify-between gap-3 border-b border-[var(--map-border)] pb-2.5">
                  <dt className="shrink-0 font-semibold text-[var(--map-muted)]">
                    Email Alternatif
                  </dt>
                  <dd className="text-right font-mono font-semibold text-[var(--map-ink)]">
                    <a
                      href="mailto:dheovanwa@gmail.com"
                      aria-label="Kirim email alternatif ke dheovanwa@gmail.com"
                      className="hover:text-[var(--transit-emerald-text)] hover:underline"
                    >
                      dheovanwa@gmail.com
                    </a>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-[var(--map-border)] pb-2.5">
                  <dt className="shrink-0 font-semibold text-[var(--map-muted)]">Telepon</dt>
                  <dd className="text-right font-mono font-semibold tabular-nums text-[var(--map-ink)]">
                    <a
                      href="tel:+62895335914166"
                      aria-label="Hubungi nomor telepon 0895335914166"
                      className="hover:text-[var(--transit-emerald-text)] hover:underline"
                    >
                      0895335914166
                    </a>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-[var(--map-border)] pb-2.5">
                  <dt className="shrink-0 font-semibold text-[var(--map-muted)]">Domisili</dt>
                  <dd className="text-right font-semibold text-[var(--map-ink)]">
                    Bekasi, Indonesia
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="shrink-0 font-semibold text-[var(--map-muted)]">Status</dt>
                  <dd className="rounded bg-[var(--transit-emerald-action)] px-2.5 py-0.5 font-sans font-semibold text-white">
                    Tersedia
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default ContactTerminus;

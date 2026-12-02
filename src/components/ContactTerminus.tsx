import { Reveal } from './Reveal';

export function ContactTerminus() {
  return (
    <section
      id="contact"
      className="border-t border-[#181A1F]/15 bg-[#ECE8DF] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal delayMs={70}>
          <div className="grid grid-cols-1 gap-8 border border-[#181A1F]/25 bg-[#FAF8F3] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2
                className="font-display text-2xl font-extrabold uppercase tracking-[-0.02em] text-[#181A1F] sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                Open for AI &amp; Full-Stack Roles
              </h2>

              <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-[#2D3138] sm:text-base">
                Terbuka untuk peluang magang, full-time, maupun kolaborasi teknis di bidang{' '}
                <span className="font-semibold text-[#181A1F]">AI Engineering</span> dan{' '}
                <span className="font-semibold text-[#181A1F]">Full-Stack Development</span>.
                Hubungi langsung lewat email, LinkedIn, atau unduh CV di bawah ini.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="mailto:dheovan@dheovanalvian.my.id"
                  aria-label="Kirim email ke dheovan@dheovanalvian.my.id"
                  className="inline-flex items-center gap-2 rounded bg-[#007A3D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#006331]"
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
                  href="https://www.linkedin.com/in/dheovan-wa"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Buka profil LinkedIn Dheovan Winata Alvian di tab baru"
                  className="inline-flex items-center gap-2 rounded border border-[#181A1F]/25 bg-[#F5F3EE] px-4 py-2.5 text-sm font-semibold text-[#181A1F] transition-colors hover:border-[#181A1F]"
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
                  href="/cv-dheovan-winata-alvian.pdf"
                  download="cv-dheovan-winata-alvian.pdf"
                  aria-label="Download CV Dheovan Winata Alvian (PDF)"
                  className="inline-flex items-center gap-2 rounded border border-[#181A1F] bg-[#181A1F] px-4 py-2.5 text-sm font-semibold text-[#F5F3EE] transition-colors hover:bg-[#2D3138]"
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
                  <span>Download CV</span>
                </a>

                <a
                  href="https://github.com/dheovanwa"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Buka GitHub Dheovan Winata Alvian di tab baru"
                  className="inline-flex items-center gap-2 rounded border border-[#181A1F]/25 bg-[#F5F3EE] px-4 py-2.5 text-sm font-semibold text-[#181A1F] transition-colors hover:border-[#181A1F]"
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

            <div className="border-t border-[#181A1F]/15 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <dl className="space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between gap-2 border-b border-[#181A1F]/12 pb-2.5">
                  <dt className="shrink-0 font-bold uppercase tracking-wider text-[#4A4E57]">
                    EMAIL
                  </dt>
                  <dd className="text-right font-semibold text-[#181A1F]">
                    <a
                      href="mailto:dheovan@dheovanalvian.my.id"
                      className="hover:text-[#007A3D] hover:underline"
                    >
                      dheovan@dheovanalvian.my.id
                    </a>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-[#181A1F]/12 pb-2.5">
                  <dt className="shrink-0 font-bold uppercase tracking-wider text-[#4A4E57]">
                    ALT. EMAIL
                  </dt>
                  <dd className="text-right font-semibold text-[#181A1F]">
                    <a
                      href="mailto:dheovanwa@gmail.com"
                      aria-label="Kirim email alternatif ke dheovanwa@gmail.com"
                      className="hover:text-[#007A3D] hover:underline"
                    >
                      dheovanwa@gmail.com
                    </a>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-[#181A1F]/12 pb-2.5">
                  <dt className="shrink-0 font-bold uppercase tracking-wider text-[#4A4E57]">
                    MOBILE
                  </dt>
                  <dd className="text-right font-semibold tabular-nums text-[#181A1F]">
                    <a
                      href="tel:+62895335914166"
                      aria-label="Hubungi nomor telepon 0895335914166"
                      className="hover:text-[#007A3D] hover:underline"
                    >
                      0895335914166
                    </a>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-[#181A1F]/12 pb-2.5">
                  <dt className="shrink-0 font-bold uppercase tracking-wider text-[#4A4E57]">
                    LINKEDIN
                  </dt>
                  <dd className="text-right font-semibold text-[#181A1F]">
                    <a
                      href="https://www.linkedin.com/in/dheovan-wa"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#007A3D] hover:underline"
                    >
                      in/dheovan-wa
                    </a>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-[#181A1F]/12 pb-2.5">
                  <dt className="shrink-0 font-bold uppercase tracking-wider text-[#4A4E57]">
                    LOCATION
                  </dt>
                  <dd className="text-right font-semibold text-[#181A1F]">
                    Bekasi, West Java, Indonesia
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-[#181A1F]/12 pb-2.5">
                  <dt className="shrink-0 font-bold uppercase tracking-wider text-[#4A4E57]">
                    LANGUAGES
                  </dt>
                  <dd className="text-right font-semibold text-[#181A1F]">
                    ID (Native) · EN (Professional)
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-[#181A1F]/12 pb-2.5">
                  <dt className="shrink-0 font-bold uppercase tracking-wider text-[#4A4E57]">
                    DOMAIN
                  </dt>
                  <dd className="text-right font-semibold text-[#181A1F]">dheovanalvian.my.id</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="shrink-0 font-bold uppercase tracking-wider text-[#4A4E57]">
                    STATUS
                  </dt>
                  <dd className="rounded bg-[#007A3D] px-2 py-0.5 font-bold text-white">
                    AVAILABLE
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

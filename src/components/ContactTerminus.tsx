import { Reveal } from './Reveal';
import type { PortfolioTheme } from './ThemeSwitch';

interface ContactTerminusProps {
  theme?: PortfolioTheme;
}

export function ContactTerminus({ theme = 'station' }: ContactTerminusProps) {
  const isTv = theme === 'tv';

  return (
    <section
      id="contact"
      className={
        isTv
          ? 'zzz-stripes-dark relative overflow-hidden py-16 text-[#F4F4F5]'
          : 'border-t border-[#181A1F]/15 bg-[#ECE8DF] py-14 sm:py-16'
      }
    >
      {isTv && <div className="zzz-filmstrip absolute inset-x-0 top-0" aria-hidden="true" />}

      <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${isTv ? 'pt-4' : ''}`}>
        <Reveal delayMs={70}>
        <div
          className={
            isTv
              ? 'grid grid-cols-1 gap-8 rounded-[28px] border-2 border-[#D8FA00] bg-[#18191D] p-6 sm:p-10 lg:grid-cols-12 lg:items-center'
              : 'grid grid-cols-1 gap-8 border border-[#181A1F]/25 bg-[#FAF8F3] p-6 sm:p-8 lg:grid-cols-12 lg:items-center'
          }
        >
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              {isTv && (
                <div className="-skew-x-12 rounded-lg bg-[#D8FA00] px-3.5 py-1 text-[#000000]">
                  <span className="inline-block skew-x-12 font-display text-2xl leading-none">
                    04
                  </span>
                </div>
              )}
              <h2
                className={`font-display uppercase tracking-[-0.02em] ${
                  isTv
                    ? 'text-2xl text-[#FFFFFF] sm:text-3xl'
                    : 'text-2xl font-extrabold text-[#181A1F] sm:text-3xl'
                }`}
                style={{ textWrap: 'balance' }}
              >
                Open for AI &amp; Full-Stack Roles
              </h2>
            </div>

            <p
              className={`mt-3 max-w-[65ch] text-sm leading-relaxed sm:text-base ${
                isTv ? 'text-[#D4D4D8]' : 'text-[#2D3138]'
              }`}
            >
              Terbuka untuk peluang magang, full-time, maupun kolaborasi teknis di bidang{' '}
              <span className={`font-semibold ${isTv ? 'text-[#D8FA00]' : 'text-[#181A1F]'}`}>
                AI Engineering
              </span>{' '}
              dan{' '}
              <span className={`font-semibold ${isTv ? 'text-[#D8FA00]' : 'text-[#181A1F]'}`}>
                Full-Stack Development
              </span>
              . Hubungi langsung lewat email, LinkedIn, atau unduh CV di bawah ini.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="mailto:dheovan@dheovanalvian.my.id"
                aria-label="Kirim email ke dheovan@dheovanalvian.my.id"
                className={
                  isTv
                    ? 'inline-flex items-center gap-2 rounded-full bg-[#D8FA00] px-5 py-2.5 text-sm font-bold text-[#000000] transition-colors hover:bg-[#C6E800]'
                    : 'inline-flex items-center gap-2 rounded bg-[#007A3D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#006331]'
                }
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
                className={
                  isTv
                    ? 'inline-flex items-center gap-2 rounded-full border-2 border-white/25 px-4 py-2 text-sm font-bold text-[#FFFFFF] transition-colors hover:border-[#D8FA00] hover:text-[#D8FA00]'
                    : 'inline-flex items-center gap-2 rounded border border-[#181A1F]/25 bg-[#F5F3EE] px-4 py-2.5 text-sm font-semibold text-[#181A1F] transition-colors hover:border-[#181A1F]'
                }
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
                className={
                  isTv
                    ? 'inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] px-4 py-2.5 text-sm font-bold text-[#000000] transition-colors hover:bg-[#D8FA00]'
                    : 'inline-flex items-center gap-2 rounded border border-[#181A1F] bg-[#181A1F] px-4 py-2.5 text-sm font-semibold text-[#F5F3EE] transition-colors hover:bg-[#2D3138]'
                }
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
                className={
                  isTv
                    ? 'inline-flex items-center gap-2 rounded-full border-2 border-white/25 px-4 py-2 text-sm font-bold text-[#FFFFFF] transition-colors hover:border-[#D8FA00] hover:text-[#D8FA00]'
                    : 'inline-flex items-center gap-2 rounded border border-[#181A1F]/25 bg-[#F5F3EE] px-4 py-2.5 text-sm font-semibold text-[#181A1F] transition-colors hover:border-[#181A1F]'
                }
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

          <div
            className={
              isTv
                ? 'rounded-2xl border border-white/15 bg-[#0B0B0D] p-5 lg:col-span-5'
                : 'border-t border-[#181A1F]/15 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0'
            }
          >
            <dl className="space-y-3 font-mono text-xs">
              <div
                className={`flex items-center justify-between gap-2 pb-2.5 ${
                  isTv ? 'border-b border-white/10' : 'border-b border-[#181A1F]/12'
                }`}
              >
                <dt
                  className={`font-bold uppercase tracking-wider ${
                    isTv ? 'text-[#A1A1AA]' : 'text-[#4A4E57]'
                  }`}
                >
                  EMAIL
                </dt>
                <dd className={`font-semibold ${isTv ? 'text-[#FFFFFF]' : 'text-[#181A1F]'}`}>
                  <a
                    href="mailto:dheovan@dheovanalvian.my.id"
                    className={
                      isTv
                        ? 'hover:text-[#D8FA00] hover:underline'
                        : 'hover:text-[#007A3D] hover:underline'
                    }
                  >
                    dheovan@dheovanalvian.my.id
                  </a>
                </dd>
              </div>
              <div
                className={`flex items-center justify-between gap-2 pb-2.5 ${
                  isTv ? 'border-b border-white/10' : 'border-b border-[#181A1F]/12'
                }`}
              >
                <dt
                  className={`font-bold uppercase tracking-wider ${
                    isTv ? 'text-[#A1A1AA]' : 'text-[#4A4E57]'
                  }`}
                >
                  LINKEDIN
                </dt>
                <dd className={`font-semibold ${isTv ? 'text-[#FFFFFF]' : 'text-[#181A1F]'}`}>
                  <a
                    href="https://www.linkedin.com/in/dheovan-wa"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      isTv
                        ? 'hover:text-[#D8FA00] hover:underline'
                        : 'hover:text-[#007A3D] hover:underline'
                    }
                  >
                    in/dheovan-wa
                  </a>
                </dd>
              </div>
              <div
                className={`flex items-center justify-between gap-2 pb-2.5 ${
                  isTv ? 'border-b border-white/10' : 'border-b border-[#181A1F]/12'
                }`}
              >
                <dt
                  className={`font-bold uppercase tracking-wider ${
                    isTv ? 'text-[#A1A1AA]' : 'text-[#4A4E57]'
                  }`}
                >
                  DOMAIN
                </dt>
                <dd className={`font-semibold ${isTv ? 'text-[#FFFFFF]' : 'text-[#181A1F]'}`}>
                  dheovanalvian.my.id
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt
                  className={`font-bold uppercase tracking-wider ${
                    isTv ? 'text-[#A1A1AA]' : 'text-[#4A4E57]'
                  }`}
                >
                  STATUS
                </dt>
                <dd
                  className={
                    isTv
                      ? 'rounded-full bg-[#D8FA00] px-2.5 py-0.5 font-bold text-[#000000]'
                      : 'rounded bg-[#007A3D] px-2 py-0.5 font-bold text-white'
                  }
                >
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

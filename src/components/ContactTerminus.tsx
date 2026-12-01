export function ContactTerminus() {
  return (
    <section
      id="contact"
      className="border-t border-[#181A1F]/15 bg-[#ECE8DF] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
              Seluruh kode sumber proyek dan konfigurasi portofolio ini dapat ditinjau
              langsung melalui GitHub.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="https://github.com/dheovanwa"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded bg-[#007A3D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#006331]"
              >
                <span>GitHub (@dheovanwa)</span>
                <svg
                  className="h-4 w-4"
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
                href="https://github.com/dheovanwa/portofolio"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded border border-[#181A1F]/25 bg-[#F5F3EE] px-4 py-2.5 text-sm font-semibold text-[#181A1F] transition-colors hover:border-[#181A1F]"
              >
                <span>Source Repository</span>
              </a>
            </div>
          </div>

          <div className="border-t border-[#181A1F]/15 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <dl className="space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-[#181A1F]/12 pb-2.5">
                <dt className="font-bold uppercase tracking-wider text-[#4A4E57]">DOMAIN</dt>
                <dd className="font-semibold text-[#181A1F]">dheovanalvian.my.id</dd>
              </div>
              <div className="flex items-center justify-between border-b border-[#181A1F]/12 pb-2.5">
                <dt className="font-bold uppercase tracking-wider text-[#4A4E57]">BASE</dt>
                <dd className="font-semibold text-[#181A1F]">Jakarta · BINUS S1/S2</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="font-bold uppercase tracking-wider text-[#4A4E57]">STATUS</dt>
                <dd className="rounded bg-[#007A3D] px-2 py-0.5 font-bold text-white">
                  AVAILABLE
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactTerminus;

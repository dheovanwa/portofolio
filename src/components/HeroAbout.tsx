import { COMPETITIONS_2025, PROJECT_STATIONS, type StationId } from '../data/portfolioData';

interface HeroAboutProps {
  selectedStationId?: StationId;
  onSelectStation?: (id: StationId) => void;
}

export function HeroAbout({
  selectedStationId = 'ST-01',
  onSelectStation,
}: HeroAboutProps) {
  const handleStationClick = (id: StationId) => {
    if (onSelectStation) {
      onSelectStation(id);
      return;
    }
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="about"
      className="atlas-grid border-b border-[#181A1F]/15 bg-[#F5F3EE]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* First Viewport: Dossier Left + Interactive Transit Map Right */}
        <div className="grid grid-cols-1 gap-8 py-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-12">
          {/* Left Column: Identity, Transit Station Emblem & Value Proposition */}
          <div className="lg:col-span-5">
            <div className="flex items-start gap-4">
              <div
                role="img"
                aria-label="Emblem Stasiun Terminus L01 Dheovan Winata Alvian"
                className="flex h-20 w-20 shrink-0 flex-col items-center justify-between rounded border border-[#181A1F]/25 bg-[#FAF8F3] p-2 sm:h-24 sm:w-24 sm:p-2.5"
              >
                <div className="flex w-full items-center justify-between font-mono text-[8px] font-bold uppercase tracking-wider text-[#4A4E57] tabular-nums">
                  <span>TERMINUS</span>
                  <span>L01</span>
                </div>

                <div className="font-display text-2xl font-extrabold leading-none tracking-[-0.04em] text-[#181A1F] sm:text-[1.75rem]">
                  DWA
                </div>

                <svg
                  viewBox="0 0 64 14"
                  className="h-3.5 w-full"
                  aria-hidden="true"
                >
                  <line
                    x1="8"
                    y1="7"
                    x2="56"
                    y2="7"
                    stroke="var(--svg-node-stroke)"
                    strokeWidth="2"
                    strokeOpacity="0.25"
                  />
                  <line
                    x1="8"
                    y1="7"
                    x2="32"
                    y2="7"
                    stroke="#008844"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <line
                    x1="32"
                    y1="7"
                    x2="56"
                    y2="7"
                    stroke="#D63329"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="14"
                    cy="7"
                    r="4.5"
                    fill="#008844"
                    stroke="var(--svg-node-stroke)"
                    strokeWidth="2"
                  />
                  <circle
                    cx="50"
                    cy="7"
                    r="4.5"
                    fill="#D63329"
                    stroke="var(--svg-node-stroke)"
                    strokeWidth="2"
                  />
                </svg>
              </div>

              <div>
                <h1
                  className="font-display text-3xl font-extrabold uppercase leading-[0.98] tracking-[-0.03em] text-[#181A1F] sm:text-4xl lg:text-[2.8rem]"
                  style={{ textWrap: 'balance' }}
                >
                  Dheovan Winata Alvian
                </h1>
                <p className="mt-2 font-mono text-xs font-semibold leading-snug text-[#007A3D] tabular-nums sm:text-sm">
                  Master of Information Technology (Master Track · Fast-Track S1–S2), BINUS
                  University (2023–2028) · Semester 5
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-[#2D3138] sm:text-[1.0625rem]">
              Membangun aplikasi <span className="font-semibold text-[#181A1F]">AI terapan</span>{' '}
              (fine-tuning LLM, pipeline ML) dan{' '}
              <span className="font-semibold text-[#181A1F]">Full-Stack &amp; Mobile</span> untuk
              tim produk dan kebutuhan nyata—dibuktikan lewat 5 proyek terpasang serta 3
              sertifikasi cloud/AI (AWS, Alibaba Cloud, Azure).
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded bg-[#007A3D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#006331]"
              >
                <span>Inspect Route &amp; Projects</span>
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </a>
              <a
                href="#credentials"
                className="inline-flex items-center gap-2 rounded border border-[#181A1F]/25 bg-[#ECE8DF] px-4 py-3 text-sm font-semibold text-[#181A1F] transition-colors hover:border-[#181A1F]"
              >
                <span>Education &amp; Credentials</span>
              </a>
            </div>

            {/* Location, Languages & Subtle Casual Routine Line at Bottom of Hero */}
            <div className="mt-6 space-y-2 border-t border-[#181A1F]/15 pt-4 font-mono text-xs leading-relaxed text-[#4A4E57]">
              <p className="text-[#2D3138]">
                Lokasi: Bekasi, West Java, Indonesia · Bahasa: Indonesia (Native), Inggris
                (Professional Working)
              </p>
              <p>
                Di balik layar: ngoding ditemani kopi &amp; Domino&apos;s Pizza via GrabFood, serta
                rutin commuting Jakarta naik GoRide/GrabBike.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Jakarta AI & Software Route Map */}
          <div className="lg:col-span-7">
            <div className="relative rounded border border-[#181A1F]/20 bg-[#FAF8F3] p-4 sm:p-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#181A1F]/12 pb-2.5">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#181A1F]">
                  JAKARTA AI &amp; SOFTWARE ROUTE ATLAS
                </span>
                <div className="flex items-center gap-4 font-mono text-[11px] text-[#4A4E57]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-4 rounded-xs bg-[#008844]" />
                    Full-Stack / Field
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-4 rounded-xs bg-[#D63329]" />
                    AI / ML Line
                  </span>
                </div>
              </div>

              {/* Desktop / Tablet Schematic Route Diagram */}
              <div className="hidden sm:block">
                <div className="relative aspect-[680/340] w-full">
                  <svg
                    viewBox="0 0 680 340"
                    className="h-full w-full"
                    role="img"
                    aria-label="Peta rute interaktif yang menghubungkan 5 proyek AI dan Software Engineering"
                  >
                    {/* Emerald Line: Terminus -> ST-01 -> Interchange (ST-02) -> ST-04 -> ST-05 */}
                    <path
                      d="M 52 54 L 365 54 L 415 104 L 415 236 L 575 236"
                      fill="none"
                      stroke="#008844"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Red Line Trunk: Terminus -> ST-03 */}
                    <path
                      d="M 52 82 L 78 82 L 132 150 L 462 150"
                      fill="none"
                      stroke="#D63329"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Red Line Spur: Trunk -> ST-02 */}
                    <path
                      d="M 325 150 L 365 110 L 365 54"
                      fill="none"
                      stroke="#D63329"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Terminus Capsule */}
                    <rect
                      x="20"
                      y="34"
                      width="32"
                      height="72"
                      rx="16"
                      fill="#008844"
                      stroke="var(--svg-node-stroke)"
                      strokeWidth="5.5"
                    />

                    {[
                      { id: 'ST-01' as StationId, cx: 225, cy: 54, activeFill: '#008844' },
                      { id: 'ST-02' as StationId, cx: 365, cy: 54, activeFill: '#D63329' },
                      { id: 'ST-03' as StationId, cx: 462, cy: 150, activeFill: '#D63329' },
                      { id: 'ST-04' as StationId, cx: 415, cy: 236, activeFill: '#008844' },
                      { id: 'ST-05' as StationId, cx: 575, cy: 236, activeFill: '#008844' },
                    ].map((node) => {
                      const isActive = selectedStationId === node.id;
                      return (
                        <g
                          key={node.id}
                          onClick={() => handleStationClick(node.id)}
                          className="cursor-pointer"
                        >
                          {isActive && (
                            <circle
                              cx={node.cx}
                              cy={node.cy}
                              r="15"
                              fill="none"
                              stroke={node.activeFill}
                              strokeWidth="2.5"
                              opacity="0.45"
                            />
                          )}
                          <circle
                            cx={node.cx}
                            cy={node.cy}
                            r="9.5"
                            fill={isActive ? node.activeFill : 'var(--svg-node-fill)'}
                            stroke="var(--svg-node-stroke)"
                            strokeWidth="3.5"
                          />
                        </g>
                      );
                    })}
                  </svg>

                  {/* ST-01: NoFake */}
                  <button
                    type="button"
                    onClick={() => handleStationClick('ST-01')}
                    aria-label="Pilih proyek ST-01 NoFake"
                    className="group absolute left-[33.1%] top-[21.5%] -translate-x-1/2 text-left"
                  >
                    <div
                      className={`rounded border bg-[#F5F3EE]/95 px-2.5 py-1.5 transition-colors group-hover:border-[#008844] ${
                        selectedStationId === 'ST-01'
                          ? 'border-[#008844]'
                          : 'border-[#181A1F]/15'
                      }`}
                    >
                      <div className="font-mono text-[10px] font-bold tabular-nums text-[#4A4E57]">
                        ST-01
                      </div>
                      <div className="font-display text-sm font-bold text-[#181A1F]">NoFake</div>
                      <div className="mt-0.5 whitespace-nowrap font-mono text-[10px] text-[#4A4E57]">
                        React · TS · Firebase
                      </div>
                    </div>
                  </button>

                  {/* ST-02: DeepPlan */}
                  <button
                    type="button"
                    onClick={() => handleStationClick('ST-02')}
                    aria-label="Pilih proyek ST-02 DeepPlan"
                    className="group absolute left-[58.5%] top-[3.5%] text-left"
                  >
                    <div
                      className={`rounded border bg-[#F5F3EE]/95 px-2.5 py-1.5 transition-colors group-hover:border-[#D63329] ${
                        selectedStationId === 'ST-02'
                          ? 'border-[#D63329]'
                          : 'border-[#181A1F]/15'
                      }`}
                    >
                      <div className="font-mono text-[10px] font-bold tabular-nums text-[#4A4E57]">
                        ST-02
                      </div>
                      <div className="font-display text-sm font-bold text-[#181A1F]">DeepPlan</div>
                      <div className="mt-0.5 whitespace-nowrap font-mono text-[10px] text-[#4A4E57]">
                        Kotlin · Python ML
                      </div>
                    </div>
                  </button>

                  {/* ST-03: BINUS Support Chatbot */}
                  <button
                    type="button"
                    onClick={() => handleStationClick('ST-03')}
                    aria-label="Pilih proyek ST-03 BINUS Support Chatbot"
                    className="group absolute left-[71%] top-[34%] max-w-[152px] text-left"
                  >
                    <div
                      className={`rounded border bg-[#F5F3EE]/95 px-2.5 py-1.5 transition-colors group-hover:border-[#D63329] ${
                        selectedStationId === 'ST-03'
                          ? 'border-[#D63329]'
                          : 'border-[#181A1F]/15'
                      }`}
                    >
                      <div className="font-mono text-[10px] font-bold tabular-nums text-[#4A4E57]">
                        ST-03
                      </div>
                      <div className="font-display text-sm font-bold leading-tight text-[#181A1F]">
                        BINUS Support Chatbot
                      </div>
                      <div className="mt-0.5 whitespace-nowrap font-mono text-[10px] text-[#4A4E57]">
                        LLM fine-tuning · HF
                      </div>
                    </div>
                  </button>

                  {/* ST-04: Serenity */}
                  <button
                    type="button"
                    onClick={() => handleStationClick('ST-04')}
                    aria-label="Pilih proyek ST-04 Serenity"
                    className="group absolute right-[42%] top-[61%] text-left"
                  >
                    <div
                      className={`rounded border bg-[#F5F3EE]/95 px-2.5 py-1.5 transition-colors group-hover:border-[#008844] ${
                        selectedStationId === 'ST-04'
                          ? 'border-[#008844]'
                          : 'border-[#181A1F]/15'
                      }`}
                    >
                      <div className="font-mono text-[10px] font-bold tabular-nums text-[#4A4E57]">
                        ST-04
                      </div>
                      <div className="font-display text-sm font-bold text-[#181A1F]">Serenity</div>
                      <div className="mt-0.5 whitespace-nowrap font-mono text-[10px] text-[#4A4E57]">
                        TS · Firebase real-time
                      </div>
                    </div>
                  </button>

                  {/* ST-05: PreFarm */}
                  <button
                    type="button"
                    onClick={() => handleStationClick('ST-05')}
                    aria-label="Pilih proyek ST-05 PreFarm"
                    className="group absolute left-[84.6%] top-[74.5%] -translate-x-1/2 text-left"
                  >
                    <div
                      className={`rounded border bg-[#F5F3EE]/95 px-2.5 py-1.5 transition-colors group-hover:border-[#008844] ${
                        selectedStationId === 'ST-05'
                          ? 'border-[#008844]'
                          : 'border-[#181A1F]/15'
                      }`}
                    >
                      <div className="font-mono text-[10px] font-bold tabular-nums text-[#4A4E57]">
                        ST-05
                      </div>
                      <div className="font-display text-sm font-bold text-[#181A1F]">PreFarm</div>
                      <div className="mt-0.5 whitespace-nowrap font-mono text-[10px] text-[#4A4E57]">
                        Flutter · Firebase · ML
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Mobile Vertical Transit Line */}
              <div className="space-y-3 sm:hidden">
                {PROJECT_STATIONS.map((station) => (
                  <button
                    key={station.id}
                    type="button"
                    onClick={() => handleStationClick(station.id)}
                    className="flex w-full items-center justify-between rounded border border-[#181A1F]/15 bg-[#F5F3EE] px-3 py-2.5 text-left"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`h-3.5 w-3.5 shrink-0 rounded-full border-2 border-[var(--svg-node-stroke)] ${
                          station.line === 'emerald' ? 'bg-[#008844]' : 'bg-[#D63329]'
                        }`}
                      />
                      <div>
                        <div className="font-mono text-[10px] font-bold tabular-nums text-[#4A4E57]">
                          {station.id}
                        </div>
                        <div className="font-display text-sm font-bold text-[#181A1F]">
                          {station.name}
                        </div>
                      </div>
                    </div>
                    <span className="font-mono text-[10px] font-semibold text-[#4A4E57]">
                      {station.stack.slice(0, 2).join(' · ')}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Fold Anchor: Station Index + 2025 Express Stops */}
        <div className="grid grid-cols-1 gap-6 border-t border-[#181A1F]/15 py-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-[#181A1F]">
              STATION INDEX
            </h2>
            <div className="overflow-x-auto border border-[#181A1F]/25 bg-[#FAF8F3]">
              <table className="w-full border-collapse text-left font-mono text-xs">
                <tbody>
                  {PROJECT_STATIONS.map((station) => {
                    const isActive = selectedStationId === station.id;
                    return (
                      <tr
                        key={station.id}
                        onClick={() => handleStationClick(station.id)}
                        className={`cursor-pointer border-b border-[#181A1F]/15 last:border-b-0 transition-colors ${
                          isActive ? 'bg-[#008844]/10' : 'hover:bg-[#ECE8DF]'
                        }`}
                      >
                        <td className="border-r border-[#181A1F]/15 px-3 py-2 font-bold tabular-nums text-[#181A1F]">
                          {station.id}
                        </td>
                        <td className="border-r border-[#181A1F]/15 px-3 py-2 font-sans font-semibold text-[#181A1F]">
                          {station.name}
                        </td>
                        <td className="hidden border-r border-[#181A1F]/15 px-3 py-2 text-[#4A4E57] sm:table-cell">
                          {station.platform}
                        </td>
                        <td className="px-3 py-2 text-right font-bold tabular-nums text-[#007A3D]">
                          {station.status}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#181A1F]">
                2025 EXPRESS STOPS
              </h2>
              <a
                href="#competitions"
                className="font-mono text-xs font-semibold text-[#D63329] hover:underline"
              >
                Lihat detail →
              </a>
            </div>
            <div className="rounded bg-[#D63329] px-3 py-1.5 text-center font-mono text-xs font-bold uppercase tracking-widest text-white">
              EXPRESS · 2025 TRACK
            </div>
            <div className="relative mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {COMPETITIONS_2025.map((comp) => (
                <a
                  key={comp.name}
                  href="#competitions"
                  className="group flex flex-col items-center rounded border border-[#181A1F]/25 bg-[#FAF8F3] px-2.5 py-3 text-center transition-colors hover:border-[#D63329]"
                >
                  <span className="mb-2 h-3.5 w-3.5 rounded-full border-[3px] border-[var(--svg-node-stroke)] bg-[var(--svg-node-fill)] transition-colors group-hover:bg-[#D63329]" />
                  <span className="font-display text-xs font-bold leading-snug text-[#181A1F]">
                    {comp.name}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroAbout;

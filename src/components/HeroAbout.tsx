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
    onSelectStation?.(id);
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
          {/* Left Column: Identity & Human Dossier */}
          <div className="lg:col-span-5">
            <h1
              className="font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-[-0.03em] text-[#181A1F] sm:text-5xl lg:text-[3.35rem]"
              style={{ textWrap: 'balance' }}
            >
              Dheovan Winata Alvian
            </h1>

            <p className="mt-4 font-mono text-sm font-semibold tracking-tight text-[#007A3D]">
              Mahasiswa S1/S2 AI &amp; Software Engineering BINUS (Tahun ke-3/4)
            </p>

            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[#2D3138] sm:text-[1.0625rem]">
              Fokus di bidang Artificial Intelligence dan pengembangan Full-Stack. Di sela
              deadline kuliah dan proyek, saya biasa ngoding ditemani kopi dan{' '}
              <span className="font-semibold text-[#181A1F]">Domino&apos;s Pizza</span> via{' '}
              <span className="font-semibold text-[#007A3D]">GrabFood</span>, serta rutin
              commuting menembus Jakarta menggunakan{' '}
              <span className="font-semibold text-[#181A1F]">GoRide / GrabBike</span>.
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
                href="#experience"
                className="inline-flex items-center gap-2 rounded border border-[#181A1F]/25 bg-[#ECE8DF] px-4 py-3 text-sm font-semibold text-[#181A1F] transition-colors hover:border-[#181A1F] hover:bg-[#E4DFD4]"
              >
                <span>Credentials &amp; 2025</span>
              </a>
            </div>

            {/* Daily Commuter & Fuel Strip (Compact, Authored Icons) */}
            <div className="mt-7 grid grid-cols-1 gap-2.5 border-t border-[#181A1F]/15 pt-5 sm:grid-cols-3">
              <div className="flex items-start gap-2.5">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#007A3D]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8h1a4 4 0 0 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8Zm3-5v2m4-2v2m4-2v2" />
                </svg>
                <div>
                  <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#181A1F]">
                    Late-Night Fuel
                  </div>
                  <div className="text-xs text-[#4A4E57]">Kopi &amp; Domino&apos;s via GrabFood</div>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D63329]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <circle cx="5.5" cy="17.5" r="2.5" />
                  <circle cx="18.5" cy="17.5" r="2.5" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 17.5h6l2.5-6.5H12l-1.5 3M15 7h3l1.5 4" />
                </svg>
                <div>
                  <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#181A1F]">
                    Daily Transit
                  </div>
                  <div className="text-xs text-[#4A4E57]">GoRide &amp; GrabBike Jakarta</div>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#181A1F]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3 2 8l10 5 10-5-10-5Zm-6 7.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.5" />
                </svg>
                <div>
                  <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#181A1F]">
                    BINUS Track
                  </div>
                  <div className="text-xs text-[#4A4E57]">S1/S2 AI &amp; SWE · Yr 3/4</div>
                </div>
              </div>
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
                <div className="relative aspect-[680/320] w-full">
                  <svg
                    viewBox="0 0 680 320"
                    className="h-full w-full"
                    role="img"
                    aria-label="Interactive transit map connecting 5 software and AI projects"
                  >
                    {/* Emerald Line: Hub -> ST-01 (190,58) -> ST-02 (410,58) -> (410,148) -> ST-03 (480,148) -> ST-04 (480,224) */}
                    <path
                      d="M 52 58 L 410 58 L 410 148 L 480 148 L 480 224"
                      fill="none"
                      stroke="#008844"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Red Line: Hub -> diagonal -> (480,148) -> down from (410,148) to (410,224) -> ST-05 (585,224), plus Express branch at x=515 */}
                    <path
                      d="M 52 82 L 115 82 L 180 148 L 480 148"
                      fill="none"
                      stroke="#D63329"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M 410 148 L 410 224 L 585 224"
                      fill="none"
                      stroke="#D63329"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M 515 224 L 515 316"
                      fill="none"
                      stroke="#D63329"
                      strokeWidth="10"
                      strokeLinecap="round"
                    />

                    {/* Left Interchange Pill */}
                    <rect
                      x="22"
                      y="34"
                      width="34"
                      height="74"
                      rx="17"
                      fill="#008844"
                      stroke="#181A1F"
                      strokeWidth="6"
                    />

                    {/* Station Circles locked to exact SVG path coordinates */}
                    {[
                      { id: 'ST-01' as StationId, cx: 190, cy: 58, activeFill: '#008844' },
                      { id: 'ST-02' as StationId, cx: 410, cy: 58, activeFill: '#D63329' },
                      { id: 'ST-03' as StationId, cx: 480, cy: 148, activeFill: '#D63329' },
                      { id: 'ST-04' as StationId, cx: 480, cy: 224, activeFill: '#008844' },
                      { id: 'ST-05' as StationId, cx: 585, cy: 224, activeFill: '#D63329' },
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
                            fill={isActive ? node.activeFill : '#F5F3EE'}
                            stroke="#181A1F"
                            strokeWidth="3.5"
                          />
                        </g>
                      );
                    })}
                  </svg>

                  {/* Interactive Station Label Cards aligned to SVG coordinates */}
                  {/* ST-01: NoFake (below 190, 58) */}
                  <button
                    type="button"
                    onClick={() => handleStationClick('ST-01')}
                    className="group absolute left-[27.94%] top-[23.5%] -translate-x-1/2 text-left"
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

                  {/* ST-02: DeepPlan (right of 410, 58) */}
                  <button
                    type="button"
                    onClick={() => handleStationClick('ST-02')}
                    className="group absolute left-[63.2%] top-[9%] text-left"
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

                  {/* ST-03: BINUS Support Chatbot (right of 480, 148) */}
                  <button
                    type="button"
                    onClick={() => handleStationClick('ST-03')}
                    className="group absolute left-[73.2%] top-[36.5%] text-left"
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

                  {/* ST-04: Serenity (left of 480, 224) */}
                  <button
                    type="button"
                    onClick={() => handleStationClick('ST-04')}
                    className="group absolute right-[32.2%] top-[61%] text-left"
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

                  {/* ST-05: PreFarm (below 585, 224) */}
                  <button
                    type="button"
                    onClick={() => handleStationClick('ST-05')}
                    className="group absolute left-[86%] top-[75.5%] -translate-x-1/2 text-left"
                  >
                    <div
                      className={`rounded border bg-[#F5F3EE]/95 px-2.5 py-1.5 transition-colors group-hover:border-[#D63329] ${
                        selectedStationId === 'ST-05'
                          ? 'border-[#D63329]'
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
                        className={`h-3.5 w-3.5 shrink-0 rounded-full border-2 border-[#181A1F] ${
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

        {/* Fold Anchor: Measured Coordinate Grid + 2025 Express Stops */}
        <div className="grid grid-cols-1 gap-6 border-t border-[#181A1F]/15 py-6 lg:grid-cols-12">
          {/* Measured Coordinate Grid */}
          <div className="lg:col-span-6">
            <h2 className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-[#181A1F]">
              MEASURED COORDINATE GRID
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
                        <td className="hidden border-r border-[#181A1F]/15 px-3 py-2 tabular-nums text-[#4A4E57] sm:table-cell">
                          {station.coordinates}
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

          {/* 2025 Express Stops */}
          <div className="lg:col-span-6">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#181A1F]">
                2025 EXPRESS STOPS
              </h2>
              <a
                href="#experience"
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
                  href="#experience"
                  className="group flex flex-col items-center rounded border border-[#181A1F]/25 bg-[#FAF8F3] px-2.5 py-3 text-center transition-colors hover:border-[#D63329]"
                >
                  <span className="mb-2 h-3.5 w-3.5 rounded-full border-[3px] border-[#181A1F] bg-[#F5F3EE] transition-colors group-hover:bg-[#D63329]" />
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

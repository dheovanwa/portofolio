import { PROJECT_STATIONS, type StationId } from '../data/portfolioData';

interface HeroAboutProps {
  selectedStationId?: StationId;
  onSelectStation?: (id: StationId) => void;
}

interface MapStationPlacement {
  id: StationId;
  name: string;
  stackLabel: string;
  line: 'emerald' | 'red';
  positionClass: string;
}

const MAP_STATION_PLACEMENTS: MapStationPlacement[] = [
  {
    id: 'ST-01',
    name: 'NoFake',
    stackLabel: 'React · TS · Firebase',
    line: 'emerald',
    positionClass: 'left-[28%] bottom-[76%] -translate-x-1/2',
  },
  {
    id: 'ST-02',
    name: 'DeepPlan',
    stackLabel: 'Kotlin · Python ML',
    line: 'red',
    positionClass: 'left-[53%] bottom-[76%] -translate-x-1/2',
  },
  {
    id: 'ST-03',
    name: 'BINUS Support Chatbot',
    stackLabel: 'LLM fine-tuning · HF',
    line: 'red',
    positionClass: 'left-[66.5%] top-[51%] -translate-y-1/2 max-w-[160px]',
  },
  {
    id: 'ST-04',
    name: 'Serenity',
    stackLabel: 'TS · Firebase real-time',
    line: 'emerald',
    positionClass: 'right-[45%] top-[69%] -translate-y-1/2',
  },
  {
    id: 'ST-05',
    name: 'PreFarm',
    stackLabel: 'Flutter · Firebase · ML',
    line: 'emerald',
    positionClass: 'right-2 top-[74.5%]',
  },
];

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
      className="border-b border-[var(--map-border)] bg-[var(--map-ground)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Identity, Story & Primary Actions */}
          <div className="lg:col-span-5">
            <h1
              className="font-display text-3xl font-extrabold leading-[1.02] tracking-[-0.03em] text-[var(--map-ink)] sm:text-4xl lg:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Dheovan Winata Alvian
            </h1>
            <p className="mt-3 font-sans text-sm font-semibold leading-snug text-[var(--transit-emerald-text)] tabular-nums">
              BINUS University · Fast-Track S1–S2 AI &amp; Software Engineering (2023–2028) ·
              Semester 5
            </p>

            <div className="mt-5 max-w-[65ch] space-y-3 text-base leading-relaxed text-[var(--map-ink-soft)]">
              <p>
                Saya fokus di AI Engineering dan Full-Stack Development. Lima proyek di samping
                berawal dari masalah sehari-hari yang saya temui sendiri — mulai dari cek klaim
                berita, atur jadwal kuliah yang bentrok, sampai menjawab FAQ kampus tanpa mengarang.
              </p>
              <p>
                Di luar proyek, saya memegang sertifikasi AI dari AWS, Alibaba Cloud, dan Microsoft
                Azure serta aktif membangun prototipe tim di empat kompetisi teknologi 2025.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded bg-[var(--transit-emerald-action)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--transit-emerald-action-hover)]"
              >
                <span>Lihat 5 Proyek</span>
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
                className="inline-flex items-center gap-2 rounded border border-[var(--map-border-strong)] bg-[var(--map-surface)] px-4 py-3 text-sm font-semibold text-[var(--map-ink)] transition-colors hover:border-[var(--map-ink)]"
              >
                <span>Kredensial &amp; Kompetisi</span>
              </a>
            </div>

            <p className="mt-6 border-t border-[var(--map-border)] pt-4 font-sans text-sm leading-relaxed text-[var(--map-muted)]">
              Basis di Bekasi. Biasa ngoding ditemani kopi atau Domino&apos;s Pizza via GrabFood,
              dan rutin komuter naik GoRide atau GrabBike keliling Jakarta.
            </p>
          </div>

          {/* Right Column: Interactive Jakarta AI & Software Route Map */}
          <div className="lg:col-span-7">
            <div className="atlas-map-grid relative rounded border border-[var(--map-border)] p-4 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--map-border)] pb-3">
                <span className="font-display text-sm font-bold text-[var(--map-ink)]">
                  Peta Proyek · Pilih stasiun untuk detail
                </span>
                <div className="flex items-center gap-4 font-sans text-xs text-[var(--map-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-4 rounded-xs bg-[var(--transit-emerald)]" />
                    Full-Stack &amp; Field
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-4 rounded-xs bg-[var(--transit-red)]" />
                    AI &amp; ML
                  </span>
                </div>
              </div>

              {/* Desktop / Tablet Schematic Route Diagram */}
              <div className="hidden sm:block">
                <div className="relative aspect-[680/400] w-full">
                  <svg
                    viewBox="0 0 680 400"
                    className="h-full w-full"
                    aria-hidden="true"
                  >
                    {/* Emerald Line: Terminus -> ST-01 -> Interchange (ST-02) -> ST-04 -> ST-05 */}
                    <path
                      d="M 56 114 L 360 114 L 395 149 L 395 276 L 565 276"
                      fill="none"
                      stroke="#008844"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Red Line Trunk: Terminus -> ST-03 */}
                    <path
                      d="M 56 142 L 82 142 L 136 204 L 430 204"
                      fill="none"
                      stroke="#D63329"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Red Line Spur: Trunk -> ST-02 */}
                    <path
                      d="M 320 204 L 360 164 L 360 114"
                      fill="none"
                      stroke="#D63329"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Terminus Capsule */}
                    <rect
                      x="24"
                      y="92"
                      width="32"
                      height="72"
                      rx="16"
                      fill="#008844"
                      stroke="var(--svg-node-stroke)"
                      strokeWidth="5.5"
                    />

                    {[
                      { id: 'ST-01' as StationId, cx: 190, cy: 114, activeFill: '#008844' },
                      { id: 'ST-02' as StationId, cx: 360, cy: 114, activeFill: '#D63329' },
                      { id: 'ST-03' as StationId, cx: 430, cy: 204, activeFill: '#D63329' },
                      { id: 'ST-04' as StationId, cx: 395, cy: 276, activeFill: '#008844' },
                      { id: 'ST-05' as StationId, cx: 565, cy: 276, activeFill: '#008844' },
                    ].map((node) => {
                      const isActive = selectedStationId === node.id;
                      return (
                        <g key={node.id}>
                          {isActive && (
                            <circle
                              cx={node.cx}
                              cy={node.cy}
                              r="15"
                              fill="none"
                              stroke={node.activeFill}
                              strokeWidth="2.5"
                              opacity="0.55"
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

                  {MAP_STATION_PLACEMENTS.map((station) => {
                    const isActive = selectedStationId === station.id;
                    const activeBorder =
                      station.line === 'emerald'
                        ? 'border-[var(--transit-emerald)]'
                        : 'border-[var(--transit-red)]';
                    const hoverBorder =
                      station.line === 'emerald'
                        ? 'group-hover:border-[var(--transit-emerald)]'
                        : 'group-hover:border-[var(--transit-red)]';

                    return (
                      <button
                        key={station.id}
                        type="button"
                        onClick={() => handleStationClick(station.id)}
                        aria-pressed={isActive}
                        aria-label={`Lihat proyek ${station.id} ${station.name}`}
                        className={`group absolute text-left ${station.positionClass}`}
                      >
                        <div
                          className={`rounded border bg-[var(--map-ground)] px-2.5 py-1.5 transition-colors ${hoverBorder} ${
                            isActive ? activeBorder : 'border-[var(--map-border)]'
                          }`}
                        >
                          <div className="font-mono text-xs font-bold tabular-nums text-[var(--map-muted)]">
                            {station.id}
                          </div>
                          <div className="font-display text-sm font-bold leading-tight text-[var(--map-ink)]">
                            {station.name}
                          </div>
                          <div className="mt-0.5 whitespace-nowrap font-sans text-xs text-[var(--map-muted)]">
                            {station.stackLabel}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mobile Vertical Transit Line */}
              <div className="space-y-2.5 sm:hidden">
                {PROJECT_STATIONS.map((station) => {
                  const isActive = selectedStationId === station.id;
                  const activeBorder =
                    station.line === 'emerald'
                      ? 'border-[var(--transit-emerald)] bg-[var(--map-surface)]'
                      : 'border-[var(--transit-red)] bg-[var(--map-surface)]';

                  return (
                    <button
                      key={station.id}
                      type="button"
                      onClick={() => handleStationClick(station.id)}
                      aria-pressed={isActive}
                      className={`flex w-full items-center justify-between rounded border px-3 py-2.5 text-left transition-colors ${
                        isActive
                          ? activeBorder
                          : 'border-[var(--map-border)] bg-[var(--map-ground)]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`h-3.5 w-3.5 shrink-0 rounded-full border-2 border-[var(--svg-node-stroke)] ${
                            station.line === 'emerald'
                              ? 'bg-[var(--transit-emerald)]'
                              : 'bg-[var(--transit-red)]'
                          }`}
                        />
                        <div>
                          <div className="font-mono text-xs font-bold tabular-nums text-[var(--map-muted)]">
                            {station.id}
                          </div>
                          <div className="font-display text-sm font-bold text-[var(--map-ink)]">
                            {station.name}
                          </div>
                        </div>
                      </div>
                      <span className="font-sans text-xs font-medium text-[var(--map-muted)]">
                        {station.stack.slice(0, 2).join(' · ')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroAbout;

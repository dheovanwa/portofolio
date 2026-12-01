import { useState } from 'react';
import {
  PROJECT_STATIONS,
  STATUS_DESCRIPTIONS,
  type ProjectCategory,
  type StationId,
} from '../data/portfolioData';

type FilterTab = 'All' | ProjectCategory;

const FILTER_TABS: FilterTab[] = ['All', 'AI & ML', 'Full-Stack', 'Mobile'];

interface ProjectsProps {
  selectedStationId?: StationId;
  onSelectStation?: (id: StationId) => void;
}

export function Projects({
  selectedStationId = 'ST-01',
  onSelectStation,
}: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All');
  const [localSelectedId, setLocalSelectedId] = useState<StationId>(selectedStationId);

  const currentId = onSelectStation ? selectedStationId : localSelectedId;
  const setCurrentId = (id: StationId) => {
    setLocalSelectedId(id);
    onSelectStation?.(id);
  };

  const handleFilterChange = (tab: FilterTab) => {
    setActiveFilter(tab);
    const nextList =
      tab === 'All'
        ? PROJECT_STATIONS
        : PROJECT_STATIONS.filter((station) => station.categories.includes(tab));
    if (nextList.length > 0) {
      setCurrentId(nextList[0].id);
    }
  };

  const filteredStations =
    activeFilter === 'All'
      ? PROJECT_STATIONS
      : PROJECT_STATIONS.filter((station) => station.categories.includes(activeFilter));

  const activeStation =
    filteredStations.find((s) => s.id === currentId) ??
    filteredStations[0] ??
    PROJECT_STATIONS[0];

  return (
    <section
      id="projects"
      className="border-b border-[#181A1F]/15 bg-[#ECE8DF] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Line Filter */}
        <div className="flex flex-col gap-5 border-b border-[#181A1F]/15 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              className="font-display text-3xl font-extrabold uppercase tracking-[-0.02em] text-[#181A1F] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Shipped Project Stations
            </h2>
            <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[#4A4E57] sm:text-base">
              Lima proyek utama di jalur AI, mobile, dan web full-stack. Pilih stasiun untuk
              meninjau arsitektur, visual, dan status verifikasinya.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-1.5"
            role="tablist"
            aria-label="Filter proyek berdasarkan kategori"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleFilterChange(tab)}
                  className={`rounded border px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'border-[#181A1F] bg-[#181A1F] text-[#F5F3EE]'
                      : 'border-[#181A1F]/20 bg-[#F5F3EE] text-[#181A1F] hover:border-[#181A1F]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Status Legend */}
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-[11px] text-[#4A4E57]">
          {(Object.keys(STATUS_DESCRIPTIONS) as Array<keyof typeof STATUS_DESCRIPTIONS>).map(
            (key) => (
              <span key={key}>
                <strong className="text-[#181A1F]">{key}</strong>: {STATUS_DESCRIPTIONS[key]}
              </span>
            )
          )}
        </div>

        {/* Interactive Station Inspector: Route List + Active Station Dossier */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Station Selector Rail */}
          <div className="lg:col-span-5">
            <div className="divide-y divide-[#181A1F]/15 border border-[#181A1F]/20 bg-[#FAF8F3]">
              {filteredStations.map((station) => {
                const isSelected = activeStation.id === station.id;
                const dotColor =
                  station.line === 'emerald' ? 'bg-[#008844]' : 'bg-[#D63329]';

                return (
                  <button
                    key={station.id}
                    type="button"
                    onClick={() => setCurrentId(station.id)}
                    className={`flex w-full items-start justify-between gap-4 px-4 py-4 text-left transition-colors ${
                      isSelected ? 'bg-[#181A1F] text-[#F5F3EE]' : 'hover:bg-[#F5F3EE]'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full border-2 ${
                          isSelected ? 'border-[#F5F3EE]' : 'border-[#181A1F]'
                        } ${dotColor}`}
                      />
                      <div>
                        <div
                          className={`font-mono text-[11px] font-bold tabular-nums ${
                            isSelected ? 'text-[#D0D4DC]' : 'text-[#4A4E57]'
                          }`}
                        >
                          {station.id} · {station.platform}
                        </div>
                        <div className="mt-0.5 font-display text-lg font-bold tracking-tight">
                          {station.name}
                        </div>
                        <div
                          className={`mt-1 text-xs leading-snug ${
                            isSelected ? 'text-[#E4E7EC]' : 'text-[#4A4E57]'
                          }`}
                        >
                          {station.stack.join(' · ')}
                        </div>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded border px-2 py-0.5 font-mono text-[10px] font-bold tabular-nums ${
                        isSelected
                          ? 'border-[#F5F3EE]/40 text-[#F5F3EE]'
                          : 'border-[#181A1F]/20 text-[#007A3D]'
                      }`}
                    >
                      {station.status}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Station Technical Dossier */}
          <div className="lg:col-span-7">
            <article className="flex h-full flex-col justify-between border border-[#181A1F]/25 bg-[#F5F3EE] p-6 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#181A1F]/15 pb-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={`h-4 w-4 rounded-full border-[3px] border-[#181A1F] ${
                        activeStation.line === 'emerald'
                          ? 'bg-[#008844]'
                          : 'bg-[#D63329]'
                      }`}
                    />
                    <span className="font-mono text-xs font-bold tabular-nums text-[#4A4E57]">
                      {activeStation.id} · {activeStation.platform}
                    </span>
                  </div>
                  <span className="rounded bg-[#007A3D] px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-white">
                    {activeStation.status}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-[#181A1F] sm:text-3xl">
                  {activeStation.name}
                </h3>

                <p className="mt-3 max-w-[65ch] text-base font-medium leading-relaxed text-[#181A1F]">
                  {activeStation.summary}
                </p>

                <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-[#4A4E57]">
                  {activeStation.technicalDetail}
                </p>

                {/* Visual Screenshot Slot */}
                <div
                  role="img"
                  aria-label={`Placeholder screenshot untuk proyek ${activeStation.name}`}
                  className="mt-5 flex min-h-[120px] flex-col items-center justify-center rounded border border-dashed border-[#181A1F]/35 bg-[#FAF8F3] px-4 py-6 text-center"
                >
                  <span className="font-mono text-xs font-bold text-[#181A1F]">
                    {activeStation.screenshotPlaceholder}
                  </span>
                  <span className="mt-1 font-mono text-[11px] text-[#4A4E57]">
                    Tambahkan screenshot antarmuka proyek di folder public/
                  </span>
                </div>

                <div className="mt-6 border-t border-[#181A1F]/12 pt-5">
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#181A1F]">
                    Technical Architecture Notes
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {activeStation.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#2D3138]"
                      >
                        <svg
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-[#007A3D]"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          aria-hidden="true"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Proof & Verification Placeholders */}
                <div className="mt-6 rounded border border-[#181A1F]/20 bg-[#FAF8F3] p-4 font-mono text-xs">
                  <div className="font-bold uppercase tracking-wider text-[#181A1F]">
                    Verification &amp; Proof
                  </div>
                  <dl className="mt-2.5 space-y-1.5 text-[#2D3138]">
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                      <dt className="font-bold text-[#4A4E57]">Live Demo:</dt>
                      <dd>{activeStation.demoPlaceholder}</dd>
                    </div>
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                      <dt className="font-bold text-[#4A4E57]">Repository:</dt>
                      <dd>{activeStation.repoPlaceholder}</dd>
                    </div>
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                      <dt className="font-bold text-[#4A4E57]">Metrics:</dt>
                      <dd>{activeStation.metricsPlaceholder}</dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-2 border-t border-[#181A1F]/15 pt-5">
                {activeStation.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[#181A1F]/25 bg-[#FAF8F3] px-3 py-1 font-mono text-xs font-semibold text-[#181A1F]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </div>

        {/* Full-Scan Timetable Ledger (All Filtered Projects Visible Together) */}
        <div className="mt-8 border border-[#181A1F]/20 bg-[#FAF8F3]">
          <div className="border-b border-[#181A1F]/15 bg-[#181A1F] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#F5F3EE]">
            ALL STATIONS TIMETABLE ({filteredStations.length})
          </div>
          <div className="divide-y divide-[#181A1F]/12">
            {filteredStations.map((station) => (
              <div
                key={station.id}
                className="grid grid-cols-1 gap-3 px-4 py-4 md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-3">
                  <div className="font-mono text-[11px] font-bold tabular-nums text-[#4A4E57]">
                    {station.id} · {station.platform} · {station.status}
                  </div>
                  <div className="font-display text-base font-bold text-[#181A1F]">
                    {station.name}
                  </div>
                </div>
                <div className="text-sm leading-relaxed text-[#2D3138] md:col-span-5">
                  {station.summary}
                </div>
                <div className="flex flex-wrap gap-1.5 md:col-span-4 md:justify-end">
                  {station.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[#181A1F]/20 bg-[#F5F3EE] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#181A1F]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;

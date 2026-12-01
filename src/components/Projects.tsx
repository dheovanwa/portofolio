import { useState } from 'react';
import {
  PROJECT_STATIONS,
  STATUS_DESCRIPTIONS,
  type ProjectCategory,
  type StationId,
} from '../data/portfolioData';
import { Reveal } from './Reveal';
import type { PortfolioTheme } from './ThemeSwitch';

type FilterTab = 'All' | ProjectCategory;

const FILTER_TABS: FilterTab[] = ['All', 'AI & ML', 'Full-Stack', 'Mobile'];

interface ProjectsProps {
  selectedStationId?: StationId;
  onSelectStation?: (id: StationId) => void;
  theme?: PortfolioTheme;
}

export function Projects({
  selectedStationId = 'ST-01',
  onSelectStation,
  theme = 'station',
}: ProjectsProps) {
  const isTv = theme === 'tv';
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
      className={
        isTv
          ? 'zzz-stripes-dark relative overflow-hidden py-16 text-[#F4F4F5] sm:py-20'
          : 'border-b border-[#181A1F]/15 bg-[#ECE8DF] py-14 sm:py-20'
      }
    >
      {isTv && <div className="zzz-filmstrip absolute inset-x-0 top-0" aria-hidden="true" />}

      <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${isTv ? 'pt-4' : ''}`}>
        {/* Header + Line Filter */}
        <div
          className={`flex flex-col gap-5 pb-6 sm:flex-row sm:items-end sm:justify-between ${
            isTv ? 'border-b border-white/10' : 'border-b border-[#181A1F]/15'
          }`}
        >
          <div className="flex items-center gap-4">
            {isTv && (
              <div className="-skew-x-12 rounded-xl bg-[#D8FA00] px-5 py-2.5 text-[#000000]">
                <span className="inline-block skew-x-12 font-display text-4xl leading-none tabular-nums">
                  02
                </span>
              </div>
            )}
            <div>
              <h2
                className={`font-display uppercase tracking-[-0.02em] ${
                  isTv
                    ? 'text-3xl text-[#FFFFFF] sm:text-5xl'
                    : 'text-3xl font-extrabold text-[#181A1F] sm:text-4xl'
                }`}
                style={{ textWrap: 'balance' }}
              >
                Shipped Project Stations
              </h2>
              <p
                className={`mt-2 max-w-[65ch] text-sm leading-relaxed sm:text-base ${
                  isTv ? 'text-[#D4D4D8]' : 'text-[#4A4E57]'
                }`}
              >
                Lima proyek utama di jalur AI, mobile, dan web full-stack. Pilih stasiun untuk
                meninjau arsitektur, visual, dan status verifikasinya.
              </p>
            </div>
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
                  className={
                    isTv
                      ? `rounded-full px-4 py-1.5 font-sans text-xs font-bold uppercase tracking-wider transition-colors ${
                          isSelected
                            ? 'bg-[#D8FA00] text-[#000000]'
                            : 'border border-white/20 bg-[#1B1C20] text-[#F4F4F5] hover:border-[#D8FA00]'
                        }`
                      : `rounded border px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors ${
                          isSelected
                            ? 'border-[#181A1F] bg-[#181A1F] text-[#F5F3EE]'
                            : 'border-[#181A1F]/20 bg-[#F5F3EE] text-[#181A1F] hover:border-[#181A1F]'
                        }`
                  }
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Status Legend */}
        <div
          className={`mt-4 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-[11px] ${
            isTv ? 'text-[#D4D4D8]' : 'text-[#4A4E57]'
          }`}
        >
          {(Object.keys(STATUS_DESCRIPTIONS) as Array<keyof typeof STATUS_DESCRIPTIONS>).map(
            (key) => (
              <span key={key}>
                <strong className={isTv ? 'text-[#D8FA00]' : 'text-[#181A1F]'}>{key}</strong>:{' '}
                {STATUS_DESCRIPTIONS[key]}
              </span>
            )
          )}
        </div>

        {/* Interactive Station Inspector */}
        <Reveal delayMs={70}>
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Station Selector Rail */}
          <div className="lg:col-span-5">
            <div
              className={
                isTv
                  ? 'space-y-2.5'
                  : 'divide-y divide-[#181A1F]/15 border border-[#181A1F]/20 bg-[#FAF8F3]'
              }
            >
              {filteredStations.map((station) => {
                const isSelected = activeStation.id === station.id;
                const dotColor =
                  station.line === 'emerald' ? 'bg-[#008844]' : 'bg-[#D63329]';

                return (
                  <button
                    key={station.id}
                    type="button"
                    onClick={() => setCurrentId(station.id)}
                    className={
                      isTv
                        ? `flex w-full items-start justify-between gap-4 rounded-2xl border-2 px-4 py-4 text-left transition-all ${
                            isSelected
                              ? 'border-[#D8FA00] bg-[#D8FA00] text-[#000000]'
                              : 'border-white/15 bg-[#1B1C20] text-[#F4F4F5] hover:border-[#D8FA00]/70'
                          }`
                        : `flex w-full items-start justify-between gap-4 px-4 py-4 text-left transition-colors ${
                            isSelected ? 'bg-[#181A1F] text-[#F5F3EE]' : 'hover:bg-[#F5F3EE]'
                          }`
                    }
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full border-2 ${
                          isTv
                            ? isSelected
                              ? 'border-[#000000] bg-[#000000]'
                              : 'border-[#D8FA00] bg-[#D8FA00]'
                            : `${isSelected ? 'border-[#F5F3EE]' : 'border-[#181A1F]'} ${dotColor}`
                        }`}
                      />
                      <div>
                        <div
                          className={`font-mono text-[11px] font-bold tabular-nums ${
                            isTv
                              ? isSelected
                                ? 'text-[#18181B]'
                                : 'text-[#D8FA00]'
                              : isSelected
                                ? 'text-[#D0D4DC]'
                                : 'text-[#4A4E57]'
                          }`}
                        >
                          {station.id} · {station.platform}
                        </div>
                        <div className="mt-0.5 font-display text-lg font-bold tracking-tight">
                          {station.name}
                        </div>
                        <div
                          className={`mt-1 text-xs leading-snug ${
                            isTv
                              ? isSelected
                                ? 'text-[#18181B]'
                                : 'text-[#D4D4D8]'
                              : isSelected
                                ? 'text-[#E4E7EC]'
                                : 'text-[#4A4E57]'
                          }`}
                        >
                          {station.stack.join(' · ')}
                        </div>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded px-2 py-0.5 font-mono text-[10px] font-bold tabular-nums ${
                        isTv
                          ? isSelected
                            ? 'bg-[#000000] text-[#FFFFFF]'
                            : 'bg-white/10 text-[#D8FA00]'
                          : `border ${
                              isSelected
                                ? 'border-[#F5F3EE]/40 text-[#F5F3EE]'
                                : 'border-[#181A1F]/20 text-[#007A3D]'
                            }`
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
            <article
              className={
                isTv
                  ? 'flex h-full flex-col justify-between rounded-[28px] border-2 border-[#D8FA00] bg-[#FFFFFF] p-6 text-[#111111] sm:p-8'
                  : 'flex h-full flex-col justify-between border border-[#181A1F]/25 bg-[#F5F3EE] p-6 sm:p-8'
              }
            >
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
                  <span
                    className={`rounded px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider ${
                      isTv
                        ? 'rounded-full bg-[#111111] text-[#D8FA00]'
                        : 'bg-[#007A3D] text-white'
                    }`}
                  >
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
                  className={`mt-5 flex min-h-[120px] flex-col items-center justify-center border border-dashed px-4 py-6 text-center ${
                    isTv
                      ? 'rounded-2xl border-[#111111]/35 bg-[#EFEFEF]'
                      : 'rounded border-[#181A1F]/35 bg-[#FAF8F3]'
                  }`}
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
                <div
                  className={`mt-6 border p-4 font-mono text-xs ${
                    isTv
                      ? 'rounded-2xl border-[#111111]/20 bg-[#EFEFEF]'
                      : 'rounded border-[#181A1F]/20 bg-[#FAF8F3]'
                  }`}
                >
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
                    className={
                      isTv
                        ? 'rounded-full bg-[#111111] px-3.5 py-1 font-mono text-xs font-bold text-[#D8FA00]'
                        : 'rounded border border-[#181A1F]/25 bg-[#FAF8F3] px-3 py-1 font-mono text-xs font-semibold text-[#181A1F]'
                    }
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </div>
        </Reveal>

        {/* Full-Scan Timetable Ledger */}
        <Reveal delayMs={140}>
        <div
          className={
            isTv
              ? 'mt-8 overflow-hidden rounded-2xl border border-white/15 bg-[#1B1C20]'
              : 'mt-8 border border-[#181A1F]/20 bg-[#FAF8F3]'
          }
        >
          <div
            className={`px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider ${
              isTv
                ? 'border-b border-white/15 bg-[#0B0B0D] text-[#D8FA00]'
                : 'border-b border-[#181A1F]/15 bg-[#181A1F] text-[#F5F3EE]'
            }`}
          >
            ALL STATIONS TIMETABLE ({filteredStations.length})
          </div>
          <div className={isTv ? 'divide-y divide-white/10' : 'divide-y divide-[#181A1F]/12'}>
            {filteredStations.map((station) => (
              <div
                key={station.id}
                className="grid grid-cols-1 gap-3 px-4 py-4 md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-3">
                  <div
                    className={`font-mono text-[11px] font-bold tabular-nums ${
                      isTv ? 'text-[#D8FA00]' : 'text-[#4A4E57]'
                    }`}
                  >
                    {station.id} · {station.platform} · {station.status}
                  </div>
                  <div
                    className={`font-display text-base font-bold ${
                      isTv ? 'text-[#FFFFFF]' : 'text-[#181A1F]'
                    }`}
                  >
                    {station.name}
                  </div>
                </div>
                <div
                  className={`text-sm leading-relaxed md:col-span-5 ${
                    isTv ? 'text-[#D4D4D8]' : 'text-[#2D3138]'
                  }`}
                >
                  {station.summary}
                </div>
                <div className="flex flex-wrap gap-1.5 md:col-span-4 md:justify-end">
                  {station.stack.map((tech) => (
                    <span
                      key={tech}
                      className={
                        isTv
                          ? 'rounded-full border border-white/20 bg-[#0B0B0D] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#F4F4F5]'
                          : 'rounded border border-[#181A1F]/20 bg-[#F5F3EE] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#181A1F]'
                      }
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Projects;

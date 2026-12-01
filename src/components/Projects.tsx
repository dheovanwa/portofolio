import { useEffect, useRef, useState } from 'react';
import {
  PROJECT_STATIONS,
  STATUS_DESCRIPTIONS,
  type ProjectCategory,
  type StationId,
} from '../data/portfolioData';
import { Reveal } from './Reveal';

type FilterTab = 'All' | ProjectCategory;

const FILTER_TABS: FilterTab[] = ['All', 'AI & ML', 'Full-Stack', 'Mobile'];

interface ProjectsProps {
  selectedStationId?: StationId;
  onSelectStation?: (id: StationId) => void;
}

interface TrackPoint {
  x: number;
  y: number;
}

const STATION_TRACK_POINTS: TrackPoint[] = [
  { x: 56, y: 84 }, // ST-01 NoFake
  { x: 185, y: 84 }, // ST-02 DeepPlan
  { x: 320, y: 42 }, // ST-03 BINUS Support Chatbot
  { x: 455, y: 114 }, // ST-04 Serenity
  { x: 584, y: 114 }, // ST-05 PreFarm
];

function interpolateTrackPoint(points: TrackPoint[], t: number): TrackPoint {
  if (points.length === 0) return { x: 0, y: 0 };
  if (points.length === 1) return points[0];
  const clamped = Math.max(0, Math.min(1, t));
  const scaled = clamped * (points.length - 1);
  const idx = Math.min(points.length - 2, Math.floor(scaled));
  const localT = scaled - idx;
  const a = points[idx];
  const b = points[idx + 1];
  return {
    x: a.x + (b.x - a.x) * localT,
    y: a.y + (b.y - a.y) * localT,
  };
}

function buildActivePolyline(points: TrackPoint[], t: number): string {
  if (points.length === 0) return '';
  const clamped = Math.max(0, Math.min(1, t));
  const scaled = clamped * (points.length - 1);
  const idx = Math.min(points.length - 2, Math.floor(scaled));
  const head = interpolateTrackPoint(points, clamped);
  const visited = points.slice(0, idx + 1);
  return [...visited, head].map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
}

export function Projects({
  selectedStationId = 'ST-01',
  onSelectStation,
}: ProjectsProps) {
  const trackWrapperRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All');
  const [localSelectedId, setLocalSelectedId] = useState<StationId>(selectedStationId);
  const [trainProgress, setTrainProgress] = useState<number>(0);
  const [isDesktopScrollTrack, setIsDesktopScrollTrack] = useState<boolean>(false);

  const currentId = onSelectStation ? selectedStationId : localSelectedId;
  const setCurrentId = (id: StationId) => {
    setLocalSelectedId(id);
    onSelectStation?.(id);
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktopQuery = window.matchMedia('(min-width: 1024px)');

    const update = () => {
      setIsDesktopScrollTrack(!motionQuery.matches && desktopQuery.matches);
    };
    update();
    motionQuery.addEventListener('change', update);
    desktopQuery.addEventListener('change', update);
    return () => {
      motionQuery.removeEventListener('change', update);
      desktopQuery.removeEventListener('change', update);
    };
  }, []);

  const targetProgressRef = useRef<number>(0);
  const currentProgressRef = useRef<number>(0);

  useEffect(() => {
    if (!isDesktopScrollTrack || activeFilter !== 'All') return;

    let rafId = 0;

    const computeTarget = () => {
      const wrapper = trackWrapperRef.current;
      if (!wrapper) return;
      const rect = wrapper.getBoundingClientRect();
      const headerHeight = 57;
      const scrollable = wrapper.offsetHeight - window.innerHeight + headerHeight;
      if (scrollable <= 0) return;

      const traveled = headerHeight - rect.top;
      const clamped = Math.max(0, Math.min(1, traveled / scrollable));
      targetProgressRef.current = clamped;
    };

    const tick = () => {
      const target = targetProgressRef.current;
      const current = currentProgressRef.current;
      const diff = target - current;

      if (Math.abs(diff) < 0.0005) {
        currentProgressRef.current = target;
        setTrainProgress(target);
        rafId = 0;
        return;
      }

      const next = current + diff * 0.14;
      currentProgressRef.current = next;
      setTrainProgress(next);

      const stationIdx = Math.min(
        PROJECT_STATIONS.length - 1,
        Math.round(next * (PROJECT_STATIONS.length - 1))
      );
      const nextStation = PROJECT_STATIONS[stationIdx];
      if (nextStation) {
        setLocalSelectedId(nextStation.id);
        onSelectStation?.(nextStation.id);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const onScrollOrResize = () => {
      computeTarget();
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    computeTarget();
    currentProgressRef.current = targetProgressRef.current;
    setTrainProgress(targetProgressRef.current);

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [isDesktopScrollTrack, activeFilter, onSelectStation]);

  const handleFilterChange = (tab: FilterTab) => {
    setActiveFilter(tab);
    const nextList =
      tab === 'All'
        ? PROJECT_STATIONS
        : PROJECT_STATIONS.filter((station) => station.categories.includes(tab));
    if (nextList.length > 0) {
      setCurrentId(nextList[0].id);
      const idx = PROJECT_STATIONS.findIndex((s) => s.id === nextList[0].id);
      if (idx >= 0) {
        setTrainProgress(idx / (PROJECT_STATIONS.length - 1));
      }
    }
  };

  const handleStationSelect = (id: StationId) => {
    setCurrentId(id);
    const idx = PROJECT_STATIONS.findIndex((s) => s.id === id);
    if (idx >= 0) {
      const targetProgress = idx / (PROJECT_STATIONS.length - 1);
      setTrainProgress(targetProgress);

      if (isDesktopScrollTrack && activeFilter === 'All' && trackWrapperRef.current) {
        const wrapper = trackWrapperRef.current;
        const headerHeight = 57;
        const scrollable = wrapper.offsetHeight - window.innerHeight + headerHeight;
        if (scrollable > 0) {
          const wrapperDocTop = wrapper.getBoundingClientRect().top + window.scrollY;
          const targetScrollY = wrapperDocTop - headerHeight + targetProgress * scrollable;
          window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
        }
      }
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

  const activeIndex = PROJECT_STATIONS.findIndex((s) => s.id === activeStation.id);
  const effectiveProgress =
    isDesktopScrollTrack && activeFilter === 'All'
      ? trainProgress
      : Math.max(0, activeIndex) / (PROJECT_STATIONS.length - 1);

  const trainPos = interpolateTrackPoint(STATION_TRACK_POINTS, effectiveProgress);
  const activePolyline = buildActivePolyline(STATION_TRACK_POINTS, effectiveProgress);

  return (
    <section
      id="projects"
      className="relative z-20 border-b border-[#181A1F]/15 bg-[#ECE8DF] py-14 sm:py-16"
    >
      <div
        ref={trackWrapperRef}
        className={isDesktopScrollTrack && activeFilter === 'All' ? 'lg:min-h-[280vh]' : ''}
      >
        <div
          className={
            isDesktopScrollTrack && activeFilter === 'All'
              ? 'lg:sticky lg:top-[57px] lg:py-4'
              : ''
          }
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Header + Line Filter */}
            <div className="flex flex-col gap-4 border-b border-[#181A1F]/15 pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2
                  className="font-display text-3xl font-extrabold uppercase tracking-[-0.02em] text-[#181A1F] sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  Shipped Project Stations
                </h2>
                <p className="mt-1 max-w-[65ch] text-sm leading-relaxed text-[#4A4E57]">
                  Scroll untuk menggerakkan kereta melintasi stasiun ST-01 sampai ST-05 secara
                  live, atau klik langsung stasiun di jalur.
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

            {/* Live Moving Train Track SVG */}
            <div className="mt-4 rounded border border-[#181A1F]/20 bg-[#FAF8F3] px-4 py-3">
              <div className="mb-1 flex items-center justify-between font-mono text-[11px]">
                <span className="font-bold text-[#007A3D]">
                  LIVE ROUTE · {activeStation.id} {activeStation.name.toUpperCase()}
                </span>
                <span className="text-[#4A4E57]">
                  {Math.round(effectiveProgress * 100)}% ROUTE PROGRESS
                </span>
              </div>

              <svg
                viewBox="0 0 640 144"
                className="h-24 w-full sm:h-28"
                role="img"
                aria-label={`Jalur kereta live menuju stasiun ${activeStation.id} ${activeStation.name}`}
              >
                <polyline
                  points={STATION_TRACK_POINTS.map((p) => `${p.x},${p.y}`).join(' ')}
                  fill="none"
                  stroke="#9C988E"
                  strokeOpacity="0.45"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                <polyline
                  points={activePolyline}
                  fill="none"
                  stroke="#008844"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {PROJECT_STATIONS.map((station, idx) => {
                  const pt = STATION_TRACK_POINTS[idx];
                  const stationThreshold = idx / (PROJECT_STATIONS.length - 1);
                  const isPassed = effectiveProgress >= stationThreshold - 0.04;
                  const isCurrent = activeStation.id === station.id;
                  const labelY = idx === 2 ? pt.y - 16 : pt.y + 24;

                  return (
                    <g
                      key={station.id}
                      onClick={() => handleStationSelect(station.id)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isCurrent ? 10 : 7.5}
                        fill={isPassed ? '#008844' : '#F5F3EE'}
                        stroke="#181A1F"
                        strokeWidth="3"
                      />
                      <text
                        x={pt.x}
                        y={labelY}
                        textAnchor="middle"
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="11"
                        fontWeight="700"
                        fill={isCurrent ? '#008844' : '#6B7280'}
                      >
                        {station.id}
                      </text>
                    </g>
                  );
                })}

                <g transform={`translate(${trainPos.x}, ${trainPos.y})`}>
                  <rect
                    x="-16"
                    y="-10"
                    width="32"
                    height="20"
                    rx="6"
                    fill="#D63329"
                    stroke="#181A1F"
                    strokeWidth="2.5"
                  />
                  <circle cx="8" cy="0" r="3" fill="#FFFFFF" />
                  <rect x="-11" y="-4" width="12" height="8" rx="2" fill="#F5F3EE" />
                </g>
              </svg>
            </div>

            {/* Interactive Station Inspector */}
            <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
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
                        onClick={() => handleStationSelect(station.id)}
                        className={`flex w-full items-start justify-between gap-4 px-4 py-3 text-left transition-colors ${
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
                            <div className="mt-0.5 font-display text-base font-bold tracking-tight">
                              {station.name}
                            </div>
                            <div
                              className={`mt-0.5 text-xs leading-snug ${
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

                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px] text-[#4A4E57]">
                  {(
                    Object.keys(STATUS_DESCRIPTIONS) as Array<keyof typeof STATUS_DESCRIPTIONS>
                  ).map((key) => (
                    <span key={key}>
                      <strong className="text-[#181A1F]">{key}</strong>: {STATUS_DESCRIPTIONS[key]}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7">
                <article
                  key={activeStation.id}
                  className="station-dossier-enter flex h-full flex-col justify-between border border-[#181A1F]/25 bg-[#F5F3EE] p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#181A1F]/15 pb-3">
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

                    <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-[#181A1F] sm:text-3xl">
                      {activeStation.name}
                    </h3>

                    <p className="mt-2 max-w-[65ch] text-sm font-medium leading-relaxed text-[#181A1F] sm:text-base">
                      {activeStation.summary}
                    </p>

                    <p className="mt-2 max-w-[65ch] text-xs leading-relaxed text-[#4A4E57] sm:text-sm">
                      {activeStation.technicalDetail}
                    </p>

                    <div
                      role="img"
                      aria-label={`Placeholder screenshot untuk proyek ${activeStation.name}`}
                      className="mt-4 flex min-h-[88px] flex-col items-center justify-center rounded border border-dashed border-[#181A1F]/35 bg-[#FAF8F3] px-4 py-4 text-center"
                    >
                      <span className="font-mono text-xs font-bold text-[#181A1F]">
                        {activeStation.screenshotPlaceholder}
                      </span>
                      <span className="mt-0.5 font-mono text-[11px] text-[#4A4E57]">
                        Tambahkan screenshot antarmuka proyek di folder public/
                      </span>
                    </div>

                    <div className="mt-4 border-t border-[#181A1F]/12 pt-4">
                      <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#181A1F]">
                        Technical Architecture Notes
                      </h4>
                      <ul className="mt-2 space-y-1.5">
                        {activeStation.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[#2D3138] sm:text-sm"
                          >
                            <svg
                              className="mt-1 h-3.5 w-3.5 shrink-0 text-[#007A3D]"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              aria-hidden="true"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4 rounded border border-[#181A1F]/20 bg-[#FAF8F3] p-3.5 font-mono text-[11px]">
                      <div className="font-bold uppercase tracking-wider text-[#181A1F]">
                        Verification &amp; Proof
                      </div>
                      <dl className="mt-1.5 space-y-1 text-[#2D3138]">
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

                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#181A1F]/15 pt-4">
                    {activeStation.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#181A1F]/25 bg-[#FAF8F3] px-3 py-0.5 font-mono text-xs font-semibold text-[#181A1F]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Scan Timetable Ledger below the live train track */}
      <div className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal delayMs={70}>
          <div className="border border-[#181A1F]/20 bg-[#FAF8F3]">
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
        </Reveal>
      </div>
    </section>
  );
}

export default Projects;

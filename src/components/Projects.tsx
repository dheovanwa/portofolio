import { useEffect, useRef, useState } from 'react';
import {
  isRealContent,
  PROJECT_STATIONS,
  type ProjectCategory,
  type StationId,
} from '../data/portfolioData';

type FilterOption = 'Semua' | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = ['Semua', 'AI & ML', 'Full-Stack', 'Mobile'];

export interface StationNavigationRequest {
  id: StationId;
  nonce: number;
}

interface ProjectsProps {
  selectedStationId?: StationId;
  onSelectStation?: (id: StationId) => void;
  navigationRequest?: StationNavigationRequest | null;
}

export function Projects({
  selectedStationId = 'ST-01',
  onSelectStation,
  navigationRequest = null,
}: ProjectsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeFilter, setActiveFilter] = useState<FilterOption>('Semua');
  const [localSelectedId, setLocalSelectedId] = useState<StationId>(selectedStationId);
  const handledNonceRef = useRef<number>(0);

  const currentId = onSelectStation ? selectedStationId : localSelectedId;

  useEffect(() => {
    if (!navigationRequest || navigationRequest.nonce === handledNonceRef.current) return;
    handledNonceRef.current = navigationRequest.nonce;

    setLocalSelectedId(navigationRequest.id);
    if (activeFilter !== 'Semua') {
      setActiveFilter('Semua');
    }

    const sectionEl = sectionRef.current;
    if (sectionEl) {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      sectionEl.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  }, [navigationRequest, activeFilter]);

  const handleFilterChange = (filter: FilterOption) => {
    setActiveFilter(filter);
    const nextList =
      filter === 'Semua'
        ? PROJECT_STATIONS
        : PROJECT_STATIONS.filter((station) => station.categories.includes(filter));
    if (nextList.length > 0 && !nextList.some((s) => s.id === currentId)) {
      const firstId = nextList[0].id;
      setLocalSelectedId(firstId);
      onSelectStation?.(firstId);
    }
  };

  const handleStationSelect = (id: StationId) => {
    setLocalSelectedId(id);
    onSelectStation?.(id);
  };

  const filteredStations =
    activeFilter === 'Semua'
      ? PROJECT_STATIONS
      : PROJECT_STATIONS.filter((station) => station.categories.includes(activeFilter));

  const activeStation =
    filteredStations.find((s) => s.id === currentId) ??
    filteredStations[0] ??
    PROJECT_STATIONS[0];

  const hasDemo = isRealContent(activeStation.demoUrl);
  const hasRepo = isRealContent(activeStation.repoUrl);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="border-b border-[var(--map-border)] bg-[var(--map-surface)] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Category Filter */}
        <div className="flex flex-col gap-4 border-b border-[var(--map-border)] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              className="font-display text-2xl font-extrabold tracking-[-0.02em] text-[var(--map-ink)] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Proyek yang Saya Bangun
            </h2>
            <p className="mt-1.5 max-w-[65ch] text-sm leading-relaxed text-[var(--map-muted)]">
              Pilih proyek di daftar kiri atau saring berdasarkan bidang untuk melihat latar
              belakang dan detail teknisnya.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-1.5"
            role="group"
            aria-label="Filter proyek berdasarkan kategori"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleFilterChange(option)}
                  className={`rounded border px-3.5 py-2 font-sans text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'border-[var(--map-ink-btn)] bg-[var(--map-ink-btn)] text-[var(--map-ink-btn-text)]'
                      : 'border-[var(--map-border-strong)] bg-[var(--map-ground)] text-[var(--map-ink)] hover:border-[var(--map-ink)]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Station Inspector */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="divide-y divide-[var(--map-border)] overflow-hidden rounded border border-[var(--map-border)] bg-[var(--map-card)]">
              {filteredStations.map((station) => {
                const isSelected = activeStation.id === station.id;
                const dotColor =
                  station.line === 'emerald'
                    ? 'bg-[var(--transit-emerald)]'
                    : 'bg-[var(--transit-red)]';

                return (
                  <button
                    key={station.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleStationSelect(station.id)}
                    className={`flex w-full items-start gap-3 px-4 py-4 text-left transition-colors ${
                      isSelected
                        ? 'bg-[var(--map-ink-btn)] text-[var(--map-ink-btn-text)]'
                        : 'hover:bg-[var(--map-ground)]'
                    }`}
                  >
                    <span
                      className={`mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full border-2 ${
                        isSelected
                          ? 'border-[var(--map-ink-btn-text)]'
                          : 'border-[var(--svg-node-stroke)]'
                      } ${dotColor}`}
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <div
                        className={`text-xs ${
                          isSelected ? 'opacity-80' : 'text-[var(--map-muted)]'
                        }`}
                      >
                        <span className="font-mono font-semibold tabular-nums">{station.id}</span>
                        <span className="font-sans"> · {station.platform}</span>
                      </div>
                      <div className="mt-0.5 font-display text-base font-bold tracking-tight">
                        {station.name}
                      </div>
                      <div
                        className={`mt-0.5 text-xs leading-snug ${
                          isSelected ? 'opacity-90' : 'text-[var(--map-muted)]'
                        }`}
                      >
                        {station.stack.join(' · ')}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <article
              key={activeStation.id}
              className="station-dossier-enter flex h-full flex-col justify-between rounded border border-[var(--map-border-strong)] bg-[var(--map-ground)] p-6 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--map-border)] pb-3.5">
                  <div className="flex items-center gap-3">
                    <span
                      className={`h-4 w-4 rounded-full border-[3px] border-[var(--svg-node-stroke)] ${
                        activeStation.line === 'emerald'
                          ? 'bg-[var(--transit-emerald)]'
                          : 'bg-[var(--transit-red)]'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs font-bold tabular-nums text-[var(--map-muted)]">
                      {activeStation.id}
                    </span>
                  </div>
                  <span className="rounded border border-[var(--map-border)] bg-[var(--map-card)] px-2.5 py-0.5 font-sans text-xs font-medium text-[var(--map-muted)]">
                    {activeStation.platform}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-[var(--map-ink)] sm:text-3xl">
                  {activeStation.name}
                </h3>

                <dl className="mt-5 space-y-4">
                  <div>
                    <dt className="font-sans text-xs font-semibold text-[var(--transit-emerald-text)]">
                      Masalah
                    </dt>
                    <dd className="mt-1 max-w-[65ch] text-sm leading-relaxed text-[var(--map-ink-soft)] sm:text-base">
                      {activeStation.story.problem}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-sans text-xs font-semibold text-[var(--transit-emerald-text)]">
                      Yang saya bikin
                    </dt>
                    <dd className="mt-1 max-w-[65ch] text-sm leading-relaxed text-[var(--map-ink-soft)] sm:text-base">
                      {activeStation.story.built}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-sans text-xs font-semibold text-[var(--transit-emerald-text)]">
                      Hasilnya
                    </dt>
                    <dd className="mt-1 max-w-[65ch] text-sm leading-relaxed text-[var(--map-ink)] sm:text-base">
                      {activeStation.story.outcome}
                    </dd>
                  </div>
                </dl>

                {/* Engineering Highlights */}
                <div className="mt-6 border-t border-[var(--map-border)] pt-4">
                  <div className="font-sans text-xs font-semibold text-[var(--map-ink)]">
                    Poin Teknis
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-[var(--map-ink-soft)]">
                    {activeStation.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--transit-emerald-text)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {(hasDemo || hasRepo) && (
                    <div className="mt-4 flex flex-wrap gap-4 pt-2 text-xs">
                      {hasDemo && (
                        <a
                          href={activeStation.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono font-semibold text-[var(--transit-emerald-text)] hover:underline"
                        >
                          Demo Langsung ↗
                        </a>
                      )}
                      {hasRepo && (
                        <a
                          href={activeStation.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono font-semibold text-[var(--transit-emerald-text)] hover:underline"
                        >
                          Repositori ↗
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[var(--map-border)] pt-4">
                {activeStation.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[var(--map-border)] bg-[var(--map-card)] px-3 py-1 font-mono text-xs font-medium text-[var(--map-ink)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;

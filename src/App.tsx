import { useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { HeroAbout } from './components/HeroAbout';
import { Projects, type StationNavigationRequest } from './components/Projects';
import { ExperienceSkills } from './components/ExperienceSkills';
import { ContactTerminus } from './components/ContactTerminus';
import { SpaceshipSection } from './components/SpaceshipSection';
import { isStationId, type StationId } from './data/portfolioData';

interface NavLink {
  num: string;
  label: string;
  href: string;
}

const NAV_LINKS: NavLink[] = [
  { num: '01', label: 'DOSSIER', href: '#about' },
  { num: '02', label: 'STATIONS (5)', href: '#projects' },
  { num: '03', label: 'CREDENTIALS', href: '#credentials' },
  { num: '04', label: '2025 TRACK', href: '#competitions' },
  { num: '05', label: 'CONTACT', href: '#contact' },
];

function getInitialColorMode(): 'light' | 'dark' {
  if (
    typeof document !== 'undefined' &&
    document.documentElement.dataset.colorMode === 'dark'
  ) {
    return 'dark';
  }
  return 'light';
}

function getInitialStationFromUrl(): { id: StationId; fromUrl: boolean } {
  if (typeof window === 'undefined') {
    return { id: 'ST-01', fromUrl: false };
  }
  const param = new URLSearchParams(window.location.search).get('station');
  if (isStationId(param)) {
    return { id: param, fromUrl: true };
  }
  return { id: 'ST-01', fromUrl: false };
}

function applyColorModeToDocument(nextColorMode: 'light' | 'dark') {
  document.documentElement.dataset.colorMode = nextColorMode;
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute('content', nextColorMode === 'dark' ? 'dark' : 'light');
  }
  try {
    localStorage.setItem('portfolio-color-mode', nextColorMode);
  } catch {
    // Ignore storage failures when site data is restricted
  }
}

export function App() {
  const [initialStation] = useState(getInitialStationFromUrl);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedStationId, setSelectedStationId] = useState<StationId>(initialStation.id);
  const [stationNavigationRequest, setStationNavigationRequest] =
    useState<StationNavigationRequest | null>(
      initialStation.fromUrl ? { id: initialStation.id, nonce: 1 } : null
    );
  const [colorMode, setColorMode] = useState<'light' | 'dark'>(getInitialColorMode);
  const isDark = colorMode === 'dark';

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === 'portfolio-color-mode') {
        const nextMode = event.newValue === 'dark' ? 'dark' : 'light';
        applyColorModeToDocument(nextMode);
        setColorMode(nextMode);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const syncStationUrl = useCallback((id: StationId) => {
    if (typeof window === 'undefined') return;
    window.history.replaceState(null, '', '?station=' + id + window.location.hash);
  }, []);

  const handleStationScrollSync = useCallback((id: StationId) => {
    setSelectedStationId(id);
  }, []);

  const handleUserStationSelect = useCallback(
    (id: StationId, options?: { scrollToProjects?: boolean }) => {
      setSelectedStationId(id);
      syncStationUrl(id);
      if (options?.scrollToProjects) {
        setStationNavigationRequest((prev) => ({
          id,
          nonce: (prev?.nonce ?? 0) + 1,
        }));
      }
    },
    [syncStationUrl]
  );

  const handleHeroStationSelect = useCallback(
    (id: StationId) => {
      handleUserStationSelect(id, { scrollToProjects: true });
    },
    [handleUserStationSelect]
  );

  const handleProjectsStationClick = useCallback(
    (id: StationId) => {
      handleUserStationSelect(id, { scrollToProjects: false });
    },
    [handleUserStationSelect]
  );

  const handleToggleColorMode = () => {
    const nextMode: 'light' | 'dark' = isDark ? 'light' : 'dark';
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };
    const update = () => {
      applyColorModeToDocument(nextMode);
      setColorMode(nextMode);
    };

    if (doc.startViewTransition) {
      doc.startViewTransition(() => {
        flushSync(update);
      });
    } else {
      update();
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F3EE] text-[#181A1F]">
      {/* Top Utility Bar */}
      <header className="sticky top-0 z-50 border-b border-[#181A1F]/15 bg-[#F5F3EE]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <a
            href="#about"
            className="flex min-w-0 items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#181A1F] sm:gap-2.5 sm:text-sm"
          >
            <span
              className="inline-block h-3.5 w-3.5 shrink-0 rounded-full border-[3px] border-[var(--svg-node-stroke)] bg-[#008844]"
              aria-hidden="true"
            />
            <span className="hidden truncate sm:inline">DHEOVAN W. ALVIAN</span>
            <span className="truncate sm:hidden">DHEOVAN</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-xs font-semibold tracking-wider text-[#181A1F] transition-colors hover:text-[#007A3D]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Dark Mode Toggle + Mobile Menu Button */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleColorMode}
              aria-pressed={isDark}
              aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan dark mode'}
              title={isDark ? 'Light Mode' : 'Dark Mode'}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#181A1F]/25 bg-[#FAF8F3] text-[#181A1F] transition-colors hover:border-[#181A1F]"
            >
              {isDark ? (
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path
                    strokeLinecap="round"
                    d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"
                  />
                </svg>
              ) : (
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
                    d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z"
                  />
                </svg>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex items-center justify-center rounded border border-[#181A1F]/25 bg-[#FAF8F3] p-2 text-[#181A1F] transition-colors hover:border-[#181A1F] lg:hidden"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav
            className="border-t border-[#181A1F]/15 bg-[#FAF8F3] px-4 py-3 lg:hidden"
            aria-label="Mobile"
          >
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded px-2 py-2 font-mono text-xs font-semibold tracking-wider text-[#181A1F] hover:bg-[#ECE8DF] hover:text-[#007A3D]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-x-clip">
        <SpaceshipSection layerIndex={1} isFirst>
          <HeroAbout
            selectedStationId={selectedStationId}
            onSelectStation={handleHeroStationSelect}
          />
        </SpaceshipSection>
        <Projects
          selectedStationId={selectedStationId}
          onSelectStation={handleStationScrollSync}
          onUserSelectStation={handleProjectsStationClick}
          navigationRequest={stationNavigationRequest}
        />
        <SpaceshipSection layerIndex={3}>
          <ExperienceSkills />
        </SpaceshipSection>
        <SpaceshipSection layerIndex={4}>
          <ContactTerminus />
        </SpaceshipSection>
      </main>

      {/* Footer */}
      <footer className="relative z-50 border-t border-[#181A1F]/15 bg-[#ECE8DF] text-[#4A4E57]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 font-mono text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="tabular-nums">
            Dheovan Winata Alvian · BINUS Fast-Track S1–S2 AI &amp; Software Engineering
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="mailto:dheovan@dheovanalvian.my.id"
              aria-label="Email dheovan@dheovanalvian.my.id"
              className="font-semibold text-[#181A1F] hover:text-[#007A3D] hover:underline"
            >
              Email
            </a>
            <a
              href="https://www.linkedin.com/in/dheovan-wa"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Dheovan Winata Alvian (tab baru)"
              className="font-semibold text-[#181A1F] hover:text-[#007A3D] hover:underline"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/dheovanwa"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Dheovan Winata Alvian (tab baru)"
              className="font-semibold text-[#181A1F] hover:text-[#007A3D] hover:underline"
            >
              GitHub
            </a>
            <a
              href="/cv-dheovan-winata-alvian.pdf"
              download="cv-dheovan-winata-alvian.pdf"
              aria-label="Download CV Dheovan Winata Alvian"
              className="font-semibold text-[#007A3D] hover:underline"
            >
              CV (PDF)
            </a>
            <a
              href="#about"
              className="font-semibold text-[#181A1F] hover:text-[#007A3D] hover:underline"
            >
              Top ↑
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

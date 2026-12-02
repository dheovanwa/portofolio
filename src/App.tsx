import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { HeroAbout } from './components/HeroAbout';
import { Projects, type StationNavigationRequest } from './components/Projects';
import { ExperienceSkills } from './components/ExperienceSkills';
import { ContactTerminus } from './components/ContactTerminus';
import { isStationId, type StationId } from './data/portfolioData';

interface NavLink {
  label: string;
  href: string;
}

const NAV_LINKS: NavLink[] = [
  { label: 'Tentang', href: '#about' },
  { label: 'Proyek (5)', href: '#projects' },
  { label: 'Kredensial', href: '#credentials' },
  { label: 'Kompetisi', href: '#competitions' },
  { label: 'Kontak', href: '#contact' },
];

const COLOR_MODE_KEY = 'portfolio-color-mode';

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

function getSystemColorMode(): 'light' | 'dark' {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyColorModeToDocument(
  resolvedMode: 'light' | 'dark',
  options?: { persist?: boolean }
) {
  document.documentElement.dataset.colorMode = resolvedMode;
  const meta = document.querySelector('meta[name="color-scheme"]');

  if (options?.persist === false) {
    if (meta) meta.setAttribute('content', 'light dark');
    try {
      localStorage.removeItem(COLOR_MODE_KEY);
    } catch {
      // Ignore storage failures when site data is restricted
    }
    return;
  }

  const systemMode = getSystemColorMode();
  if (resolvedMode === systemMode) {
    if (meta) meta.setAttribute('content', 'light dark');
    try {
      localStorage.removeItem(COLOR_MODE_KEY);
    } catch {
      // Ignore storage failures when site data is restricted
    }
  } else {
    if (meta) meta.setAttribute('content', resolvedMode);
    try {
      localStorage.setItem(COLOR_MODE_KEY, resolvedMode);
    } catch {
      // Ignore storage failures when site data is restricted
    }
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
  const mobileMenuBtnRef = useRef<HTMLButtonElement>(null);
  const isDark = colorMode === 'dark';

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === COLOR_MODE_KEY) {
        const nextMode =
          event.newValue === 'dark' || event.newValue === 'light'
            ? event.newValue
            : getSystemColorMode();
        document.documentElement.dataset.colorMode = nextMode;
        const meta = document.querySelector('meta[name="color-scheme"]');
        if (meta) {
          meta.setAttribute(
            'content',
            event.newValue === 'dark' || event.newValue === 'light' ? event.newValue : 'light dark'
          );
        }
        setColorMode(nextMode);
      }
    };

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const onSystemChange = (event: MediaQueryListEvent) => {
      try {
        const saved = localStorage.getItem(COLOR_MODE_KEY);
        if (saved === 'dark' || saved === 'light') return;
      } catch {
        // Ignore storage restrictions
      }
      const nextMode = event.matches ? 'dark' : 'light';
      applyColorModeToDocument(nextMode, { persist: false });
      setColorMode(nextMode);
    };

    window.addEventListener('storage', onStorage);
    mediaQuery.addEventListener('change', onSystemChange);
    return () => {
      window.removeEventListener('storage', onStorage);
      mediaQuery.removeEventListener('change', onSystemChange);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        mobileMenuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const syncStationUrl = useCallback((id: StationId) => {
    if (typeof window === 'undefined') return;
    window.history.replaceState(null, '', '?station=' + id + window.location.hash);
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
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const update = () => {
      applyColorModeToDocument(nextMode);
      setColorMode(nextMode);
    };

    if (doc.startViewTransition && !prefersReducedMotion) {
      doc.startViewTransition(() => {
        flushSync(update);
      });
    } else {
      update();
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--map-ground)] text-[var(--map-ink)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded focus:bg-[var(--transit-emerald-action)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Langsung ke konten utama
      </a>

      {/* Top Utility Bar */}
      <header className="sticky top-0 z-50 border-b border-[var(--map-border)] bg-[var(--map-ground)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <a
            href="#about"
            className="flex min-w-0 items-center gap-2.5 font-sans text-sm font-bold tracking-tight text-[var(--map-ink)] sm:text-base"
          >
            <span
              className="inline-block h-3.5 w-3.5 shrink-0 rounded-full border-[3px] border-[var(--svg-node-stroke)] bg-[var(--transit-emerald)]"
              aria-hidden="true"
            />
            <span className="truncate">Dheovan W. Alvian</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Navigasi utama">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-sans text-sm font-medium text-[var(--map-ink)] transition-colors hover:text-[var(--transit-emerald-text)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Color Mode Toggle + Mobile Menu Button */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleColorMode}
              aria-pressed={isDark}
              aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
              title={isDark ? 'Mode Terang' : 'Mode Gelap'}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--map-border-strong)] bg-[var(--map-card)] text-[var(--map-ink)] transition-colors hover:border-[var(--map-ink)]"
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
              ref={mobileMenuBtnRef}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded border border-[var(--map-border-strong)] bg-[var(--map-card)] text-[var(--map-ink)] transition-colors hover:border-[var(--map-ink)] lg:hidden"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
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
            id="mobile-nav"
            className="border-t border-[var(--map-border)] bg-[var(--map-card)] px-4 py-3 lg:hidden"
            aria-label="Navigasi seluler"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded px-2.5 py-2.5 font-sans text-sm font-medium text-[var(--map-ink)] hover:bg-[var(--map-card-hover)] hover:text-[var(--transit-emerald-text)]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main id="main-content" tabIndex={-1} className="flex-1 overflow-x-clip">
        <HeroAbout
          selectedStationId={selectedStationId}
          onSelectStation={handleHeroStationSelect}
        />
        <Projects
          selectedStationId={selectedStationId}
          onSelectStation={handleProjectsStationClick}
          navigationRequest={stationNavigationRequest}
        />
        <ExperienceSkills />
        <ContactTerminus />
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--map-border)] bg-[var(--map-surface)] text-[var(--map-muted)]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 font-sans text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="tabular-nums">
            Dheovan Winata Alvian · BINUS Fast-Track S1–S2 AI &amp; Software Engineering
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="mailto:dheovan@dheovanalvian.my.id"
              aria-label="Kirim email ke dheovan@dheovanalvian.my.id"
              className="font-semibold text-[var(--map-ink)] hover:text-[var(--transit-emerald-text)] hover:underline"
            >
              Email
            </a>
            <a
              href="https://www.linkedin.com/in/dheovan-wa"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Dheovan Winata Alvian (tab baru)"
              className="font-semibold text-[var(--map-ink)] hover:text-[var(--transit-emerald-text)] hover:underline"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/dheovanwa"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Dheovan Winata Alvian (tab baru)"
              className="font-semibold text-[var(--map-ink)] hover:text-[var(--transit-emerald-text)] hover:underline"
            >
              GitHub
            </a>
            <a
              href="/cv-dheovan-winata-alvian.pdf"
              download="cv-dheovan-winata-alvian.pdf"
              aria-label="Unduh CV Dheovan Winata Alvian (PDF)"
              className="font-semibold text-[var(--transit-emerald-text)] hover:underline"
            >
              CV (PDF)
            </a>
            <a
              href="#about"
              className="font-semibold text-[var(--map-ink)] hover:text-[var(--transit-emerald-text)] hover:underline"
            >
              Ke atas ↑
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { HeroAbout } from './components/HeroAbout';
import { Projects } from './components/Projects';
import { ExperienceSkills } from './components/ExperienceSkills';
import { ContactTerminus } from './components/ContactTerminus';
import { SpaceshipSection } from './components/SpaceshipSection';
import { ThemeSwitch, type PortfolioTheme } from './components/ThemeSwitch';
import type { StationId } from './data/portfolioData';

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

function getInitialTheme(): PortfolioTheme {
  if (typeof document !== 'undefined' && document.documentElement.dataset.theme === 'tv') {
    return 'tv';
  }
  return 'station';
}

function getInitialColorMode(): 'light' | 'dark' {
  if (
    typeof document !== 'undefined' &&
    document.documentElement.dataset.colorMode === 'dark'
  ) {
    return 'dark';
  }
  return 'light';
}

function applyThemeToDocument(nextTheme: PortfolioTheme, nextColorMode: 'light' | 'dark') {
  document.documentElement.dataset.theme = nextTheme;
  document.documentElement.dataset.colorMode = nextColorMode;
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute(
      'content',
      nextTheme === 'tv' || nextColorMode === 'dark' ? 'dark' : 'light'
    );
  }
  try {
    localStorage.setItem('portfolio-theme', nextTheme);
    localStorage.setItem('portfolio-color-mode', nextColorMode);
  } catch {
    // Ignore storage failures when site data is restricted
  }
}

export function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedStationId, setSelectedStationId] = useState<StationId>('ST-01');
  const [theme, setTheme] = useState<PortfolioTheme>(getInitialTheme);
  const [colorMode, setColorMode] = useState<'light' | 'dark'>(getInitialColorMode);
  const isTv = theme === 'tv';
  const isDark = isTv || colorMode === 'dark';

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === 'portfolio-theme') {
        const next: PortfolioTheme = event.newValue === 'tv' ? 'tv' : 'station';
        applyThemeToDocument(next, colorMode);
        setTheme(next);
      } else if (event.key === 'portfolio-color-mode') {
        const nextMode = event.newValue === 'dark' ? 'dark' : 'light';
        applyThemeToDocument(theme, nextMode);
        setColorMode(nextMode);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [theme, colorMode]);

  const runWithViewTransition = (update: () => void) => {
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };
    if (doc.startViewTransition) {
      doc.startViewTransition(() => {
        flushSync(update);
      });
    } else {
      update();
    }
  };

  const handleToggleTheme = () => {
    const next: PortfolioTheme = isTv ? 'station' : 'tv';
    runWithViewTransition(() => {
      applyThemeToDocument(next, colorMode);
      setTheme(next);
    });
  };

  const handleToggleColorMode = () => {
    const nextMode: 'light' | 'dark' = colorMode === 'dark' ? 'light' : 'dark';
    const nextTheme: PortfolioTheme = isTv ? 'station' : theme;
    runWithViewTransition(() => {
      applyThemeToDocument(nextTheme, nextMode);
      setTheme(nextTheme);
      setColorMode(nextMode);
    });
  };

  return (
    <div
      className={
        isTv
          ? 'flex min-h-screen flex-col bg-[#121214] text-[#F4F4F5]'
          : 'flex min-h-screen flex-col bg-[#F5F3EE] text-[#181A1F]'
      }
    >
      {/* Top Utility Bar */}
      <header
        className={
          isTv
            ? 'sticky top-0 z-50 border-b border-white/10 bg-[#000000]'
            : 'sticky top-0 z-50 border-b border-[#181A1F]/15 bg-[#F5F3EE]'
        }
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <a
            href="#about"
            className={`flex min-w-0 items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider sm:gap-2.5 sm:text-sm ${
              isTv ? 'text-[#FFFFFF]' : 'text-[#181A1F]'
            }`}
          >
            {isTv ? (
              <span className="-skew-x-12 shrink-0 rounded-md bg-[#D8FA00] px-2 py-0.5 font-display text-sm text-[#000000]">
                <span className="inline-block skew-x-12">DWA</span>
              </span>
            ) : (
              <span
                className="inline-block h-3.5 w-3.5 shrink-0 rounded-full border-[3px] border-[#181A1F] bg-[#008844]"
                aria-hidden="true"
              />
            )}
            <span className="hidden truncate sm:inline">DHEOVAN W. ALVIAN</span>
            <span className="truncate sm:hidden">DHEOVAN</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={
                  isTv
                    ? 'font-sans text-xs font-bold tracking-wider text-[#D4D4D8] transition-colors hover:text-[#D8FA00]'
                    : 'font-mono text-xs font-semibold tracking-wider text-[#181A1F] transition-colors hover:text-[#007A3D]'
                }
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Station / TV Switch + Dark Mode Toggle + Mobile Menu Button */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleColorMode}
              aria-pressed={colorMode === 'dark'}
              aria-label={
                colorMode === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan dark mode'
              }
              title={colorMode === 'dark' ? 'Light Mode' : 'Dark Mode'}
              className={
                isTv
                  ? 'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#18191D] text-[#D8FA00] transition-colors hover:border-[#D8FA00]'
                  : 'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#181A1F]/25 bg-[#FAF8F3] text-[#181A1F] transition-colors hover:border-[#181A1F]'
              }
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

            <ThemeSwitch theme={theme} onToggle={handleToggleTheme} />

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className={
                isTv
                  ? 'inline-flex items-center justify-center rounded-full border border-white/20 bg-[#18191D] p-2 text-[#FFFFFF] lg:hidden'
                  : 'inline-flex items-center justify-center rounded border border-[#181A1F]/25 bg-[#FAF8F3] p-2 text-[#181A1F] transition-colors hover:border-[#181A1F] lg:hidden'
              }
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
            className={
              isTv
                ? 'border-t border-white/10 bg-[#0B0B0D] px-4 py-3 lg:hidden'
                : 'border-t border-[#181A1F]/15 bg-[#FAF8F3] px-4 py-3 lg:hidden'
            }
            aria-label="Mobile"
          >
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={
                    isTv
                      ? 'rounded-lg px-2 py-2 font-sans text-xs font-bold tracking-wider text-[#F4F4F5] hover:bg-[#1E2025] hover:text-[#D8FA00]'
                      : 'rounded px-2 py-2 font-mono text-xs font-semibold tracking-wider text-[#181A1F] hover:bg-[#ECE8DF] hover:text-[#007A3D]'
                  }
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* Main Content (Spaceship-style layered sticky sections on desktop) */}
      <main className="flex-1 overflow-x-clip">
        <SpaceshipSection layerIndex={1} isFirst>
          <HeroAbout
            selectedStationId={selectedStationId}
            onSelectStation={setSelectedStationId}
            theme={theme}
          />
        </SpaceshipSection>
        <Projects
          selectedStationId={selectedStationId}
          onSelectStation={setSelectedStationId}
          theme={theme}
        />
        <SpaceshipSection layerIndex={3}>
          <ExperienceSkills theme={theme} />
        </SpaceshipSection>
        <SpaceshipSection layerIndex={4}>
          <ContactTerminus theme={theme} />
        </SpaceshipSection>
      </main>

      {/* Footer */}
      <footer
        className={
          isTv
            ? 'relative z-50 border-t border-white/10 bg-[#111111] text-[#A1A1AA]'
            : 'relative z-50 border-t border-[#181A1F]/15 bg-[#ECE8DF] text-[#4A4E57]'
        }
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 font-mono text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="tabular-nums">
            Dheovan Winata Alvian · BINUS Fast-Track S1–S2 AI &amp; Software Engineering
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="mailto:dheovan@dheovanalvian.my.id"
              aria-label="Email dheovan@dheovanalvian.my.id"
              className={`font-semibold hover:underline ${
                isTv ? 'text-[#FFFFFF] hover:text-[#D8FA00]' : 'text-[#181A1F] hover:text-[#007A3D]'
              }`}
            >
              Email
            </a>
            <a
              href="https://www.linkedin.com/in/dheovan-wa"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Dheovan Winata Alvian (tab baru)"
              className={`font-semibold hover:underline ${
                isTv ? 'text-[#FFFFFF] hover:text-[#D8FA00]' : 'text-[#181A1F] hover:text-[#007A3D]'
              }`}
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/dheovanwa"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Dheovan Winata Alvian (tab baru)"
              className={`font-semibold hover:underline ${
                isTv ? 'text-[#FFFFFF] hover:text-[#D8FA00]' : 'text-[#181A1F] hover:text-[#007A3D]'
              }`}
            >
              GitHub
            </a>
            <a
              href="/cv-dheovan-winata-alvian.pdf"
              download="cv-dheovan-winata-alvian.pdf"
              aria-label="Download CV Dheovan Winata Alvian"
              className={`font-semibold hover:underline ${
                isTv ? 'text-[#D8FA00]' : 'text-[#007A3D]'
              }`}
            >
              CV (PDF)
            </a>
            <a
              href="#about"
              className={`font-semibold hover:underline ${
                isTv ? 'text-[#FFFFFF] hover:text-[#D8FA00]' : 'text-[#181A1F] hover:text-[#007A3D]'
              }`}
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

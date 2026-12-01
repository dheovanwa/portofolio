import { useState } from 'react';
import { HeroAbout } from './components/HeroAbout';
import { Projects } from './components/Projects';
import { ExperienceSkills } from './components/ExperienceSkills';
import { ContactTerminus } from './components/ContactTerminus';
import type { StationId } from './data/portfolioData';

interface NavLink {
  label: string;
  href: string;
}

const NAV_LINKS: NavLink[] = [
  { label: 'DOSSIER', href: '#about' },
  { label: 'STATIONS (5)', href: '#projects' },
  { label: 'CREDENTIALS', href: '#credentials' },
  { label: '2025 TRACK', href: '#competitions' },
  { label: 'CONTACT', href: '#contact' },
];

export function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedStationId, setSelectedStationId] = useState<StationId>('ST-01');

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F3EE] text-[#181A1F]">
      {/* Top Atlas Utility Bar */}
      <header className="sticky top-0 z-50 border-b border-[#181A1F]/15 bg-[#F5F3EE]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a
            href="#"
            className="flex items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#181A1F] sm:text-sm"
          >
            <span
              className="inline-block h-3.5 w-3.5 rounded-full border-[3px] border-[#181A1F] bg-[#008844]"
              aria-hidden="true"
            />
            <span>DHEOVAN W. ALVIAN · LINE 01</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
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

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded border border-[#181A1F]/25 bg-[#FAF8F3] p-2 text-[#181A1F] transition-colors hover:border-[#181A1F] md:hidden"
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

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav
            className="border-t border-[#181A1F]/15 bg-[#FAF8F3] px-4 py-3 md:hidden"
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
      <main className="flex-1">
        <HeroAbout
          selectedStationId={selectedStationId}
          onSelectStation={setSelectedStationId}
        />
        <Projects
          selectedStationId={selectedStationId}
          onSelectStation={setSelectedStationId}
        />
        <ExperienceSkills />
        <ContactTerminus />
      </main>

      {/* Atlas Footer */}
      <footer className="border-t border-[#181A1F]/15 bg-[#ECE8DF]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 font-mono text-xs text-[#4A4E57] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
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

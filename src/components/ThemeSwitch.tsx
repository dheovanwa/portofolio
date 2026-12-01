export type PortfolioTheme = 'station' | 'tv';

interface ThemeSwitchProps {
  theme: PortfolioTheme;
  onToggle: () => void;
}

export function ThemeSwitch({ theme, onToggle }: ThemeSwitchProps) {
  const isTv = theme === 'tv';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isTv}
      aria-label={`Ganti tema portofolio (aktif: ${isTv ? 'TV / ZZZ' : 'Station'})`}
      onClick={onToggle}
      className={`inline-flex shrink-0 items-center gap-0.5 rounded-full border p-0.5 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors sm:gap-1 sm:p-1 sm:text-[11px] ${
        isTv
          ? 'border-[#D8FA00]/60 bg-[#18191D] text-[#F4F4F5]'
          : 'border-[#181A1F]/25 bg-[#FAF8F3] text-[#181A1F]'
      }`}
    >
      <span
        className={`inline-flex items-center gap-1 rounded-full px-2 py-1 transition-colors sm:gap-1.5 sm:px-2.5 ${
          !isTv
            ? 'bg-[#007A3D] text-white'
            : 'text-[#A1A1AA]'
        }`}
      >
        <svg
          className="h-3 w-3 sm:h-3.5 sm:w-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="7" />
          <path strokeLinecap="round" d="M2 12h3m14 0h3" />
        </svg>
        <span>STATION</span>
      </span>

      <span
        className={`inline-flex items-center gap-1 rounded-full px-2 py-1 transition-colors sm:gap-1.5 sm:px-2.5 ${
          isTv
            ? 'bg-[#D8FA00] text-[#000000]'
            : 'text-[#4A4E57]'
        }`}
      >
        <svg
          className="h-3 w-3 sm:h-3.5 sm:w-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          aria-hidden="true"
        >
          <rect x="3" y="6" width="18" height="13" rx="2" />
          <path strokeLinecap="round" strokeLinejoin="round" d="m8 3 4 3 4-3" />
        </svg>
        <span>TV</span>
      </span>
    </button>
  );
}

export default ThemeSwitch;

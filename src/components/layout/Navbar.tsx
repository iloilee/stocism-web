const NAV_ITEMS = [
  { href: '#hero', label: 'Đền Stoa' },
  { href: '#tam-tru', label: 'Tam Trụ' },
  { href: '#thuc-hanh', label: 'Thực Hành' },
  { href: '#tu-duc', label: 'Tứ Đức' },
];

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-bronze/10 bg-obsidian/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-4">
        <a
          href="#hero"
          className="group flex shrink-0 items-center gap-2.5 text-alabaster no-underline sm:gap-3"
        >
          <svg
            viewBox="0 0 32 32"
            fill="none"
            className="h-5 w-5 text-bronze transition-transform duration-700 group-hover:rotate-45 sm:h-6 sm:w-6"
            aria-hidden="true"
          >
            <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="1.2" />
            <ellipse
              cx="16"
              cy="16"
              rx="12"
              ry="4.8"
              transform="rotate(-24 16 16)"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle cx="16" cy="16" r="1.6" fill="#E6C27A" />
          </svg>
          <span className="font-display text-base font-medium tracking-[0.22em] uppercase sm:text-lg sm:tracking-[0.26em]">
            STOA
          </span>
        </a>

        <nav aria-label="Điều hướng chính" className="flex items-center gap-3 sm:gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap font-mono text-[10px] tracking-[0.1em] text-limestone uppercase transition-colors duration-300 hover:text-bronze sm:text-[11px] sm:tracking-[0.18em]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

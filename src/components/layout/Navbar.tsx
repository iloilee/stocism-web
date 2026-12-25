const NAV_ITEMS = [
  { href: '#hero', label: 'Đền Stoa' },
  { href: '#tam-tru', label: 'Tam Trụ' },
  { href: '#thuc-hanh', label: 'Thực Hành' },
  { href: '#tu-duc', label: 'Tứ Đức' },
];

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-bronze/10 bg-obsidian/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#hero"
          className="group flex items-center gap-3 text-alabaster no-underline"
        >
          <svg
            viewBox="0 0 32 32"
            fill="none"
            className="h-6 w-6 text-bronze transition-transform duration-700 group-hover:rotate-45"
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
          <span className="font-display text-lg font-medium tracking-[0.26em] uppercase">
            STOA
          </span>
        </a>

        <nav aria-label="Điều hướng chính" className="flex items-center gap-5 sm:gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-[11px] tracking-[0.18em] text-limestone uppercase transition-colors duration-300 hover:text-bronze"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

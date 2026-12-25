import { useState } from 'react';
import { STOIC_QUOTES, VIRTUE_META, type VirtueKey } from '../../data/dailyQuotes';

type FilterKey = VirtueKey | 'all';

export function VirtuesLibrary() {
  const [filter, setFilter] = useState<FilterKey>('all');

  const filteredQuotes =
    filter === 'all'
      ? STOIC_QUOTES
      : STOIC_QUOTES.filter((q) => q.virtue === filter);

  return (
    <section
      id="tu-duc"
      className="relative z-10 mx-auto max-w-6xl px-6 py-24 sm:py-32"
    >
      <header className="mx-auto max-w-2xl text-center">
        <p className="font-mono text-xs tracking-[0.3em] text-bronze uppercase">
          TỨ ĐỨC KHẮC KỶ
        </p>
        <h2 className="mt-4 font-display text-3xl font-medium tracking-[0.14em] text-alabaster uppercase sm:text-5xl">
          Thư Viện Suy Niệm
        </h2>
        <p className="mt-4 font-serif text-base leading-relaxed text-limestone">
          Bốn phẩm hạnh nền tảng định hình nhân cách người Khắc Kỷ giữa biến động cuộc đời.
        </p>
      </header>

      {/* Virtue Filter Bar */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={`cursor-pointer border px-4 py-2 font-mono text-xs tracking-[0.18em] uppercase transition-colors duration-300 ${
            filter === 'all'
              ? 'border-bronze bg-bronze/15 text-torch'
              : 'border-bronze/20 bg-basalt/70 text-limestone hover:border-bronze/50 hover:text-alabaster'
          }`}
        >
          Tất cả
        </button>
        {VIRTUE_META.map((v) => {
          const active = filter === v.key;
          return (
            <button
              key={v.key}
              type="button"
              onClick={() => setFilter(v.key)}
              className={`cursor-pointer border px-4 py-2 font-mono text-xs tracking-[0.18em] uppercase transition-colors duration-300 ${
                active
                  ? 'border-bronze bg-bronze/15 text-torch'
                  : 'border-bronze/20 bg-basalt/70 text-limestone hover:border-bronze/50 hover:text-alabaster'
              }`}
            >
              {v.roman}. {v.name}
            </button>
          );
        })}
      </div>

      {/* Selected Virtue Essence */}
      {filter !== 'all' && (
        <div className="mx-auto mt-6 max-w-2xl text-center">
          {VIRTUE_META.filter((v) => v.key === filter).map((v) => (
            <p key={v.key} className="font-serif text-sm italic text-bronze/90">
              {v.latin} — {v.essence}
            </p>
          ))}
        </div>
      )}

      {/* Engraved Basalt Tablets Grid */}
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredQuotes.map((quote) => {
          const virtueLabel =
            VIRTUE_META.find((v) => v.key === quote.virtue)?.name ?? '';
          return (
            <article
              key={quote.id}
              className="basalt-surface flex flex-col justify-between p-7 transition-colors duration-500 hover:border-bronze/40"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-bronze/80 uppercase">
                  <span>{quote.roman}</span>
                  <span>{virtueLabel}</span>
                </div>

                <blockquote className="mt-5 font-serif text-lg leading-relaxed text-alabaster">
                  “{quote.text}”
                </blockquote>

                <p className="mt-4 font-serif text-sm leading-relaxed text-limestone">
                  {quote.reflection}
                </p>
              </div>

              <footer className="mt-6 border-t border-bronze/10 pt-4 font-mono text-[11px] tracking-wider text-limestone uppercase">
                <span className="text-bronze">{quote.author}</span> · {quote.source}
              </footer>
            </article>
          );
        })}
      </div>
    </section>
  );
}

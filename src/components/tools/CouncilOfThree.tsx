import { useState } from 'react';
import { COUNCIL_SCENARIOS } from '../../data/councilScenarios';

const PILLAR_META = [
  {
    key: 'zeno' as const,
    name: 'Zeno xứ Citium',
    role: 'Thương Nhân · Khai Sinh Stoa',
    accent: '#7FA69A',
  },
  {
    key: 'epictetus' as const,
    name: 'Epictetus',
    role: 'Người Nô Lệ · Chủ Quyền Ý Chí',
    accent: '#D8DEE9',
  },
  {
    key: 'seneca' as const,
    name: 'Seneca',
    role: 'Chính Khách · Làm Chủ Thời Gian',
    accent: '#D48C46',
  },
  {
    key: 'marcus' as const,
    name: 'Marcus Aurelius',
    role: 'Hoàng Đế · Thành Trì Nội Tâm',
    accent: '#C8A96A',
  },
];

export function CouncilOfThree() {
  const [selectedId, setSelectedId] = useState<string>(COUNCIL_SCENARIOS[0].id);
  const active =
    COUNCIL_SCENARIOS.find((s) => s.id === selectedId) ?? COUNCIL_SCENARIOS[0];

  return (
    <div>
      <div className="text-center">
        <p className="font-serif text-base text-limestone">
          Chọn một biến cố hiện đại để lắng nghe đối chiếu từ bốn bậc thầy Khắc Kỷ:
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          {COUNCIL_SCENARIOS.map((scenario) => {
            const isSelected = scenario.id === active.id;
            return (
              <button
                key={scenario.id}
                type="button"
                onClick={() => setSelectedId(scenario.id)}
                className={`cursor-pointer border px-4 py-2 font-mono text-xs tracking-wider uppercase transition-colors duration-300 ${
                  isSelected
                    ? 'border-bronze bg-bronze/15 text-torch'
                    : 'border-bronze/20 bg-obsidian/60 text-limestone hover:border-bronze/50 hover:text-alabaster'
                }`}
              >
                {scenario.roman}. {scenario.title}
              </button>
            );
          })}
        </div>

        <p className="mx-auto mt-5 max-w-2xl font-serif text-sm italic text-bronze/90">
          {active.context}
        </p>
      </div>

      {/* Four Engraved Stone Tablets */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {PILLAR_META.map((pillar) => {
          const entry = active[pillar.key];
          return (
            <article
              key={pillar.key}
              className="basalt-surface flex flex-col justify-between p-7"
            >
              <div>
                <div className="border-b border-bronze/15 pb-4">
                  <h3
                    className="font-display text-2xl font-medium tracking-[0.1em] uppercase"
                    style={{ color: pillar.accent }}
                  >
                    {pillar.name}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] tracking-[0.18em] text-limestone uppercase">
                    {pillar.role}
                  </p>
                </div>

                <p className="mt-5 font-serif text-base leading-[1.8] text-alabaster/90">
                  {entry.counsel}
                </p>
              </div>

              <blockquote
                className="mt-6 border-l-2 pl-4"
                style={{ borderColor: pillar.accent }}
              >
                <p className="font-serif text-sm italic leading-relaxed text-alabaster/95">
                  “{entry.quote}”
                </p>
                <footer className="mt-2 font-mono text-[11px] tracking-wider text-limestone uppercase">
                  {entry.citation}
                </footer>
              </blockquote>
            </article>
          );
        })}
      </div>
    </div>
  );
}

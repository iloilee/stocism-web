import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PHILOSOPHERS } from '../../data/philosophers';
import { sceneState } from '../../canvas/sceneState';

gsap.registerPlugin(ScrollTrigger);

export function ThreePillarsScroll() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      for (const p of PHILOSOPHERS) {
        const el = document.getElementById(`pillar-${p.id}`);
        if (!el) continue;

        ScrollTrigger.create({
          trigger: el,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => {
            sceneState.activeStage = p.id;
          },
          onEnterBack: () => {
            sceneState.activeStage = p.id;
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="tu-tru"
      ref={sectionRef}
      className="relative z-10 mx-auto max-w-6xl px-6 py-24 sm:py-32"
    >
      <header className="mx-auto max-w-2xl text-center">
        <p className="font-mono text-xs tracking-[0.3em] text-bronze uppercase">
          TỨ TRỤ NHÂN SINH
        </p>
        <h2 className="mt-4 font-display text-3xl font-medium tracking-[0.14em] text-alabaster uppercase sm:text-5xl">
          Thương Nhân · Nô Lệ · Chính Khách · Hoàng Đế
        </h2>
        <p className="mt-4 font-serif text-base leading-relaxed text-limestone sm:text-lg">
          Bốn thân phận trọn vẹn của đời người trong thế giới cổ đại, cùng hội tụ tại một chân lý duy nhất:
          tự do đích thực nằm ở chủ quyền của tâm trí.
        </p>
      </header>

      <div className="mt-20 space-y-24 sm:space-y-36">
        {PHILOSOPHERS.map((pillar, idx) => {
          const alignRight = idx % 2 === 1;
          return (
            <article
              key={pillar.id}
              id={`pillar-${pillar.id}`}
              className={`flex min-h-[78vh] items-center ${
                alignRight ? 'justify-end' : 'justify-start'
              }`}
            >
              <div className="basalt-surface w-full max-w-xl p-7 sm:p-10">
                <div className="flex flex-col gap-1.5 border-b border-bronze/15 pb-4">
                  <span
                    className="whitespace-nowrap font-mono text-xs tracking-[0.2em] uppercase"
                    style={{ color: pillar.accent }}
                  >
                    TRỤ {pillar.roman} · {pillar.years}
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.12em] text-limestone uppercase">
                    {pillar.work}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-3xl font-medium tracking-[0.1em] text-alabaster uppercase sm:text-4xl">
                  {pillar.name}
                </h3>

                <p
                  className="mt-2 font-mono text-xs tracking-[0.18em] uppercase"
                  style={{ color: pillar.accent }}
                >
                  {pillar.archetype}
                </p>

                <p className="mt-5 font-serif text-base leading-[1.8] text-pretty text-alabaster/90">
                  {pillar.biography}
                </p>

                <ul className="mt-6 space-y-3 border-t border-bronze/15 pt-5">
                  {pillar.principles.map((item, i) => (
                    <li
                      key={i}
                      className="flex gap-3 font-serif text-sm leading-relaxed text-limestone sm:text-base"
                    >
                      <span
                        className="mt-1 font-mono text-xs"
                        style={{ color: pillar.accent }}
                      >
                        0{i + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <blockquote
                  className="mt-7 border-l-2 pl-4 font-serif text-base italic text-alabaster/95"
                  style={{ borderColor: pillar.accent }}
                >
                  “{pillar.quote}”
                </blockquote>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

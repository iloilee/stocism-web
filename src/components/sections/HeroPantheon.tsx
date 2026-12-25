import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown } from 'lucide-react';
import { getDailyQuote } from '../../data/dailyQuotes';

function getTimeOfDayGreeting(): { period: string; directive: string } {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) {
    return { period: 'Buổi Sáng', directive: 'Chuẩn bị tâm thế' };
  }
  if (hour >= 12 && hour < 18) {
    return { period: 'Buổi Chiều', directive: 'Giữ vững lý trí' };
  }
  return { period: 'Đêm Khuya', directive: 'Giờ tự vấn' };
}

interface HeroPantheonProps {
  ready: boolean;
}

export function HeroPantheon({ ready }: HeroPantheonProps) {
  const containerRef = useRef<HTMLElement>(null);
  const greeting = useMemo(() => getTimeOfDayGreeting(), []);
  const dailyQuote = useMemo(() => getDailyQuote(), []);

  useEffect(() => {
    if (!ready || !containerRef.current) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-reveal',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.25,
          stagger: 0.16,
          ease: 'power3.out',
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-24 pb-16 text-center"
    >
      {/* Radial dark scrim for crisp contrast over 3D Armillary Sphere & God-Ray */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 50%, rgba(10, 10, 9, 0.72) 0%, rgba(10, 10, 9, 0.28) 65%, transparent 100%)',
        }}
      />

      <div className="relative z-10 max-w-3xl">
        <p className="hero-reveal font-mono text-xs tracking-[0.3em] text-bronze uppercase">
          {greeting.period} · {greeting.directive}
        </p>

        <h1 className="hero-reveal mt-6 font-display text-5xl leading-[1.08] font-medium tracking-[0.14em] text-alabaster uppercase sm:text-7xl">
          Thành Trì Nội Tâm
        </h1>

        <p className="hero-reveal mt-4 font-display text-xl tracking-[0.18em] text-bronze/90 uppercase sm:text-2xl">
          Chủ Nghĩa Khắc Kỷ Thực Hành
        </p>

        <div className="hero-reveal mx-auto my-8 h-px w-24 bg-bronze/40" />

        <blockquote className="hero-reveal mx-auto max-w-2xl">
          <p className="font-serif text-lg leading-relaxed italic text-alabaster/95 sm:text-xl">
            “{dailyQuote.text}”
          </p>
          <footer className="mt-3 font-mono text-xs tracking-[0.2em] text-limestone uppercase">
            {dailyQuote.author} · {dailyQuote.source}
          </footer>
        </blockquote>

        <div className="hero-reveal mt-10">
          <a
            href="#tam-tru"
            className="inline-flex items-center gap-3 border border-bronze/60 bg-obsidian/70 px-7 py-3.5 font-mono text-xs tracking-[0.22em] text-alabaster uppercase backdrop-blur-sm transition-all duration-500 hover:border-torch hover:bg-bronze/15 hover:text-torch"
          >
            <span>Bước vào Thành Trì</span>
            <ArrowDown className="h-3.5 w-3.5 text-bronze" strokeWidth={1.25} />
          </a>
        </div>
      </div>
    </section>
  );
}

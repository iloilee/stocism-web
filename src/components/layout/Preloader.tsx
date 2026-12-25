import { useEffect, useState } from 'react';

function toRoman(num: number): string {
  const n = Math.max(1, Math.min(100, Math.round(num)));
  const table: Array<[number, string]> = [
    [100, 'C'],
    [90, 'XC'],
    [50, 'L'],
    [40, 'XL'],
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ];
  let rem = n;
  let out = '';
  for (const [val, sym] of table) {
    while (rem >= val) {
      out += sym;
      rem -= val;
    }
  }
  return out;
}

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(1);
  const [fading, setFading] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setProgress(100);
      setHidden(true);
      onComplete();
      return;
    }

    const duration = 1050;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // power3.out easing
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.max(1, Math.round(eased * 100)));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setFading(true);
        window.setTimeout(() => {
          setHidden(true);
          onComplete();
        }, 650);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  if (hidden) return null;

  return (
    <div
      aria-hidden={fading}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-obsidian px-6 transition-opacity duration-700 ease-out ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <p className="font-mono text-xs tracking-[0.35em] text-bronze uppercase">
        STOA · {toRoman(progress)}
      </p>

      <div className="mt-6 h-px w-56 overflow-hidden bg-bronze/20">
        <div
          className="h-full bg-bronze transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${progress / 100})`, transformOrigin: 'left' }}
        />
      </div>

      <p className="mt-6 max-w-md text-center font-serif text-base italic tracking-wide text-limestone">
        “Hãy để thế giới ồn ào lại phía sau.”
      </p>
    </div>
  );
}

import { useCallback, useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PantheonScene } from './canvas/PantheonScene';
import { sceneState } from './canvas/sceneState';
import { FilmGrainOverlay } from './components/layout/FilmGrainOverlay';
import { Preloader } from './components/layout/Preloader';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroPantheon } from './components/sections/HeroPantheon';
import { ThreePillarsScroll } from './components/sections/ThreePillarsScroll';
import { VirtuesLibrary } from './components/sections/VirtuesLibrary';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis: Lenis | null = null;
    let tickerCallback: ((time: number) => void) | null = null;

    const updateScrollState = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      sceneState.scrollProgress = progress;

      if (window.scrollY < window.innerHeight * 0.55) {
        sceneState.activeStage = 'hero';
      }
    };

    if (!reduced) {
      lenis = new Lenis({
        duration: 1.25,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      lenis.on('scroll', () => {
        ScrollTrigger.update();
        updateScrollState();
      });

      tickerCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);
    } else {
      window.addEventListener('scroll', updateScrollState, { passive: true });
    }

    const ctx = gsap.context(() => {
      const practiceEl = document.getElementById('thuc-hanh');
      if (practiceEl) {
        ScrollTrigger.create({
          trigger: practiceEl,
          start: 'top 60%',
          onEnter: () => {
            sceneState.activeStage = 'practice';
          },
          onLeaveBack: () => {
            sceneState.activeStage = 'marcus';
          },
        });
      }
    });

    return () => {
      ctx.revert();
      if (tickerCallback) {
        gsap.ticker.remove(tickerCallback);
      }
      lenis?.destroy();
      window.removeEventListener('scroll', updateScrollState);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-obsidian text-alabaster">
      <PantheonScene />
      <FilmGrainOverlay />
      <Preloader onComplete={handlePreloaderComplete} />
      <Navbar />

      <main>
        <HeroPantheon ready={preloaderDone} />
        <ThreePillarsScroll />

        {/* Phase 3B Practice Sanctuary Anchor */}
        <section
          id="thuc-hanh"
          className="relative z-10 mx-auto max-w-6xl px-6 py-24 sm:py-32"
        >
          <div className="basalt-surface mx-auto max-w-3xl p-10 text-center">
            <p className="font-mono text-xs tracking-[0.3em] text-bronze uppercase">
              PHÒNG THỰC HÀNH KHẮC KỶ
            </p>
            <h2 className="mt-4 font-display text-3xl font-medium tracking-[0.14em] text-alabaster uppercase sm:text-4xl">
              Rèn Luyện Thành Trì Nội Tâm
            </h2>
            <p className="mt-4 font-serif text-base leading-relaxed text-limestone">
              Bốn công cụ thực hành tương tác (Hội đồng Tam Trụ, Lưỡng phân Kiểm soát,
              Lịch Memento Mori 4.160 tuần và Nhật ký Thành Trì Nội Tâm) sẽ được lắp đặt tại đây ở Phase 3B.
            </p>
          </div>
        </section>

        <VirtuesLibrary />
      </main>

      <Footer />
    </div>
  );
}

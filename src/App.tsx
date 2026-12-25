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
import { CouncilOfThree } from './components/tools/CouncilOfThree';
import { DichotomySorter } from './components/tools/DichotomySorter';
import { MementoMoriGrid } from './components/tools/MementoMoriGrid';
import { InnerCitadelJournal } from './components/tools/InnerCitadelJournal';

gsap.registerPlugin(ScrollTrigger);

type PracticeTab = 'council' | 'dichotomy' | 'memento' | 'journal';

const PRACTICE_TABS: Array<{ id: PracticeTab; roman: string; label: string }> = [
  { id: 'council', roman: 'I', label: 'Hội Đồng Tam Trụ' },
  { id: 'dichotomy', roman: 'II', label: 'Lưỡng Phân Kiểm Soát' },
  { id: 'memento', roman: 'III', label: 'Lịch Memento Mori' },
  { id: 'journal', roman: 'IV', label: 'Nhật Ký Thành Trì' },
];

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activeTab, setActiveTab] = useState<PracticeTab>('council');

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

        {/* Practice Sanctuary — 4 Interactive Stoic Modules */}
        <section
          id="thuc-hanh"
          className="relative z-10 mx-auto max-w-6xl px-6 py-24 sm:py-32"
        >
          <header className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs tracking-[0.3em] text-bronze uppercase">
              PHÒNG THỰC HÀNH KHẮC KỶ
            </p>
            <h2 className="mt-4 font-display text-3xl font-medium tracking-[0.14em] text-alabaster uppercase sm:text-5xl">
              Rèn Luyện Thành Trì Nội Tâm
            </h2>
          </header>

          {/* 4-Tab Bar */}
          <div
            role="tablist"
            aria-label="Công cụ thực hành Khắc Kỷ"
            className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
          >
            {PRACTICE_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`cursor-pointer border px-5 py-2.5 font-mono text-xs tracking-[0.16em] uppercase transition-colors duration-300 ${
                    isActive
                      ? 'border-bronze bg-bronze/15 text-torch'
                      : 'border-bronze/20 bg-basalt/70 text-limestone hover:border-bronze/50 hover:text-alabaster'
                  }`}
                >
                  {tab.roman}. {tab.label}
                </button>
              );
            })}
          </div>

          <div className="mt-10">
            {activeTab === 'council' && <CouncilOfThree />}
            {activeTab === 'dichotomy' && <DichotomySorter />}
            {activeTab === 'memento' && <MementoMoriGrid />}
            {activeTab === 'journal' && <InnerCitadelJournal />}
          </div>
        </section>

        <VirtuesLibrary />
      </main>

      <Footer />
    </div>
  );
}

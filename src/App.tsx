import { useState } from 'react';
import { PantheonScene } from './canvas/PantheonScene';
import { sceneState, type SceneStage } from './canvas/sceneState';

const STAGES: Array<{ id: SceneStage; label: string; subtitle: string }> = [
  { id: 'hero', label: 'Đền Stoa', subtitle: 'Vòng Thiên Cầu Đồng Cổ' },
  { id: 'epictetus', label: 'Epictetus', subtitle: 'Tự Do Nội Tại · Bạch Kim' },
  { id: 'seneca', label: 'Seneca', subtitle: 'Làm Chủ Thời Gian · Hổ Phách' },
  { id: 'marcus', label: 'Marcus Aurelius', subtitle: 'Thành Trì Hoàng Đế · Vàng Đồng' },
];

export default function App() {
  const [activeStage, setActiveStage] = useState<SceneStage>('hero');

  const handleSelectStage = (stage: SceneStage) => {
    sceneState.activeStage = stage;
    setActiveStage(stage);
  };

  return (
    <div className="relative min-h-screen text-alabaster">
      <PantheonScene />

      <main className="relative z-10 flex min-h-screen flex-col items-center justify-between px-6 py-12">
        <header className="text-center">
          <p className="font-mono text-xs tracking-[0.28em] text-bronze uppercase">
            STOA · THÀNH TRÌ NỘI TÂM
          </p>
          <h1 className="mt-3 font-display text-4xl font-medium tracking-[0.18em] text-alabaster uppercase sm:text-6xl">
            Pantheon 3D
          </h1>
        </header>

        <section className="basalt-surface mt-auto w-full max-w-2xl px-6 py-5 text-center">
          <p className="font-serif text-sm text-limestone">
            Phase 2 · Kiểm tra thế giới 3D &amp; 3 Custom GLSL Shaders (God-Ray, Bụi Vàng, Sương Mù)
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            {STAGES.map((stage) => {
              const isActive = activeStage === stage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => handleSelectStage(stage.id)}
                  className={`cursor-pointer border px-4 py-2 font-mono text-xs tracking-wider uppercase transition-colors duration-500 ${
                    isActive
                      ? 'border-bronze bg-bronze/15 text-torch'
                      : 'border-bronze/20 bg-obsidian/60 text-limestone hover:border-bronze/50 hover:text-alabaster'
                  }`}
                >
                  {stage.label}
                </button>
              );
            })}
          </div>
          <p className="mt-3 font-mono text-[11px] tracking-widest text-bronze/80 uppercase">
            {STAGES.find((s) => s.id === activeStage)?.subtitle}
          </p>
        </section>
      </main>
    </div>
  );
}

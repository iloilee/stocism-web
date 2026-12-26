export type SceneStage = 'hero' | 'zeno' | 'epictetus' | 'seneca' | 'marcus' | 'practice';

export const STAGE_ACCENTS: Record<SceneStage, string> = {
  hero: '#E6C27A',
  zeno: '#7FA69A',
  epictetus: '#D8DEE9',
  seneca: '#D48C46',
  marcus: '#C8A96A',
  practice: '#C8A96A',
};

export const STAGE_OFFSET_X: Record<SceneStage, number> = {
  hero: 0,
  zeno: 1.55,
  epictetus: -1.55,
  seneca: 1.55,
  marcus: -1.55,
  practice: 0,
};

export function getStageOffsetX(stage: SceneStage): number {
  if (typeof window !== 'undefined' && window.innerWidth < 1024) {
    return 0;
  }
  return STAGE_OFFSET_X[stage];
}

export interface SceneRuntimeState {
  scrollProgress: number;
  activeStage: SceneStage;
  pointerX: number;
  pointerY: number;
  dissolvePulse: number;
}

export const sceneState: SceneRuntimeState = {
  scrollProgress: 0,
  activeStage: 'hero',
  pointerX: 0,
  pointerY: 0,
  dissolvePulse: 0,
};

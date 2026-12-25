export type SceneStage = 'hero' | 'epictetus' | 'seneca' | 'marcus' | 'practice';

export const STAGE_ACCENTS: Record<SceneStage, string> = {
  hero: '#E6C27A',
  epictetus: '#D8DEE9',
  seneca: '#D48C46',
  marcus: '#C8A96A',
  practice: '#C8A96A',
};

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

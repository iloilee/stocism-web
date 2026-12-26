import { Component, type ReactNode, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import { STAGE_ACCENTS, sceneState, type SceneStage } from './sceneState';
import { PantheonGodRay } from './shaders/godRayShader';
import { GoldenDust } from './shaders/goldenDustShader';
import { TempleMist } from './shaders/templeMistShader';
import { TorchLight } from './objects/TorchLight';
import { MythicPedestal } from './objects/MythicPedestal';

function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function PantheonFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 bg-obsidian"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 60% 50% at 54% 18%, rgba(230, 194, 122, 0.14), rgba(10, 10, 9, 0.95) 70%)',
      }}
    />
  );
}

const STAGE_CAMERA: Record<SceneStage, { pos: [number, number, number]; look: [number, number, number] }> = {
  hero: { pos: [0, 0.75, 6.8], look: [0, 0.15, 0] },
  zeno: { pos: [0, 0.74, 5.45], look: [0, 0.2, 0] },
  epictetus: { pos: [0, 0.72, 5.45], look: [0, 0.2, 0] },
  seneca: { pos: [0, 0.78, 5.45], look: [0, 0.2, 0] },
  marcus: { pos: [0, 0.75, 5.35], look: [0, 0.2, 0] },
  practice: { pos: [0, 0.55, 7.6], look: [0, 0.1, 0] },
};

function CameraRig() {
  const goalPos = useRef(new THREE.Vector3(0, 0.75, 6.8));
  const goalLook = useRef(new THREE.Vector3(0, 0.15, 0));
  const currentLook = useRef(new THREE.Vector3(0, 0.15, 0));

  useFrame(({ camera }, delta) => {
    const dt = Math.min(delta, 0.05);
    const preset = STAGE_CAMERA[sceneState.activeStage];
    const scrollOffset = sceneState.scrollProgress * 0.45;

    goalPos.current.set(
      preset.pos[0] + sceneState.pointerX * 0.24,
      preset.pos[1] + sceneState.pointerY * 0.14 - scrollOffset * 0.2,
      preset.pos[2]
    );
    goalLook.current.set(preset.look[0], preset.look[1], preset.look[2]);

    const damp = 1 - Math.exp(-3.0 * dt);
    camera.position.lerp(goalPos.current, damp);
    currentLook.current.lerp(goalLook.current, damp);
    camera.lookAt(currentLook.current);
  });

  return null;
}

function StageAccentLight() {
  const lightRef = useRef<THREE.DirectionalLight>(null);
  const targetColor = useRef(new THREE.Color(STAGE_ACCENTS.hero));

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!lightRef.current) return;
    targetColor.current.set(STAGE_ACCENTS[sceneState.activeStage]);
    lightRef.current.color.lerp(targetColor.current, 1 - Math.exp(-2.5 * dt));
  });

  return (
    <directionalLight
      ref={lightRef}
      position={[-4, 3, 2]}
      intensity={1.15}
      color={STAGE_ACCENTS.hero}
    />
  );
}

export function PantheonScene() {
  const [webglOk, setWebglOk] = useState<boolean>(() => isWebGLAvailable());
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 768px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncMedia = () => {
      setIsMobile(mobileQuery.matches);
      setPrefersReducedMotion(motionQuery.matches);
    };

    syncMedia();
    mobileQuery.addEventListener('change', syncMedia);
    motionQuery.addEventListener('change', syncMedia);

    const onPointerMove = (e: PointerEvent) => {
      sceneState.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      sceneState.pointerY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      mobileQuery.removeEventListener('change', syncMedia);
      motionQuery.removeEventListener('change', syncMedia);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  if (!webglOk) {
    return <PantheonFallback />;
  }

  return (
    <CanvasErrorBoundary fallback={<PantheonFallback />}>
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.75]}
          shadows="percentage"
          camera={{ position: [0, 0.75, 6.8], fov: 42, near: 0.1, far: 50 }}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.05,
          }}
          onCreated={({ gl }) => {
            gl.outputColorSpace = THREE.SRGBColorSpace;
            gl.domElement.addEventListener(
              'webglcontextlost',
              (event) => {
                event.preventDefault();
                setWebglOk(false);
              },
              false
            );
          }}
        >
          <color attach="background" args={['#0A0A09']} />
          <fog attach="fog" args={['#0A0A09', 7, 20]} />

          {/* Chiaroscuro Lighting Rig */}
          <ambientLight intensity={0.26} color="#928B7E" />
          <spotLight
            position={[1.4, 8.5, 1.2]}
            angle={0.42}
            penumbra={0.85}
            intensity={32}
            color="#EAE4D6"
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <directionalLight position={[2.5, 3.2, 4.5]} intensity={1.35} color="#EFE7D8" />
          <directionalLight position={[4, 2, -4]} intensity={0.75} color="#D8DEE9" />
          <StageAccentLight />
          <TorchLight />

          <CameraRig />
          <PantheonGodRay />
          <GoldenDust isMobile={isMobile} />
          <TempleMist />
          <MythicPedestal />

          {!isMobile && !prefersReducedMotion && (
            <EffectComposer multisampling={0}>
              <Bloom
                mipmapBlur
                luminanceThreshold={0.78}
                intensity={0.4}
                radius={0.6}
              />
              <Vignette offset={0.28} darkness={0.68} />
            </EffectComposer>
          )}
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}

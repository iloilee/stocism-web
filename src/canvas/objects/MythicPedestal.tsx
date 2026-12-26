import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { getStageOffsetX, sceneState, type SceneStage } from '../sceneState';

type PhilosopherKey = 'zeno' | 'epictetus' | 'seneca' | 'marcus';

const MODEL_PATHS: Record<PhilosopherKey, string> = {
  zeno: '/models/zeno.glb',
  epictetus: '/models/epictetus.glb',
  seneca: '/models/seneca.glb',
  marcus: '/models/marcus.glb',
};

async function checkGlbExists(url: string): Promise<boolean> {
  try {
    const res = await fetch(url, { method: 'HEAD' });
    if (!res.ok) return false;
    const ct = res.headers.get('content-type') ?? '';
    return !ct.includes('text/html');
  } catch {
    return false;
  }
}

function createDarkMarbleTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#141311';
    ctx.fillRect(0, 0, size, size);

    // Subtle stone grain
    for (let i = 0; i < 3200; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const alpha = 0.02 + Math.random() * 0.04;
      ctx.fillStyle =
        Math.random() > 0.5
          ? `rgba(234, 228, 214, ${alpha})`
          : `rgba(10, 10, 9, ${alpha * 1.4})`;
      ctx.fillRect(x, y, 2, 2);
    }

    // Gold/limestone marble veins
    for (let v = 0; v < 14; v++) {
      ctx.beginPath();
      let x = Math.random() * size;
      let y = Math.random() * size;
      ctx.moveTo(x, y);
      for (let s = 0; s < 18; s++) {
        x += (Math.random() - 0.35) * 44;
        y += (Math.random() - 0.35) * 44;
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle =
        v % 3 === 0
          ? 'rgba(200, 169, 106, 0.14)'
          : 'rgba(146, 139, 126, 0.10)';
      ctx.lineWidth = 0.6 + Math.random() * 1.4;
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

interface LoadedBustProps {
  url: string;
  marbleMaterial: THREE.MeshStandardMaterial;
}

function LoadedBust({ url, marbleMaterial }: LoadedBustProps) {
  const { scene } = useGLTF(url);
  const groupRef = useRef<THREE.Group>(null);
  const elapsedRef = useRef(0);

  const cloned = useMemo(() => {
    const copy = scene.clone(true);
    copy.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.material = marbleMaterial;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });
    return copy;
  }, [scene, marbleMaterial]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    elapsedRef.current += dt;
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(elapsedRef.current * 0.35) * 0.14;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.94, 0]}>
      <primitive object={cloned} />
    </group>
  );
}

export function MythicPedestal() {
  const rootRef = useRef<THREE.Group>(null);
  const heroGroupRef = useRef<THREE.Group>(null);
  const zenoGroupRef = useRef<THREE.Group>(null);
  const epictetusGroupRef = useRef<THREE.Group>(null);
  const senecaGroupRef = useRef<THREE.Group>(null);
  const marcusGroupRef = useRef<THREE.Group>(null);

  const armillaryOuterRef = useRef<THREE.Mesh>(null);
  const armillaryMidRef = useRef<THREE.Mesh>(null);
  const armillaryInnerRef = useRef<THREE.Mesh>(null);

  const [availableGlb, setAvailableGlb] = useState<Record<PhilosopherKey, boolean>>({
    zeno: false,
    epictetus: false,
    seneca: false,
    marcus: false,
  });
  const [activeStageSnap, setActiveStageSnap] = useState<SceneStage>('hero');

  useEffect(() => {
    let mounted = true;
    (async () => {
      const [ze, ep, se, ma] = await Promise.all([
        checkGlbExists(MODEL_PATHS.zeno),
        checkGlbExists(MODEL_PATHS.epictetus),
        checkGlbExists(MODEL_PATHS.seneca),
        checkGlbExists(MODEL_PATHS.marcus),
      ]);
      if (mounted) {
        setAvailableGlb({ zeno: ze, epictetus: ep, seneca: se, marcus: ma });
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const marbleTexture = useMemo(() => createDarkMarbleTexture(), []);

  const materials = useMemo(() => {
    const marble = new THREE.MeshStandardMaterial({
      map: marbleTexture,
      color: new THREE.Color('#2B2823'),
      roughness: 0.42,
      metalness: 0.08,
    });
    const sculptMarble = new THREE.MeshStandardMaterial({
      map: marbleTexture,
      color: new THREE.Color('#8A8072'),
      roughness: 0.48,
      metalness: 0.08,
    });
    const bronze = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#C8A96A'),
      roughness: 0.28,
      metalness: 0.88,
    });
    const verdigris = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#7FA69A'),
      roughness: 0.28,
      metalness: 0.84,
      emissive: new THREE.Color('#7FA69A'),
      emissiveIntensity: 0.08,
    });
    const platinum = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#D8DEE9'),
      roughness: 0.24,
      metalness: 0.86,
      emissive: new THREE.Color('#D8DEE9'),
      emissiveIntensity: 0.08,
    });
    const amber = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#D48C46'),
      roughness: 0.26,
      metalness: 0.85,
      emissive: new THREE.Color('#D48C46'),
      emissiveIntensity: 0.1,
    });
    const obsidianCore = new THREE.MeshStandardMaterial({
      map: marbleTexture,
      color: new THREE.Color('#181614'),
      roughness: 0.22,
      metalness: 0.35,
    });
    return { marble, sculptMarble, bronze, verdigris, platinum, amber, obsidianCore };
  }, [marbleTexture]);

  useEffect(() => {
    return () => {
      marbleTexture.dispose();
      materials.marble.dispose();
      materials.sculptMarble.dispose();
      materials.bronze.dispose();
      materials.verdigris.dispose();
      materials.platinum.dispose();
      materials.amber.dispose();
      materials.obsidianCore.dispose();
    };
  }, [marbleTexture, materials]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const stage = sceneState.activeStage;
    if (stage !== activeStageSnap) {
      setActiveStageSnap(stage);
    }

    // Clamped dignified pointer parallax + horizontal stage framing on pedestal root
    if (rootRef.current) {
      const targetRotY = sceneState.pointerX * 0.14;
      const targetRotX = -sceneState.pointerY * 0.05;
      const damp = 1 - Math.exp(-3.5 * dt);
      rootRef.current.rotation.y += (targetRotY - rootRef.current.rotation.y) * damp;
      rootRef.current.rotation.x += (targetRotX - rootRef.current.rotation.x) * damp;

      const targetX = getStageOffsetX(stage);
      rootRef.current.position.x +=
        (targetX - rootRef.current.position.x) * (1 - Math.exp(-3.2 * dt));
    }

    // Armillary Sphere golden-ratio rotation
    if (armillaryOuterRef.current) {
      armillaryOuterRef.current.rotation.y += dt * 0.22;
      armillaryOuterRef.current.rotation.x += dt * 0.09;
    }
    if (armillaryMidRef.current) {
      armillaryMidRef.current.rotation.z -= dt * 0.17;
      armillaryMidRef.current.rotation.y += dt * 0.11;
    }
    if (armillaryInnerRef.current) {
      armillaryInnerRef.current.rotation.x += dt * 0.26;
    }

    // Cross-scale assemblies smoothly based on activeStage
    const isHero = stage === 'hero' || stage === 'practice';
    const showGlbForStage =
      (stage === 'zeno' && availableGlb.zeno) ||
      (stage === 'epictetus' && availableGlb.epictetus) ||
      (stage === 'seneca' && availableGlb.seneca) ||
      (stage === 'marcus' && availableGlb.marcus);

    const targets: Array<[THREE.Group | null, boolean]> = [
      [heroGroupRef.current, isHero && !showGlbForStage],
      [zenoGroupRef.current, stage === 'zeno' && !availableGlb.zeno],
      [epictetusGroupRef.current, stage === 'epictetus' && !availableGlb.epictetus],
      [senecaGroupRef.current, stage === 'seneca' && !availableGlb.seneca],
      [marcusGroupRef.current, stage === 'marcus' && !availableGlb.marcus],
    ];

    const scaleDamp = 1 - Math.exp(-5.0 * dt);
    for (const [group, visible] of targets) {
      if (!group) continue;
      const goal = visible ? 1 : 0.0001;
      const next = group.scale.x + (goal - group.scale.x) * scaleDamp;
      group.scale.setScalar(next);
      group.visible = next > 0.01;
      if (group.visible && group !== heroGroupRef.current) {
        group.rotation.y += dt * 0.18;
      }
    }
  });

  const activeGlbKey: PhilosopherKey | null =
    activeStageSnap === 'zeno' && availableGlb.zeno
      ? 'zeno'
      : activeStageSnap === 'epictetus' && availableGlb.epictetus
        ? 'epictetus'
        : activeStageSnap === 'seneca' && availableGlb.seneca
          ? 'seneca'
          : activeStageSnap === 'marcus' && availableGlb.marcus
            ? 'marcus'
            : null;

  return (
    <group ref={rootRef} position={[0, -0.35, 0]}>
      {/* Roman Fluted Marble Pedestal */}
      <group position={[0, -1.65, 0]}>
        <mesh material={materials.marble} receiveShadow castShadow position={[0, 0, 0]}>
          <cylinderGeometry args={[0.92, 1.04, 1.35, 24]} />
        </mesh>
        <mesh material={materials.marble} receiveShadow position={[0, -0.78, 0]}>
          <cylinderGeometry args={[1.22, 1.32, 0.24, 32]} />
        </mesh>
        <mesh material={materials.bronze} position={[0, 0.7, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.96, 0.035, 16, 48]} />
        </mesh>
        <mesh material={materials.bronze} position={[0, -0.64, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.1, 0.025, 16, 48]} />
        </mesh>
      </group>

      {/* Optional real .glb bust when placed in public/models/ */}
      {activeGlbKey && (
        <Suspense fallback={null}>
          <LoadedBust url={MODEL_PATHS[activeGlbKey]} marbleMaterial={materials.sculptMarble} />
        </Suspense>
      )}

      {/* 1. Hero / Practice: Classical Bronze Armillary Sphere */}
      <group ref={heroGroupRef} position={[0, 0.65, 0]}>
        <mesh material={materials.obsidianCore} castShadow receiveShadow>
          <icosahedronGeometry args={[0.42, 1]} />
        </mesh>
        <mesh ref={armillaryOuterRef} material={materials.bronze} castShadow>
          <torusGeometry args={[1.18, 0.028, 20, 72]} />
        </mesh>
        <mesh
          ref={armillaryMidRef}
          material={materials.bronze}
          rotation={[Math.PI / 3, 0.4, 0]}
          castShadow
        >
          <torusGeometry args={[0.94, 0.022, 18, 64]} />
        </mesh>
        <mesh
          ref={armillaryInnerRef}
          material={materials.bronze}
          rotation={[0.2, Math.PI / 2.5, Math.PI / 4]}
          castShadow
        >
          <torusGeometry args={[0.7, 0.018, 16, 56]} />
        </mesh>
      </group>

      {/* 2. Zeno of Citium: Stoa Poikile Portico & Maritime Compass */}
      <group ref={zenoGroupRef} position={[0, 0.65, 0]} scale={0.0001} visible={false}>
        <mesh material={materials.verdigris} castShadow>
          <cylinderGeometry args={[0.24, 0.28, 1.15, 16]} />
        </mesh>
        <mesh material={materials.bronze} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.88, 0.028, 18, 64]} />
        </mesh>
        <mesh material={materials.verdigris} rotation={[0.4, 0.5, 0]} castShadow>
          <torusGeometry args={[1.14, 0.02, 16, 64]} />
        </mesh>
        <mesh material={materials.obsidianCore} position={[0, 0.72, 0]} castShadow>
          <octahedronGeometry args={[0.22, 0]} />
        </mesh>
      </group>

      {/* 3. Epictetus: Unchained Concentric Platinum Rings */}
      <group ref={epictetusGroupRef} position={[0, 0.65, 0]} scale={0.0001} visible={false}>
        <mesh material={materials.platinum} castShadow>
          <torusGeometry args={[0.62, 0.032, 20, 64]} />
        </mesh>
        <mesh material={materials.platinum} rotation={[0.45, 0.3, 0.2]} castShadow>
          <torusGeometry args={[0.98, 0.026, 16, 48, Math.PI * 1.45]} />
        </mesh>
        <mesh material={materials.bronze} rotation={[-0.45, -0.4, 2.2]} castShadow>
          <torusGeometry args={[1.22, 0.02, 16, 48, Math.PI * 1.15]} />
        </mesh>
        <mesh material={materials.obsidianCore} castShadow>
          <octahedronGeometry args={[0.3, 0]} />
        </mesh>
      </group>

      {/* 3. Seneca: Temporal Bronze Hourglass & Meridian Arc */}
      <group ref={senecaGroupRef} position={[0, 0.65, 0]} scale={0.0001} visible={false}>
        <mesh material={materials.amber} position={[0, 0.48, 0]} rotation={[Math.PI, 0, 0]} castShadow>
          <coneGeometry args={[0.56, 0.88, 24, 1, true]} />
        </mesh>
        <mesh material={materials.amber} position={[0, -0.48, 0]} castShadow>
          <coneGeometry args={[0.56, 0.88, 24, 1, true]} />
        </mesh>
        <mesh material={materials.bronze} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.72, 0.024, 16, 56]} />
        </mesh>
        <mesh material={materials.bronze} rotation={[0.3, 0, 0]} castShadow>
          <torusGeometry args={[1.12, 0.02, 16, 64, Math.PI * 1.65]} />
        </mesh>
      </group>

      {/* 4. Marcus Aurelius: Imperial Cosmic Sphere & Laurel Crown */}
      <group ref={marcusGroupRef} position={[0, 0.65, 0]} scale={0.0001} visible={false}>
        <mesh material={materials.obsidianCore} castShadow receiveShadow>
          <sphereGeometry args={[0.56, 36, 36]} />
        </mesh>
        <mesh material={materials.bronze} rotation={[Math.PI / 2 - 0.18, 0.1, 0]} castShadow>
          <torusGeometry args={[0.92, 0.04, 18, 64]} />
        </mesh>
        <mesh material={materials.bronze} rotation={[0.35, 0.6, 0]} castShadow>
          <torusGeometry args={[1.18, 0.018, 16, 64]} />
        </mesh>
        <mesh material={materials.bronze} position={[0, 0.78, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.36, 0.026, 12, 36]} />
        </mesh>
      </group>
    </group>
  );
}

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { sceneState } from '../sceneState';

export function TorchLight() {
  const lightRef = useRef<THREE.PointLight>(null);
  const elapsedRef = useRef(0);
  const targetPos = useRef(new THREE.Vector3(1.5, 1.2, 3.6));

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    elapsedRef.current += dt;
    const light = lightRef.current;
    if (!light) return;

    targetPos.current.set(
      sceneState.pointerX * 3.4,
      0.8 + sceneState.pointerY * 1.9,
      3.5
    );

    light.position.lerp(targetPos.current, 1 - Math.exp(-4.5 * dt));

    // Subtle organic torchlight flicker
    const t = elapsedRef.current;
    light.intensity =
      4.4 + Math.sin(t * 7.3) * 0.18 + Math.cos(t * 13.1) * 0.1;
  });

  return (
    <pointLight
      ref={lightRef}
      color="#E6C27A"
      intensity={4.4}
      distance={14}
      decay={1.8}
      position={[1.5, 1.2, 3.5]}
    />
  );
}

import { createElement, useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { STAGE_ACCENTS, sceneState } from '../sceneState';

const DUST_VERT = /* glsl */ `
  attribute float aScale;
  attribute float aPhase;
  attribute float aSpeed;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uPointer;
  uniform float uPulse;

  varying float vAlpha;

  void main() {
    vec3 pos = position;

    // Slow 3D sinusoidal drift & gentle upward thermal current
    float t = uTime * aSpeed + aPhase;
    pos.x += sin(t * 0.7 + pos.y * 0.45) * 0.28;
    pos.z += cos(t * 0.6 + pos.x * 0.4) * 0.28;
    pos.y = mod(pos.y + uTime * aSpeed * 0.14 + 4.5, 9.0) - 4.5;

    // Subtle pointer swirl/repulsion in normalized view plane
    vec2 pointerWorld = uPointer * vec2(4.2, 2.8);
    vec2 toParticle = pos.xy - pointerWorld;
    float dist = length(toParticle) + 0.001;
    float influence = smoothstep(2.4, 0.0, dist);
    pos.xy += normalize(toParticle) * influence * (0.28 + uPulse * 0.65);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float size = aScale * uPixelRatio * (1.0 + uPulse * 0.45);
    gl_PointSize = clamp(size * (18.0 / max(-mvPosition.z, 1.0)), 1.5, 22.0);

    // Twinkle softly with phase
    vAlpha = 0.28 + 0.42 * (0.5 + 0.5 * sin(t * 1.3));
  }
`;

const DUST_FRAG = /* glsl */ `
  precision highp float;

  uniform vec3 uColor;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float soft = smoothstep(0.5, 0.05, d);
    gl_FragColor = vec4(uColor, soft * soft * vAlpha);
  }
`;

interface GoldenDustProps {
  isMobile: boolean;
}

export function GoldenDust({ isMobile }: GoldenDustProps) {
  const count = isMobile ? 700 : 2200;
  const { gl } = useThree();
  const targetColor = useMemo(() => new THREE.Color(STAGE_ACCENTS.hero), []);
  const pointerVec = useMemo(() => new THREE.Vector2(0, 0), []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const phases = new Float32Array(count);
    const speeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const radius = 1.1 + Math.random() * 6.8;
      const theta = Math.random() * Math.PI * 2;
      positions[i3] = Math.cos(theta) * radius;
      positions[i3 + 1] = (Math.random() - 0.5) * 9.0;
      positions[i3 + 2] = Math.sin(theta) * radius - 1.2;

      scales[i] = 0.8 + Math.random() * 2.2;
      phases[i] = Math.random() * Math.PI * 2;
      speeds[i] = 0.35 + Math.random() * 0.65;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
    return geo;
  }, [count]);

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(gl.getPixelRatio(), 1.75) },
        uColor: { value: new THREE.Color(STAGE_ACCENTS.hero) },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uPulse: { value: 0 },
      },
      vertexShader: DUST_VERT,
      fragmentShader: DUST_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
  }, [gl]);

  const matRef = useRef(material);
  matRef.current = material;

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const mat = matRef.current;
    mat.uniforms.uTime.value += dt;

    pointerVec.set(sceneState.pointerX, sceneState.pointerY);
    (mat.uniforms.uPointer.value as THREE.Vector2).lerp(
      pointerVec,
      1 - Math.exp(-5.0 * dt)
    );

    if (sceneState.dissolvePulse > 0.001) {
      sceneState.dissolvePulse = Math.max(0, sceneState.dissolvePulse - dt * 0.75);
    }
    mat.uniforms.uPulse.value = sceneState.dissolvePulse;

    targetColor.set(STAGE_ACCENTS[sceneState.activeStage]);
    (mat.uniforms.uColor.value as THREE.Color).lerp(
      targetColor,
      1 - Math.exp(-2.0 * dt)
    );
  });

  return createElement('points', {
    geometry,
    material,
    renderOrder: 2,
  });
}

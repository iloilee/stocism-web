import { createElement, useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { STAGE_ACCENTS, sceneState } from '../sceneState';

const MIST_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const MIST_FRAG = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec3 uColor;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 centered = vUv - 0.5;
    float radial = smoothstep(0.5, 0.12, length(centered));

    vec2 p = vUv * 4.2;
    vec2 q = vec2(
      fbm(p + vec2(uTime * 0.025, -uTime * 0.015)),
      fbm(p + vec2(4.7, 1.9) - vec2(uTime * 0.018, uTime * 0.02))
    );
    float mist = fbm(p + 2.2 * q + vec2(uTime * 0.015));

    float density = smoothstep(0.28, 0.82, mist) * radial * 0.34;
    vec3 mistColor = mix(vec3(0.06, 0.055, 0.05), uColor * 0.32, 0.45);
    gl_FragColor = vec4(mistColor, density);
  }
`;

export function TempleMist() {
  const targetColor = useMemo(() => new THREE.Color(STAGE_ACCENTS.hero), []);
  const geometry = useMemo(() => new THREE.PlaneGeometry(26, 26, 1, 1), []);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uColor: { value: new THREE.Color(STAGE_ACCENTS.hero) },
        },
        vertexShader: MIST_VERT,
        fragmentShader: MIST_FRAG,
        transparent: true,
        depthWrite: false,
      }),
    []
  );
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
    targetColor.set(STAGE_ACCENTS[sceneState.activeStage]);
    (mat.uniforms.uColor.value as THREE.Color).lerp(targetColor, 1 - Math.exp(-1.8 * dt));
  });

  return createElement('mesh', {
    geometry,
    material,
    position: [0, -2.45, -1.0],
    rotation: [-Math.PI / 2, 0, 0],
    renderOrder: 0,
  });
}

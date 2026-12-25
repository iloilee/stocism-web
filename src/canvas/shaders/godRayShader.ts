import { createElement, useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { STAGE_ACCENTS, getStageOffsetX, sceneState } from '../sceneState';

const GOD_RAY_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const GOD_RAY_FRAG = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec3 uColor;
  uniform float uIntensity;

  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;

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

  void main() {
    // Soft Fresnel falloff so cylinder edges dissolve into obsidian darkness
    float ndotv = abs(dot(normalize(vNormalWorld), normalize(vViewDir)));
    float edgeFade = pow(ndotv, 1.65);

    // Vertical attenuation from upper Pantheon oculus (vUv.y = 1) down to temple floor (vUv.y = 0)
    float topFade = smoothstep(1.0, 0.82, vUv.y);
    float bottomFade = smoothstep(0.0, 0.45, vUv.y);
    float vertical = topFade * bottomFade * (0.45 + 0.55 * vUv.y);

    // Drifting volumetric light shafts
    float ray1 = noise(vec2(vUv.x * 12.0 + uTime * 0.06, vUv.y * 1.8 - uTime * 0.03));
    float ray2 = noise(vec2(vUv.x * 24.0 - uTime * 0.04, vUv.y * 3.0 + uTime * 0.02));
    float shafts = 0.55 + 0.45 * (ray1 * 0.65 + ray2 * 0.35);

    float alpha = edgeFade * vertical * shafts * uIntensity;
    gl_FragColor = vec4(uColor, clamp(alpha, 0.0, 0.42));
  }
`;

export function createGodRayMaterial(colorHex = '#E6C27A'): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(colorHex) },
      uIntensity: { value: 0.28 },
    },
    vertexShader: GOD_RAY_VERT,
    fragmentShader: GOD_RAY_FRAG,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
}

export function PantheonGodRay() {
  const targetColor = useMemo(() => new THREE.Color(STAGE_ACCENTS.hero), []);
  const geometry = useMemo(
    () => new THREE.CylinderGeometry(0.85, 4.4, 13, 48, 1, true),
    []
  );
  const material = useMemo(() => createGodRayMaterial(STAGE_ACCENTS.hero), []);
  const matRef = useRef(material);
  const meshRef = useRef<THREE.Mesh>(null);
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
    (mat.uniforms.uColor.value as THREE.Color).lerp(targetColor, 1 - Math.exp(-2.2 * dt));

    if (meshRef.current) {
      const targetX = getStageOffsetX(sceneState.activeStage) + 0.55;
      meshRef.current.position.x +=
        (targetX - meshRef.current.position.x) * (1 - Math.exp(-3.0 * dt));
    }
  });

  return createElement('mesh', {
    ref: meshRef,
    geometry,
    material,
    position: [0.55, 3.6, -1.1],
    rotation: [0.08, 0, -0.18],
    renderOrder: 1,
  });
}

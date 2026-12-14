'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const GLOBE_RADIUS = 2.18;

const HUB_COORDS: Array<[number, number]> = [
  [37.77, -122.41],
  [40.71, -74.0],
  [32.78, -96.8],
  [51.51, -0.13],
  [50.11, 8.68],
  [24.71, 46.67],
  [25.2, 55.27],
  [17.38, 78.48],
  [1.35, 103.82],
  [35.68, 139.76],
];

const ARC_PAIRS: Array<[number, number]> = [
  [0, 1],
  [1, 3],
  [2, 1],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 7],
  [7, 8],
  [8, 9],
  [3, 5],
  [1, 4],
  [0, 9],
];

function latLonToVector3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

function isLandMass(lat: number, lon: number): boolean {
  const n1 = Math.sin(lat * 0.08 + 0.6) * Math.cos(lon * 0.055 - 0.3);
  const n2 = Math.sin((lat - 18) * 0.14) * Math.sin((lon + 30) * 0.09);
  const n3 = Math.cos(lat * 0.22 + lon * 0.13) * 0.45;
  const polarPenalty = Math.abs(lat) > 68 ? -0.55 : 0;
  return n1 + n2 * 0.7 + n3 + polarPenalty > 0.22;
}

const STUDIO_GLOBE_VERTEX = `
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const STUDIO_GLOBE_FRAGMENT = `
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec2 vUv;
  void main() {
    vec3 lightDir = normalize(vec3(-0.55, 0.72, 0.65));
    float diff = clamp(dot(vNormal, lightDir) * 0.5 + 0.5, 0.0, 1.0);
    float rim = 1.0 - max(dot(vNormal, vViewDir), 0.0);
    float fresnel = pow(rim, 2.8);

    // Bright porcelain & architectural cool-stone studio shading
    vec3 shadowTone = vec3(0.875, 0.902, 0.910);
    vec3 midTone = vec3(0.955, 0.968, 0.972);
    vec3 highlightTone = vec3(0.992, 0.996, 0.996);
    vec3 icaTeal = vec3(0.220, 0.749, 0.698);

    vec3 color = mix(shadowTone, midTone, smoothstep(0.15, 0.65, diff));
    color = mix(color, highlightTone, smoothstep(0.65, 1.0, diff));

    // Delicate latitude lines
    float latLine = smoothstep(0.99, 1.0, abs(sin(vUv.y * 3.14159 * 18.0)));
    color = mix(color, vec3(0.76, 0.81, 0.82), latLine * 0.35);

    // Soft teal atmospheric limb reflection
    color = mix(color, icaTeal, fresnel * 0.22);

    gl_FragColor = vec4(color, 0.98);
  }
`;

function NetworkArcs({ reducedMotion }: { reducedMotion: boolean }) {
  const pulseRef = useRef<THREE.Points>(null);

  const { arcLines, curves } = useMemo(() => {
    const computedCurves: THREE.QuadraticBezierCurve3[] = [];
    const lines: THREE.BufferGeometry[] = [];

    ARC_PAIRS.forEach(([startIdx, endIdx]) => {
      const start = latLonToVector3(
        HUB_COORDS[startIdx][0],
        HUB_COORDS[startIdx][1],
        GLOBE_RADIUS + 0.014
      );
      const end = latLonToVector3(
        HUB_COORDS[endIdx][0],
        HUB_COORDS[endIdx][1],
        GLOBE_RADIUS + 0.014
      );
      const distance = start.distanceTo(end);
      const mid = start.clone().add(end).multiplyScalar(0.5);
      mid.normalize().multiplyScalar(GLOBE_RADIUS + 0.24 + distance * 0.14);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      computedCurves.push(curve);
      const points = curve.getPoints(48);
      const geom = new THREE.BufferGeometry().setFromPoints(points);
      lines.push(geom);
    });

    return { arcLines: lines, curves: computedCurves };
  }, []);

  const pulsePositions = useMemo(
    () => new Float32Array(curves.length * 3),
    [curves.length]
  );

  useFrame(({ clock }) => {
    if (!pulseRef.current) return;
    const tBase = reducedMotion ? 0.35 : clock.getElapsedTime() * 0.22;
    const attr = pulseRef.current.geometry.attributes
      .position as THREE.BufferAttribute;

    curves.forEach((curve, i) => {
      const t = (tBase + i * 0.17) % 1;
      const pt = curve.getPoint(t);
      attr.setXYZ(i, pt.x, pt.y, pt.z);
    });
    attr.needsUpdate = true;
  });

  return (
    <group>
      {arcLines.map((geom, idx) => (
        <line key={idx}>
          <primitive object={geom} attach="geometry" />
          <lineBasicMaterial
            color={idx % 2 === 0 ? '#38BFB2' : '#7BA6A3'}
            transparent
            opacity={idx % 2 === 0 ? 0.55 : 0.32}
          />
        </line>
      ))}

      <points ref={pulseRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[pulsePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#248F84"
          size={0.07}
          transparent
          opacity={0.95}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}

interface GlobeCoreProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
  isDesktop: boolean;
  reducedMotion: boolean;
}

function GlobeCore({
  pointerRef,
  scrollProgressRef,
  isDesktop,
  reducedMotion,
}: GlobeCoreProps) {
  const stageGroupRef = useRef<THREE.Group>(null);
  const globeGroupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);

  const { landPositions, gridPositions, hubPositions } = useMemo(() => {
    const land: number[] = [];
    const grid: number[] = [];
    const totalPoints = 2400;
    const goldenRatio = (1 + Math.sqrt(5)) / 2;

    for (let i = 0; i < totalPoints; i++) {
      const y = 1 - (i / (totalPoints - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = (2 * Math.PI * i) / goldenRatio;

      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      const lat = Math.asin(y) * (180 / Math.PI);
      const lon = Math.atan2(z, x) * (180 / Math.PI);

      if (isLandMass(lat, lon)) {
        land.push(
          x * (GLOBE_RADIUS + 0.012),
          y * (GLOBE_RADIUS + 0.012),
          z * (GLOBE_RADIUS + 0.012)
        );
      } else if (i % 4 === 0) {
        grid.push(
          x * (GLOBE_RADIUS + 0.005),
          y * (GLOBE_RADIUS + 0.005),
          z * (GLOBE_RADIUS + 0.005)
        );
      }
    }

    const hubs: number[] = [];
    HUB_COORDS.forEach(([lat, lon]) => {
      const v = latLonToVector3(lat, lon, GLOBE_RADIUS + 0.024);
      hubs.push(v.x, v.y, v.z);
    });

    return {
      landPositions: new Float32Array(land),
      gridPositions: new Float32Array(grid),
      hubPositions: new Float32Array(hubs),
    };
  }, []);

  const surfaceUniforms = useMemo(() => ({}), []);

  useFrame((_, delta) => {
    const p = scrollProgressRef.current;

    if (stageGroupRef.current) {
      // Shift smoothly toward the right and slightly reduce scale as user scrolls
      const targetX = isDesktop ? p * 1.48 + pointerRef.current.x * 0.1 : pointerRef.current.x * 0.06;
      const targetY = isDesktop ? p * -0.08 : p * 0.12;
      const targetScale = isDesktop ? 1.08 - p * 0.22 : 0.88 - p * 0.12;

      stageGroupRef.current.position.x = THREE.MathUtils.lerp(
        stageGroupRef.current.position.x,
        targetX,
        0.08
      );
      stageGroupRef.current.position.y = THREE.MathUtils.lerp(
        stageGroupRef.current.position.y,
        targetY,
        0.08
      );
      stageGroupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(stageGroupRef.current.scale.x, targetScale, 0.08)
      );
    }

    if (globeGroupRef.current) {
      const targetRotX = 0.22 + pointerRef.current.y * 0.12 + p * 0.18;
      if (!reducedMotion) {
        globeGroupRef.current.rotation.y += delta * 0.065;
      }
      globeGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        globeGroupRef.current.rotation.x,
        targetRotX,
        0.05
      );
    }

    if (!reducedMotion) {
      if (outerRingRef.current) outerRingRef.current.rotation.z += delta * 0.025;
      if (innerRingRef.current) innerRingRef.current.rotation.z -= delta * 0.038;
    }
  });

  return (
    <group ref={stageGroupRef} scale={[1.08, 1.08, 1.08]}>
      <group ref={globeGroupRef} rotation={[0.22, -0.55, -0.1]}>
        {/* Porcelain & Studio Shaded Earth Core */}
        <mesh>
          <sphereGeometry args={[GLOBE_RADIUS, 64, 64]} />
          <shaderMaterial
            vertexShader={STUDIO_GLOBE_VERTEX}
            fragmentShader={STUDIO_GLOBE_FRAGMENT}
            uniforms={surfaceUniforms}
            transparent
          />
        </mesh>

        {/* Fine architectural meridian wireframe */}
        <mesh>
          <sphereGeometry args={[GLOBE_RADIUS + 0.004, 24, 16]} />
          <meshBasicMaterial
            color="#B8C4C6"
            wireframe
            transparent
            opacity={0.28}
          />
        </mesh>

        {/* Continental charcoal dots */}
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[landPositions, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            color="#2C3438"
            size={0.028}
            transparent
            opacity={0.55}
            sizeAttenuation
            depthWrite={false}
          />
        </points>

        {/* Subtle ocean grid points */}
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[gridPositions, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            color="#9BA5A8"
            size={0.015}
            transparent
            opacity={0.35}
            sizeAttenuation
            depthWrite={false}
          />
        </points>

        {/* Global enterprise hubs in ICA teal */}
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[hubPositions, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            color="#38BFB2"
            size={0.09}
            transparent
            opacity={0.95}
            sizeAttenuation
            depthWrite={false}
          />
        </points>

        <NetworkArcs reducedMotion={reducedMotion} />
      </group>

      {/* Delicate orbital trajectories */}
      <mesh ref={outerRingRef} rotation={[1.28, 0.35, 0.2]}>
        <torusGeometry args={[GLOBE_RADIUS + 0.56, 0.004, 8, 128]} />
        <meshBasicMaterial color="#38BFB2" transparent opacity={0.42} />
      </mesh>

      <mesh ref={innerRingRef} rotation={[1.95, -0.45, 0.5]}>
        <torusGeometry args={[GLOBE_RADIUS + 0.34, 0.003, 8, 128]} />
        <meshBasicMaterial color="#B9C2C4" transparent opacity={0.55} />
      </mesh>
    </group>
  );
}

interface EnterpriseGlobeSceneProps {
  scrollProgressRef?: React.MutableRefObject<number>;
}

export function EnterpriseGlobeScene({
  scrollProgressRef: externalScrollRef,
}: EnterpriseGlobeSceneProps) {
  const pointerRef = useRef({ x: 0, y: 0 });
  const internalScrollRef = useRef(0);
  const scrollRef = externalScrollRef ?? internalScrollRef;

  const [reducedMotion, setReducedMotion] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mqMotion.matches);
    const onMotionChange = (e: MediaQueryListEvent) =>
      setReducedMotion(e.matches);
    mqMotion.addEventListener('change', onMotionChange);

    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    setIsDesktop(mqDesktop.matches);
    const onDesktopChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mqDesktop.addEventListener('change', onDesktopChange);

    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!gl) setWebglReady(false);
    } catch {
      setWebglReady(false);
    }

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerRef.current = { x: nx, y: ny };
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    return () => {
      mqMotion.removeEventListener('change', onMotionChange);
      mqDesktop.removeEventListener('change', onDesktopChange);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  if (!webglReady) {
    return (
      <div
        className="w-full h-full flex items-center justify-center"
        aria-hidden="true"
      >
        <div className="w-[380px] h-[380px] rounded-full border border-teal/40 bg-alabaster flex items-center justify-center">
          <div className="w-[260px] h-[260px] rounded-full border border-hairline border-dashed" />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.05, 6.4], fov: 42 }}
        dpr={[1, 1.75]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[-4, 5, 5]} intensity={1.1} color="#FFFFFF" />
        <pointLight position={[4, -2, 3]} intensity={0.4} color="#38BFB2" />
        <GlobeCore
          pointerRef={pointerRef}
          scrollProgressRef={scrollRef}
          isDesktop={isDesktop}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </div>
  );
}

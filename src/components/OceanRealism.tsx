import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/* ==========================================================
   OCEAN REALISM
   - WaterSurface: gently rippling top "ceiling" of the sea
   - LightShafts : god-rays that drift with scroll/time
   - SiltDrift   : slow particles giving depth/scale
   - MoaiStatue  : bioluminescent ancient stone head
   ========================================================== */

/* ---------- WATER SURFACE (top of the ocean) ---------- */
export function WaterSurface() {
  const ref = useRef<THREE.Mesh>(null!);
  const mat = useRef<THREE.ShaderMaterial>(null!);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color("#7dd3fc") },
      uColorB: { value: new THREE.Color("#0c4a6e") },
    }),
    []
  );

  useFrame((state) => {
    if (mat.current) mat.current.uniforms.uTime.value = state.clock.elapsedTime;
  });

  return (
    <mesh ref={ref} position={[0, 22, -40]} rotation={[-Math.PI / 2.05, 0, 0]}>
      <planeGeometry args={[260, 260, 64, 64]} />
      <shaderMaterial
        ref={mat}
        transparent
        side={THREE.DoubleSide}
        uniforms={uniforms}
        vertexShader={`
          uniform float uTime;
          varying vec2 vUv;
          varying float vWave;
          void main() {
            vUv = uv;
            vec3 p = position;
            float w =
              sin(p.x * 0.18 + uTime * 0.9) * 0.6 +
              cos(p.y * 0.22 + uTime * 0.7) * 0.5 +
              sin((p.x + p.y) * 0.12 + uTime * 0.4) * 0.4;
            p.z += w;
            vWave = w;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
          }
        `}
        fragmentShader={`
          uniform vec3 uColorA;
          uniform vec3 uColorB;
          uniform float uTime;
          varying vec2 vUv;
          varying float vWave;
          void main() {
            float caustic = 0.5 + 0.5 * sin(vUv.x * 30.0 + uTime * 1.2)
                                * cos(vUv.y * 28.0 + uTime * 0.8);
            float edge = smoothstep(0.0, 0.4, distance(vUv, vec2(0.5)));
            vec3 c = mix(uColorA, uColorB, edge * 0.85);
            c += vec3(caustic * 0.18);
            float a = 0.55 + vWave * 0.05;
            gl_FragColor = vec4(c, a);
          }
        `}
      />
    </mesh>
  );
}

/* ---------- GOD RAYS / LIGHT SHAFTS ---------- */
export function LightShafts() {
  const group = useRef<THREE.Group>(null!);
  const shafts = useMemo(
    () =>
      Array.from({ length: 14 }).map((_, i) => ({
        x: (i - 7) * 8 + (Math.random() - 0.5) * 4,
        z: -30 - Math.random() * 60,
        scale: 0.6 + Math.random() * 1.4,
        sway: Math.random() * Math.PI * 2,
      })),
    []
  );

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.children.forEach((c, i) => {
      const s = shafts[i];
      c.rotation.z = Math.sin(t * 0.15 + s.sway) * 0.06;
      (c as THREE.Mesh).position.x = s.x + Math.sin(t * 0.1 + s.sway) * 0.6;
    });
  });

  return (
    <group ref={group} position={[0, 14, 0]}>
      {shafts.map((s, i) => (
        <mesh key={i} position={[s.x, 0, s.z]} rotation={[0, 0, 0.05]}>
          <planeGeometry args={[2.4 * s.scale, 36, 1, 1]} />
          <meshBasicMaterial
            color="#bae6fd"
            transparent
            opacity={0.09}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- SLOW DRIFTING SILT / SAND PARTICLES ---------- */
export function SiltDrift() {
  const ref = useRef<THREE.Points>(null!);
  const COUNT = 700;

  const positions = useMemo(() => {
    const arr = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 80;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 30;
      arr[i * 3 + 2] = -Math.random() * 110;
    }
    return arr;
  }, []);

  const seeds = useMemo(
    () => Array.from({ length: COUNT }).map(() => Math.random() * Math.PI * 2),
    []
  );

  useFrame((state, delta) => {
    if (!ref.current) return;
    const arr = ref.current.geometry.attributes.position.array as Float32Array;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < COUNT; i++) {
      arr[i * 3 + 1] += delta * 0.08; // slow drift up
      arr[i * 3] += Math.sin(t * 0.2 + seeds[i]) * delta * 0.05;
      if (arr[i * 3 + 1] > 18) arr[i * 3 + 1] = -15;
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={COUNT}
          array={positions}
          itemSize={3}
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#e0f2fe"
        size={0.06}
        sizeAttenuation
        transparent
        opacity={0.55}
        depthWrite={false}
      />
    </points>
  );
}

/* ---------- MOAI BIOLUMINESCENT STATUE ---------- */
export function MoaiStatue({ position }: { position: [number, number, number] }) {
  const group = useRef<THREE.Group>(null!);
  const swirl = useRef<THREE.Points>(null!);

  // particle swirl positions
  const PARTICLES = 180;
  const swirlPos = useMemo(() => {
    const arr = new Float32Array(PARTICLES * 3);
    for (let i = 0; i < PARTICLES; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 1.4 + Math.random() * 1.2;
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 4;
      arr[i * 3 + 2] = Math.sin(a) * r;
    }
    return arr;
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.position.y = position[1] + Math.sin(t * 0.4) * 0.08;
    }
    if (swirl.current) {
      swirl.current.rotation.y = t * 0.4;
      const arr = swirl.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < PARTICLES; i++) {
        arr[i * 3 + 1] += 0.005;
        if (arr[i * 3 + 1] > 2.5) arr[i * 3 + 1] = -2.5;
      }
      swirl.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group ref={group} position={position}>
      {/* Base pedestal */}
      <mesh position={[0, -2, 0]}>
        <cylinderGeometry args={[1.6, 2, 0.8, 8]} />
        <meshStandardMaterial color="#475569" roughness={1} />
      </mesh>
      {/* Body / shoulders */}
      <mesh position={[0, -0.8, 0]}>
        <boxGeometry args={[1.6, 1.6, 1.2]} />
        <meshStandardMaterial color="#64748b" roughness={1} />
      </mesh>
      {/* Head — elongated Moai shape */}
      <mesh position={[0, 0.7, 0]}>
        <boxGeometry args={[1.3, 2.2, 1.15]} />
        <meshStandardMaterial
          color="#94a3b8"
          emissive="#22d3ee"
          emissiveIntensity={0.35}
          roughness={0.9}
        />
      </mesh>
      {/* Brow ridge */}
      <mesh position={[0, 1.1, 0.55]}>
        <boxGeometry args={[1.2, 0.18, 0.1]} />
        <meshStandardMaterial color="#475569" roughness={1} />
      </mesh>
      {/* Nose */}
      <mesh position={[0, 0.7, 0.62]}>
        <boxGeometry args={[0.3, 0.9, 0.25]} />
        <meshStandardMaterial color="#64748b" roughness={1} />
      </mesh>
      {/* Glowing eye sockets */}
      <mesh position={[-0.32, 0.95, 0.6]}>
        <boxGeometry args={[0.25, 0.12, 0.05]} />
        <meshBasicMaterial color="#22d3ee" />
      </mesh>
      <mesh position={[0.32, 0.95, 0.6]}>
        <boxGeometry args={[0.25, 0.12, 0.05]} />
        <meshBasicMaterial color="#22d3ee" />
      </mesh>
      {/* Glowing mouth */}
      <mesh position={[0, 0.15, 0.6]}>
        <boxGeometry args={[0.55, 0.08, 0.05]} />
        <meshBasicMaterial color="#67e8f9" />
      </mesh>
      {/* Aura light */}
      <pointLight color="#22d3ee" intensity={2.2} distance={10} />

      {/* Swirling particle cloud */}
      <points ref={swirl}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={PARTICLES}
            array={swirlPos}
            itemSize={3}
            args={[swirlPos, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#67e8f9"
          size={0.09}
          transparent
          opacity={0.85}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/* ==========================================================
   OCEAN LIFE — fish schools, jellyfish, bubbles, kelp
   Only mounted in light/ocean mode. Designed for the same
   6-stop scroll path as the cosmic universes.
   ========================================================== */

/* ---------- FISH SCHOOL ---------- */
function FishSchool({
  origin,
  count = 18,
  color = "#fde68a",
  radius = 2.2,
  speed = 0.4,
}: {
  origin: [number, number, number];
  count?: number;
  color?: string;
  radius?: number;
  speed?: number;
}) {
  const ref = useRef<THREE.InstancedMesh>(null!);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const offsets = useMemo(
    () =>
      Array.from({ length: count }).map(() => ({
        phase: Math.random() * Math.PI * 2,
        ySwim: 0.4 + Math.random() * 0.6,
        rOff: (Math.random() - 0.5) * 0.8,
      })),
    [count]
  );

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed;
    for (let i = 0; i < count; i++) {
      const o = offsets[i];
      const angle = t + o.phase + (i / count) * Math.PI * 2;
      const r = radius + o.rOff;
      const x = origin[0] + Math.cos(angle) * r;
      const z = origin[2] + Math.sin(angle) * r;
      const y = origin[1] + Math.sin(t * o.ySwim + o.phase) * 0.6;
      dummy.position.set(x, y, z);
      // orient along travel direction
      dummy.lookAt(
        origin[0] + Math.cos(angle + 0.1) * r,
        y,
        origin[2] + Math.sin(angle + 0.1) * r
      );
      dummy.scale.setScalar(0.18 + Math.sin(t * 4 + o.phase) * 0.02);
      dummy.updateMatrix();
      ref.current.setMatrixAt(i, dummy.matrix);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]} frustumCulled={false}>
      {/* simple fish shape: stretched cone */}
      <coneGeometry args={[0.18, 0.55, 8]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.4}
        metalness={0.2}
        roughness={0.6}
      />
    </instancedMesh>
  );
}

/* ---------- JELLYFISH ---------- */
function Jellyfish({
  position,
  color = "#c4b5fd",
}: {
  position: [number, number, number];
  color?: string;
}) {
  const bell = useRef<THREE.Mesh>(null!);
  const tentacles = useRef<THREE.Group>(null!);
  const group = useRef<THREE.Group>(null!);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.position.y = position[1] + Math.sin(t * 0.4) * 0.6;
    }
    if (bell.current) {
      const s = 1 + Math.sin(t * 1.6) * 0.12;
      bell.current.scale.set(s, 0.85 + Math.sin(t * 1.6) * -0.08, s);
    }
    if (tentacles.current) {
      tentacles.current.children.forEach((c, i) => {
        c.rotation.x = Math.sin(t * 1.2 + i) * 0.25;
      });
    }
  });

  return (
    <group ref={group} position={position}>
      {/* Bell */}
      <mesh ref={bell}>
        <sphereGeometry args={[0.6, 18, 18, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.7}
          transparent
          opacity={0.55}
          roughness={0.2}
        />
      </mesh>
      {/* Inner glow */}
      <pointLight color={color} intensity={1.4} distance={4} />
      {/* Tentacles */}
      <group ref={tentacles} position={[0, -0.1, 0]}>
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * 0.35, -0.55, Math.sin(a) * 0.35]}
            >
              <cylinderGeometry args={[0.015, 0.005, 1.1, 5]} />
              <meshStandardMaterial
                color={color}
                emissive={color}
                emissiveIntensity={0.5}
                transparent
                opacity={0.5}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

/* ---------- BUBBLES ---------- */
function Bubbles({ origin, count = 60 }: { origin: [number, number, number]; count?: number }) {
  const ref = useRef<THREE.Points>(null!);
  const data = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = origin[0] + (Math.random() - 0.5) * 8;
      pos[i * 3 + 1] = origin[1] - 4 + Math.random() * 8;
      pos[i * 3 + 2] = origin[2] + (Math.random() - 0.5) * 8;
      speeds[i] = 0.3 + Math.random() * 0.6;
    }
    return { pos, speeds };
  }, [origin, count]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    const arr = ref.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += data.speeds[i] * delta;
      arr[i * 3] += Math.sin(arr[i * 3 + 1] * 2 + i) * delta * 0.15;
      if (arr[i * 3 + 1] > origin[1] + 5) {
        arr[i * 3 + 1] = origin[1] - 5;
      }
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={data.pos}
          itemSize={3}
          args={[data.pos, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.12}
        color="#ffffff"
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/* ---------- KELP STRAND ---------- */
function Kelp({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null!);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.children.forEach((c, i) => {
      c.rotation.z = Math.sin(t * 0.6 + i * 0.4) * 0.12;
    });
  });
  return (
    <group ref={ref} position={position}>
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh key={i} position={[0, i * 0.8, 0]}>
          <cylinderGeometry args={[0.06, 0.08, 0.85, 6]} />
          <meshStandardMaterial
            color="#14532d"
            emissive="#14b8a6"
            emissiveIntensity={0.15}
            roughness={0.7}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- WHALE SILHOUETTE (distant, ambient) ---------- */
function Whale({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null!);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * 0.08;
    ref.current.position.x = position[0] + Math.sin(t) * 6;
    ref.current.position.y = position[1] + Math.sin(t * 1.5) * 0.5;
    ref.current.rotation.y = Math.cos(t) * 0.3;
  });
  return (
    <group ref={ref} position={position}>
      <mesh>
        <capsuleGeometry args={[0.8, 3, 6, 12]} />
        <meshStandardMaterial color="#0c4a6e" transparent opacity={0.55} roughness={0.9} />
      </mesh>
      <mesh position={[-1.8, 0.3, 0]} rotation={[0, 0, Math.PI / 4]}>
        <coneGeometry args={[0.5, 1.2, 6]} />
        <meshStandardMaterial color="#0c4a6e" transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

/* ---------- MAIN OCEAN LIFE COMPOSITION ---------- */
const OceanLife = ({ stops }: { stops: [number, number, number][] }) => {
  return (
    <group>
      {/* Stop 1: school of golden fish */}
      <FishSchool origin={stops[0]} count={20} color="#fde68a" radius={2.6} />
      <Bubbles origin={stops[0]} count={40} />

      {/* Stop 2: jellyfish bloom */}
      <Jellyfish position={[stops[1][0] - 1.5, stops[1][1] + 1, stops[1][2]]} color="#c4b5fd" />
      <Jellyfish position={[stops[1][0] + 1.8, stops[1][1] - 0.5, stops[1][2] + 1]} color="#fda4af" />
      <Jellyfish position={[stops[1][0], stops[1][1] + 2, stops[1][2] - 1]} color="#7dd3fc" />
      <Bubbles origin={stops[1]} count={50} />

      {/* Stop 3: kelp forest with small fish */}
      {[-3, -1, 1, 3].map((dx, i) => (
        <Kelp key={i} position={[stops[2][0] + dx, stops[2][1] - 3, stops[2][2] + (i % 2) * 1.5]} />
      ))}
      <FishSchool origin={stops[2]} count={14} color="#5eead4" radius={2.8} speed={0.6} />
      <Bubbles origin={stops[2]} count={50} />

      {/* Stop 4: distant whale + jellies */}
      <Whale position={[stops[3][0] - 3, stops[3][1] + 1, stops[3][2] - 4]} />
      <Jellyfish position={[stops[3][0] + 1.5, stops[3][1], stops[3][2] + 1]} color="#67e8f9" />
      <FishSchool origin={stops[3]} count={16} color="#fda4af" radius={2.5} speed={0.5} />

      {/* Stop 5: deep glow jellyfish bloom */}
      <Jellyfish position={[stops[4][0], stops[4][1] + 1.5, stops[4][2]]} color="#fde68a" />
      <Jellyfish position={[stops[4][0] - 2, stops[4][1] - 1, stops[4][2] + 0.5]} color="#c4b5fd" />
      <Bubbles origin={stops[4]} count={60} />

      {/* Stop 6: school + abyss */}
      <FishSchool origin={stops[5]} count={22} color="#67e8f9" radius={3} speed={0.35} />
      <Jellyfish position={[stops[5][0] + 1.5, stops[5][1] + 1, stops[5][2] - 1]} color="#fda4af" />
      <Bubbles origin={stops[5]} count={45} />
    </group>
  );
};

export default OceanLife;

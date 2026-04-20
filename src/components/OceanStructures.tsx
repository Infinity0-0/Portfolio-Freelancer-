import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/* ==========================================================
   OCEAN STRUCTURES — Titanic shipwreck & sunken Hindu temple
   Procedural low-poly meshes, atmospheric and cinematic.
   ========================================================== */

/* ---------- TITANIC SHIPWRECK ---------- */
function TitanicWreck({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null!);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.z = -0.18 + Math.sin(t * 0.2) * 0.01;
    ref.current.position.y = position[1] + Math.sin(t * 0.3) * 0.06;
  });

  return (
    <group ref={ref} position={position} rotation={[0.05, 0.6, -0.18]}>
      {/* Hull — long capsule body */}
      <mesh>
        <capsuleGeometry args={[0.85, 5.2, 8, 16]} />
        <meshStandardMaterial color="#1f2937" roughness={0.95} metalness={0.4} />
      </mesh>
      {/* Bow upper deck */}
      <mesh position={[2.4, 0.55, 0]}>
        <boxGeometry args={[1.6, 0.5, 1.4]} />
        <meshStandardMaterial color="#374151" roughness={0.9} metalness={0.3} />
      </mesh>
      {/* Stern superstructure */}
      <mesh position={[-1.2, 0.6, 0]}>
        <boxGeometry args={[2.2, 0.7, 1.5]} />
        <meshStandardMaterial color="#374151" roughness={0.9} metalness={0.3} />
      </mesh>
      {/* Smokestacks (broken/tilted) */}
      {[0.6, -0.2, -1].map((x, i) => (
        <mesh
          key={i}
          position={[x, 1.4 + (i === 1 ? -0.3 : 0), 0]}
          rotation={[0, 0, i === 1 ? 0.4 : 0.1]}
        >
          <cylinderGeometry args={[0.3, 0.32, i === 1 ? 0.7 : 1.2, 10]} />
          <meshStandardMaterial color="#111827" roughness={1} />
        </mesh>
      ))}
      {/* Glowing portholes — eerie life */}
      {Array.from({ length: 12 }).map((_, i) => (
        <mesh key={`p${i}`} position={[-2.5 + i * 0.45, 0.1, 0.86]}>
          <sphereGeometry args={[0.07, 6, 6]} />
          <meshBasicMaterial color="#fde68a" />
        </mesh>
      ))}
      {/* Soft ambient light from wreck */}
      <pointLight color="#fbbf24" intensity={1.2} distance={9} position={[0, 0.5, 0]} />
      {/* Crack split between bow & stern */}
      <mesh position={[0.6, 0, 0]} rotation={[0, 0, 0.3]}>
        <boxGeometry args={[0.15, 1.6, 1.6]} />
        <meshBasicMaterial color="#000000" />
      </mesh>
    </group>
  );
}

/* ---------- SUNKEN HINDU TEMPLE ---------- */
function HinduTemple({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null!);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.y = t * 0.04;
  });

  // Stepped shikhara (tower) heights
  const tiers = useMemo(() => [1.4, 1.15, 0.95, 0.78, 0.62, 0.45, 0.3], []);

  return (
    <group position={position}>
      <group ref={ref}>
        {/* Base platform (jagati) */}
        <mesh position={[0, -0.4, 0]}>
          <boxGeometry args={[5, 0.5, 5]} />
          <meshStandardMaterial color="#7c6f5a" roughness={1} metalness={0.05} />
        </mesh>
        <mesh position={[0, -0.05, 0]}>
          <boxGeometry args={[4.2, 0.3, 4.2]} />
          <meshStandardMaterial color="#8a7d65" roughness={1} />
        </mesh>

        {/* Pillars at corners */}
        {[
          [-1.8, 0.6, -1.8],
          [1.8, 0.6, -1.8],
          [-1.8, 0.6, 1.8],
          [1.8, 0.6, 1.8],
        ].map((p, i) => (
          <mesh key={i} position={p as [number, number, number]}>
            <cylinderGeometry args={[0.18, 0.22, 1.6, 10]} />
            <meshStandardMaterial color="#9b8c72" roughness={1} />
          </mesh>
        ))}

        {/* Central sanctum (garbhagriha) */}
        <mesh position={[0, 0.6, 0]}>
          <boxGeometry args={[2.2, 1.6, 2.2]} />
          <meshStandardMaterial color="#8a7d65" roughness={1} />
        </mesh>

        {/* Shikhara tower — stacked diminishing tiers */}
        {tiers.map((s, i) => (
          <mesh key={i} position={[0, 1.6 + i * 0.45, 0]}>
            <boxGeometry args={[s * 1.6, 0.4, s * 1.6]} />
            <meshStandardMaterial color="#9b8c72" roughness={1} />
          </mesh>
        ))}

        {/* Kalasha (finial) — golden top */}
        <mesh position={[0, 1.6 + tiers.length * 0.45 + 0.25, 0]}>
          <coneGeometry args={[0.18, 0.6, 8]} />
          <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={0.6} metalness={0.7} roughness={0.3} />
        </mesh>

        {/* Doorway arch — glowing inside */}
        <mesh position={[0, 0.4, 1.11]}>
          <boxGeometry args={[0.7, 1.1, 0.05]} />
          <meshBasicMaterial color="#1c1917" />
        </mesh>
        <pointLight position={[0, 0.4, 1.3]} color="#fde68a" intensity={1.5} distance={6} />

        {/* Carved coral/algae (cyan accents) */}
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return (
            <mesh key={`a${i}`} position={[Math.cos(a) * 2.3, -0.15, Math.sin(a) * 2.3]}>
              <sphereGeometry args={[0.12, 6, 6]} />
              <meshStandardMaterial
                color="#5eead4"
                emissive="#14b8a6"
                emissiveIntensity={0.5}
                roughness={0.7}
              />
            </mesh>
          );
        })}
      </group>

      {/* Soft golden temple aura — outside rotating group so it stays steady */}
      <pointLight color="#fbbf24" intensity={1.8} distance={12} position={[0, 2, 0]} />
    </group>
  );
}

/* ---------- ANCIENT AMPHORAE / RUINS DEBRIS ---------- */
function Debris({ position }: { position: [number, number, number] }) {
  const items = useMemo(
    () =>
      Array.from({ length: 7 }).map(() => ({
        x: (Math.random() - 0.5) * 6,
        z: (Math.random() - 0.5) * 6,
        rot: Math.random() * Math.PI,
        h: 0.4 + Math.random() * 0.5,
      })),
    []
  );
  return (
    <group position={position}>
      {items.map((it, i) => (
        <mesh key={i} position={[it.x, -0.3, it.z]} rotation={[0.3, it.rot, 0.2]}>
          <cylinderGeometry args={[0.15, 0.22, it.h, 8]} />
          <meshStandardMaterial color="#6b5d48" roughness={1} />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- DWARKA SUBMERGED CITY (multiple temple ruins) ---------- */
function DwarkaCity({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Main central temple */}
      <HinduTemple position={[0, 0, 0]} />
      {/* Surrounding smaller shrines (the lost city of Dwarka feel) */}
      <group position={[5, -0.5, -3]} scale={0.5}>
        <HinduTemple position={[0, 0, 0]} />
      </group>
      <group position={[-5.5, -0.6, -2]} scale={0.45}>
        <HinduTemple position={[0, 0, 0]} />
      </group>
      <group position={[3, -0.7, 4]} scale={0.4}>
        <HinduTemple position={[0, 0, 0]} />
      </group>
      {/* Broken pillars scattered (city ruins) */}
      {Array.from({ length: 10 }).map((_, i) => {
        const a = (i / 10) * Math.PI * 2;
        const r = 6 + Math.random() * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * r, -0.5, Math.sin(a) * r]}
            rotation={[Math.random() * 0.4 - 0.2, Math.random() * Math.PI, Math.random() * 0.3]}
          >
            <cylinderGeometry args={[0.18, 0.22, 1.2 + Math.random() * 0.6, 8]} />
            <meshStandardMaterial color="#7c6f5a" roughness={1} />
          </mesh>
        );
      })}
      {/* Sandy seabed */}
      <mesh position={[0, -1.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[12, 32]} />
        <meshStandardMaterial color="#a8956f" roughness={1} />
      </mesh>
    </group>
  );
}

/* ---------- MAIN ---------- */
const OceanStructures = ({ stops }: { stops: [number, number, number][] }) => {
  return (
    <group>
      {/* Titanic wreck near stop 2 — drifting in mid-deep waters */}
      <TitanicWreck position={[stops[1][0] - 2, stops[1][1] - 2.5, stops[1][2] - 2]} />
      <Debris position={[stops[1][0] - 1, stops[1][1] - 3.5, stops[1][2]]} />

      {/* Submerged Dwarka city — many temples + ruins near stop 4 */}
      <DwarkaCity position={[stops[3][0] + 1, stops[3][1] - 4, stops[3][2] - 1]} />

      {/* Smaller temple ruin near stop 5 */}
      <group position={[stops[4][0] - 3, stops[4][1] - 3, stops[4][2]]} scale={0.55}>
        <HinduTemple position={[0, 0, 0]} />
      </group>
    </group>
  );
};

export default OceanStructures;

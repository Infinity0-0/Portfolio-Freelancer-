import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, useEffect, useState } from "react";
import * as THREE from "three";
import peacockBlueUrl from "@/assets/peacock-feather-blue.png";
import peacockGoldUrl from "@/assets/peacock-feather-gold.png";

/* ==========================================================
   ZenGarden3D — floating Japanese Zen garden in the clouds.
   Replaces the entire light-mode world: NO ocean, NO planets.
   Pastel sunrise sky, god rays, sakura crystal trees, glass
   sculptures, translucent stepping stones, drifting petals.
   ========================================================== */

/* ---------- SKY DOME (pastel sunrise) ---------- */
function SkyDome() {
  const mat = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 8;
    canvas.height = 512;
    const ctx = canvas.getContext("2d")!;
    const g = ctx.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0, "#fff6e8");   // golden top
    g.addColorStop(0.35, "#ffe6c2"); // warm cream
    g.addColorStop(0.6, "#f9d3df");  // pink blush
    g.addColorStop(0.85, "#cfe6ff"); // soft blue
    g.addColorStop(1, "#a9cdf2");    // horizon blue
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 8, 512);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, depthWrite: false });
  }, []);

  return (
    <mesh material={mat}>
      <sphereGeometry args={[200, 32, 32]} />
    </mesh>
  );
}

/* ---------- VOLUMETRIC GOD RAYS ---------- */
function GodRays() {
  const ref = useRef<THREE.Group>(null!);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.05) * 0.05;
  });
  return (
    <group ref={ref} position={[4, 18, -25]} rotation={[0, 0, -0.15]}>
      {Array.from({ length: 10 }).map((_, i) => (
        <mesh key={i} position={[(i - 5) * 2.4, 0, -i * 1.2]}>
          <planeGeometry args={[2.5, 80]} />
          <meshBasicMaterial
            color="#fff2cf"
            transparent
            opacity={0.07}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- SOFT CLOUDS (drifting layered planes) ---------- */
function CloudLayer() {
  const ref = useRef<THREE.Group>(null!);
  const cloudTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 256; c.height = 256;
    const g = c.getContext("2d")!;
    const grad = g.createRadialGradient(128, 128, 10, 128, 128, 128);
    grad.addColorStop(0, "rgba(255,255,255,0.95)");
    grad.addColorStop(0.5, "rgba(255,245,230,0.45)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);

  const clouds = useMemo(() => {
    const arr: { p: [number, number, number]; s: number; r: number }[] = [];
    for (let i = 0; i < 28; i++) {
      arr.push({
        p: [(Math.random() - 0.5) * 60, -2 + Math.random() * 6, -i * 4 - Math.random() * 6],
        s: 6 + Math.random() * 10,
        r: Math.random() * Math.PI,
      });
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (ref.current) ref.current.position.x -= delta * 0.15;
  });

  return (
    <group ref={ref}>
      {clouds.map((c, i) => (
        <mesh key={i} position={c.p} rotation={[0, 0, c.r]}>
          <planeGeometry args={[c.s, c.s * 0.55]} />
          <meshBasicMaterial map={cloudTex} transparent opacity={0.55} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- TRANSLUCENT FLOATING STONE ---------- */
function FloatingStone({ position, scale = 1, delay = 0 }: { position: [number, number, number]; scale?: number; delay?: number }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5 + delay) * 0.12;
    ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2 + delay) * 0.1;
  });
  return (
    <mesh ref={ref} position={position} scale={scale}>
      <sphereGeometry args={[1, 24, 16]} />
      <meshPhysicalMaterial
        color="#ffffff"
        transmission={0.85}
        thickness={0.6}
        roughness={0.18}
        metalness={0}
        clearcoat={1}
        clearcoatRoughness={0.1}
        ior={1.4}
        attenuationColor="#fef3e0"
        attenuationDistance={2}
      />
    </mesh>
  );
}

/* ---------- WINDING PATHWAY OF STONES ---------- */
function StonePath({ origin }: { origin: [number, number, number] }) {
  const stones = useMemo(() => {
    const arr: { pos: [number, number, number]; s: number; d: number }[] = [];
    for (let i = 0; i < 22; i++) {
      const t = i / 22;
      const x = Math.sin(t * Math.PI * 2) * 1.6;
      const z = -i * 1.6;
      const y = Math.sin(t * Math.PI * 3) * 0.25;
      arr.push({ pos: [origin[0] + x, origin[1] + y, origin[2] + z], s: 0.55 + Math.random() * 0.25, d: i * 0.4 });
    }
    return arr;
  }, [origin]);

  return (
    <group>
      {stones.map((s, i) => (
        <FloatingStone key={i} position={s.pos} scale={s.s} delay={s.d} />
      ))}
    </group>
  );
}

/* ---------- CRYSTAL SAKURA TREE ---------- */
function SakuraTree({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const ref = useRef<THREE.Group>(null!);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3 + position[0]) * 0.02;
  });

  const blossoms = useMemo(() => {
    const arr: { p: [number, number, number]; s: number }[] = [];
    for (let i = 0; i < 22; i++) {
      const r = 1.2 + Math.random() * 0.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr.push({
        p: [r * Math.sin(phi) * Math.cos(theta), 2.4 + r * Math.cos(phi) * 0.7, r * Math.sin(phi) * Math.sin(theta)],
        s: 0.35 + Math.random() * 0.3,
      });
    }
    return arr;
  }, []);

  return (
    <group ref={ref} position={position} scale={scale}>
      {/* trunk */}
      <mesh position={[0, 1.1, 0]}>
        <cylinderGeometry args={[0.08, 0.16, 2.2, 8]} />
        <meshStandardMaterial color="#7a5b48" roughness={0.85} />
      </mesh>
      {/* branches */}
      {[0.6, -0.5, 0.3].map((x, i) => (
        <mesh key={i} position={[x, 1.7 + i * 0.2, 0]} rotation={[0, 0, x > 0 ? -0.6 : 0.6]}>
          <cylinderGeometry args={[0.04, 0.07, 1.2, 6]} />
          <meshStandardMaterial color="#7a5b48" roughness={0.85} />
        </mesh>
      ))}
      {/* crystalline blossoms */}
      {blossoms.map((b, i) => (
        <mesh key={i} position={b.p} scale={b.s}>
          <icosahedronGeometry args={[0.32, 0]} />
          <meshPhysicalMaterial
            color="#ffd0e0"
            emissive="#ff9ec4"
            emissiveIntensity={0.18}
            transmission={0.6}
            thickness={0.4}
            roughness={0.15}
            ior={1.5}
            clearcoat={1}
            attenuationColor="#ffb6cf"
            attenuationDistance={0.8}
          />
        </mesh>
      ))}
      <pointLight color="#ffc1d8" intensity={0.7} distance={5} position={[0, 2.5, 0]} />
    </group>
  );
}

/* ---------- ABSTRACT GLASS SCULPTURE ---------- */
function GlassSculpture({ position, kind = 0 }: { position: [number, number, number]; kind?: number }) {
  const ref = useRef<THREE.Group>(null!);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y += 0.003;
    ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.4 + kind) * 0.18;
  });
  const glow = ["#ffd49a", "#c9b6ff", "#a9e5ff", "#ffc1d8"][kind % 4];
  return (
    <group ref={ref} position={position}>
      {kind % 3 === 0 && (
        <mesh>
          <octahedronGeometry args={[0.9, 0]} />
          <meshPhysicalMaterial color="#ffffff" transmission={0.95} thickness={1.2} roughness={0.05} ior={1.45} clearcoat={1} attenuationColor={glow} attenuationDistance={1.5} />
        </mesh>
      )}
      {kind % 3 === 1 && (
        <mesh>
          <torusKnotGeometry args={[0.55, 0.18, 80, 12]} />
          <meshPhysicalMaterial color="#ffffff" transmission={0.92} thickness={0.8} roughness={0.08} ior={1.5} clearcoat={1} attenuationColor={glow} attenuationDistance={1.2} />
        </mesh>
      )}
      {kind % 3 === 2 && (
        <mesh>
          <dodecahedronGeometry args={[0.85, 0]} />
          <meshPhysicalMaterial color="#ffffff" transmission={0.9} thickness={1} roughness={0.1} ior={1.45} clearcoat={1} attenuationColor={glow} attenuationDistance={1.4} />
        </mesh>
      )}
      {/* inner glow core */}
      <mesh>
        <sphereGeometry args={[0.18, 16, 16]} />
        <meshBasicMaterial color={glow} />
      </mesh>
      <pointLight color={glow} intensity={1.2} distance={4} />
    </group>
  );
}

/* ---------- DRIFTING SAKURA PETALS ---------- */
function PetalDrift() {
  const ref = useRef<THREE.Points>(null!);
  const { positions, speeds } = useMemo(() => {
    const count = 280;
    const pos = new Float32Array(count * 3);
    const sp = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 2] = -Math.random() * 100;
      sp[i] = 0.2 + Math.random() * 0.5;
    }
    return { positions: pos, speeds: sp };
  }, []);

  useFrame((_, delta) => {
    if (!ref.current) return;
    const arr = ref.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < speeds.length; i++) {
      arr[i * 3] += Math.sin(performance.now() * 0.0005 + i) * 0.005;
      arr[i * 3 + 1] -= delta * speeds[i] * 0.3;
      if (arr[i * 3 + 1] < -15) arr[i * 3 + 1] = 15;
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.12} color="#ffc8dc" transparent opacity={0.85} sizeAttenuation depthWrite={false} />
    </points>
  );
}

/* ---------- PEACOCK FEATHER (textured plane with floating + breathing scale) ---------- */
function useFeatherTexture(url: string) {
  const [tex, setTex] = useState<THREE.Texture | null>(null);
  useEffect(() => {
    const loader = new THREE.TextureLoader();
    loader.load(url, (t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      setTex(t);
    });
  }, [url]);
  return tex;
}

function PeacockFeather({
  position,
  scale = 2.2,
  variant = "blue",
  delay = 0,
  tilt = 0,
  bobAmp = 0.35,
  rotAmp = 0.15,
  scaleAmp = 0.08,
}: {
  position: [number, number, number];
  scale?: number;
  variant?: "blue" | "gold";
  delay?: number;
  tilt?: number;
  bobAmp?: number;
  rotAmp?: number;
  scaleAmp?: number;
}) {
  const ref = useRef<THREE.Group>(null!);
  const tex = useFeatherTexture(variant === "blue" ? peacockBlueUrl : peacockGoldUrl);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime + delay;
    // Float up/down + side sway
    ref.current.position.y = position[1] + Math.sin(t * 0.6) * bobAmp;
    ref.current.position.x = position[0] + Math.cos(t * 0.4) * bobAmp * 0.6;
    // Gentle 3D rotation (subtle wobble — feels like floating in air)
    ref.current.rotation.z = tilt + Math.sin(t * 0.5) * rotAmp;
    ref.current.rotation.y = Math.sin(t * 0.35) * 0.25;
    ref.current.rotation.x = Math.cos(t * 0.3) * 0.08;
    // Breathing scale — subtle zoom-in/zoom-out
    const s = scale * (1 + Math.sin(t * 0.7 + delay) * scaleAmp);
    ref.current.scale.setScalar(s);
  });

  if (!tex) return null;

  // Aspect from texture (roughly portrait). Use 1 : 1.6 fallback.
  const aspect = tex.image ? tex.image.width / tex.image.height : 0.62;
  const w = 2;
  const h = w / aspect;

  return (
    <group ref={ref} position={position}>
      {/* main feather — slightly emissive glow via additive backplate */}
      <mesh>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial
          map={tex}
          transparent
          alphaTest={0.05}
          depthWrite={false}
          side={THREE.DoubleSide}
          toneMapped={false}
        />
      </mesh>
      {/* soft halo backing for floaty/glow feel */}
      <mesh position={[0, 0, -0.05]} scale={1.15}>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial
          map={tex}
          transparent
          opacity={0.35}
          alphaTest={0.02}
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>
      <pointLight
        color={variant === "blue" ? "#5fc7ff" : "#ffd97a"}
        intensity={0.5}
        distance={3.5}
      />
    </group>
  );
}

/* ---------- MAIN ---------- */
const ZenGarden3D = ({ stops }: { stops: [number, number, number][] }) => {
  return (
    <group>
      <SkyDome />
      <CloudLayer />
      <GodRays />
      <PetalDrift />

      <hemisphereLight args={["#fff4dc", "#cfe6ff", 0.85]} />
      <directionalLight position={[10, 18, 6]} intensity={1.2} color="#ffe7b8" />

      {/* Stop 0: opening torii + path */}
      <PeacockFeather position={[stops[0][0], stops[0][1] + 1.2, stops[0][2] - 0.5]} scale={3.4} variant="blue" delay={0} />
      <PeacockFeather position={[stops[0][0] - 4.5, stops[0][1] + 0.5, stops[0][2] - 1]} scale={1.6} variant="gold" delay={1.2} tilt={-0.4} />
      <StonePath origin={[stops[0][0], stops[0][1] - 1, stops[0][2]]} />
      <SakuraTree position={[stops[0][0] - 3, stops[0][1] - 1.5, stops[0][2] - 2]} />
      <SakuraTree position={[stops[0][0] + 3.2, stops[0][1] - 1.5, stops[0][2] - 4]} scale={0.85} />

      {/* Stop 1: glass sculpture grove */}
      <GlassSculpture position={[stops[1][0] - 1.5, stops[1][1], stops[1][2]]} kind={0} />
      <GlassSculpture position={[stops[1][0] + 1.8, stops[1][1] + 0.5, stops[1][2] - 1]} kind={1} />
      <PeacockFeather position={[stops[1][0] + 4.2, stops[1][1] + 1.5, stops[1][2] - 2]} scale={2.6} variant="blue" delay={0.8} tilt={0.25} />
      <SakuraTree position={[stops[1][0] + 3.5, stops[1][1] - 1.5, stops[1][2] - 1]} scale={0.9} />
      <StonePath origin={[stops[1][0], stops[1][1] - 1.2, stops[1][2]]} />

      {/* Stop 2: floating stone garden */}
      <StonePath origin={[stops[2][0], stops[2][1] - 1, stops[2][2]]} />
      <SakuraTree position={[stops[2][0] - 4, stops[2][1] - 1.5, stops[2][2]]} />
      <GlassSculpture position={[stops[2][0] + 2.2, stops[2][1] + 0.4, stops[2][2] - 2]} kind={2} />
      <PeacockFeather position={[stops[2][0] - 4.8, stops[2][1] + 1.2, stops[2][2] - 1.5]} scale={2} variant="gold" delay={2} tilt={-0.3} />
      <PeacockFeather position={[stops[2][0] + 0.5, stops[2][1] + 2, stops[2][2] - 0.8]} scale={2.4} variant="blue" delay={0.4} />

      {/* Stop 3: floating peacock archway + sculpture */}
      <PeacockFeather position={[stops[3][0] - 1.4, stops[3][1] + 1.4, stops[3][2]]} scale={3} variant="blue" delay={0} tilt={-0.2} />
      <PeacockFeather position={[stops[3][0] + 1.4, stops[3][1] + 1.4, stops[3][2]]} scale={3} variant="blue" delay={1.5} tilt={0.2} />
      <PeacockFeather position={[stops[3][0] + 4.6, stops[3][1] + 0.4, stops[3][2] - 0.5]} scale={1.7} variant="gold" delay={0.9} tilt={0.35} />
      <GlassSculpture position={[stops[3][0] - 2.4, stops[3][1] + 0.5, stops[3][2] - 1.5]} kind={1} />
      <SakuraTree position={[stops[3][0] + 3, stops[3][1] - 1.5, stops[3][2] - 2]} scale={0.95} />
      <StonePath origin={[stops[3][0], stops[3][1] - 1, stops[3][2]]} />

      {/* Stop 4: dense sakura grove */}
      <SakuraTree position={[stops[4][0] - 2.5, stops[4][1] - 1.5, stops[4][2]]} />
      <SakuraTree position={[stops[4][0] + 2.8, stops[4][1] - 1.5, stops[4][2] - 1]} scale={1.1} />
      <SakuraTree position={[stops[4][0] + 0.5, stops[4][1] - 1.5, stops[4][2] - 4]} scale={0.85} />
      <GlassSculpture position={[stops[4][0], stops[4][1] + 0.6, stops[4][2] - 2]} kind={0} />
      <PeacockFeather position={[stops[4][0] - 4.5, stops[4][1] + 1.6, stops[4][2] - 1]} scale={2.2} variant="blue" delay={0.6} tilt={-0.25} />
      <PeacockFeather position={[stops[4][0] + 4.6, stops[4][1] + 0.8, stops[4][2] - 1.5]} scale={1.8} variant="gold" delay={1.8} tilt={0.3} />
      <StonePath origin={[stops[4][0], stops[4][1] - 1, stops[4][2]]} />

      {/* Stop 5: meditative finale — central glowing sculpture */}
      <GlassSculpture position={[stops[5][0], stops[5][1] + 0.3, stops[5][2]]} kind={1} />
      <SakuraTree position={[stops[5][0] - 3, stops[5][1] - 1.5, stops[5][2] - 1]} scale={1} />
      <SakuraTree position={[stops[5][0] + 3, stops[5][1] - 1.5, stops[5][2] - 1]} scale={1} />
      <PeacockFeather position={[stops[5][0], stops[5][1] + 2.2, stops[5][2] - 3]} scale={4} variant="blue" delay={0} bobAmp={0.5} scaleAmp={0.12} />
      <PeacockFeather position={[stops[5][0] - 4.8, stops[5][1] + 0.6, stops[5][2] - 2]} scale={1.9} variant="gold" delay={1.1} tilt={-0.35} />
      <PeacockFeather position={[stops[5][0] + 4.8, stops[5][1] + 0.6, stops[5][2] - 2]} scale={1.9} variant="gold" delay={2.3} tilt={0.35} />
      <StonePath origin={[stops[5][0], stops[5][1] - 1, stops[5][2]]} />
    </group>
  );
};

export default ZenGarden3D;

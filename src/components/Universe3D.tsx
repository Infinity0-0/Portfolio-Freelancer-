import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import CodeSnippets3D from "./CodeSnippets3D";
import ZenGarden3D from "./ZenGarden3D";
import { useTheme } from "./ThemeProvider";

/* ==========================================================
   SCROLL PROGRESS — eased, smoother
   ========================================================== */
const useScrollProgress = () => {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    let target = 0;
    let current = 0;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      target = max > 0 ? window.scrollY / max : 0;
    };
    const tick = () => {
      current += (target - current) * 0.08;
      setP(current);
      raf = requestAnimationFrame(tick);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return p;
};

/* ==========================================================
   GLOBAL MOUSE STATE
   ========================================================== */
const mouseState = { x: 0, y: 0 };

/* ==========================================================
   THEME PALETTES — Cosmos (dark) vs Ocean (light)
   ========================================================== */
type Palette = {
  bg: string;
  fog: string;
  fogNear: number;
  fogFar: number;
  bloom: number;
  starColor: string;
  star: { color: string; accent: string }[]; // per-stop colors
};

const COSMOS: Palette = {
  bg: "#04050c",
  fog: "#04050c",
  fogNear: 14,
  fogFar: 48,
  bloom: 0.95,
  starColor: "#ffffff",
  star: [
    { color: "#ffb066", accent: "#ff5a1f" },
    { color: "#5fb8ff", accent: "#1e88e5" },
    { color: "#c084fc", accent: "#7c3aed" },
    { color: "#34d399", accent: "#059669" },
    { color: "#f472b6", accent: "#db2777" },
    { color: "#a5f3fc", accent: "#06b6d4" },
  ],
};

const ZEN: Palette = {
  bg: "#fef6ec",
  fog: "#fbe6d2",
  fogNear: 12,
  fogFar: 55,
  bloom: 0.6,
  starColor: "#fff0d6",
  star: [
    { color: "#ffd0e0", accent: "#ff9ec4" }, // sakura pink
    { color: "#ffe7b8", accent: "#ffc97a" }, // golden glow
    { color: "#cfe6ff", accent: "#9ecdff" }, // sky blue
    { color: "#e8d6ff", accent: "#c9b6ff" }, // lavender
    { color: "#ffffff", accent: "#fff5dc" }, // pearl
    { color: "#ffd49a", accent: "#ff9d6c" }, // sunrise coral
  ],
};

/* ==========================================================
   UNIVERSE NODES — 6 stops, theme-tinted
   ========================================================== */
type ShapeKind = "sphere" | "spiral" | "torus" | "lattice";

type StopDef = {
  position: [number, number, number];
  count: number;
  radius: number;
  shape: ShapeKind;
};

const STOPS: StopDef[] = [
  { position: [0, 0, 0],       count: 1100, radius: 2.8, shape: "spiral"  },
  { position: [16, 3, -16],    count: 950,  radius: 2.4, shape: "sphere"  },
  { position: [-16, -2, -34],  count: 1050, radius: 2.6, shape: "torus"   },
  { position: [15, -3, -52],   count: 950,  radius: 2.4, shape: "lattice" },
  { position: [-13, 4, -72],   count: 1100, radius: 2.7, shape: "spiral"  },
  { position: [12, 2, -92],    count: 1000, radius: 2.6, shape: "sphere"  },
];

function buildPositions(def: StopDef, color: string, accent: string) {
  const pos = new Float32Array(def.count * 3);
  const col = new Float32Array(def.count * 3);
  const cA = new THREE.Color(color);
  const cB = new THREE.Color(accent);
  for (let i = 0; i < def.count; i++) {
    let x = 0, y = 0, z = 0;
    const t = i / def.count;
    switch (def.shape) {
      case "sphere": {
        const u = Math.random(), v = Math.random();
        const theta = 2 * Math.PI * u;
        const phi = Math.acos(2 * v - 1);
        const r = def.radius * Math.pow(Math.random(), 0.5);
        x = r * Math.sin(phi) * Math.cos(theta);
        y = r * Math.sin(phi) * Math.sin(theta);
        z = r * Math.cos(phi);
        break;
      }
      case "torus": {
        const a = Math.random() * Math.PI * 2;
        const b = Math.random() * Math.PI * 2;
        const R = def.radius, r = def.radius * 0.32;
        x = (R + r * Math.cos(b)) * Math.cos(a);
        y = (R + r * Math.cos(b)) * Math.sin(a);
        z = r * Math.sin(b);
        break;
      }
      case "spiral": {
        const arms = 3;
        const r = Math.pow(Math.random(), 0.6) * def.radius;
        const arm = (i % arms) / arms * Math.PI * 2;
        const theta = arm + r * 1.2 + (Math.random() - 0.5) * 0.4;
        x = Math.cos(theta) * r;
        y = (Math.random() - 0.5) * 0.35;
        z = Math.sin(theta) * r;
        break;
      }
      case "lattice": {
        const n = Math.ceil(Math.pow(def.count, 1 / 3));
        const ix = i % n, iy = Math.floor(i / n) % n, iz = Math.floor(i / (n * n));
        x = ((ix / (n - 1)) - 0.5) * def.radius * 2;
        y = ((iy / (n - 1)) - 0.5) * def.radius * 2;
        z = ((iz / (n - 1)) - 0.5) * def.radius * 2;
        break;
      }
    }
    pos[i * 3] = x;
    pos[i * 3 + 1] = y;
    pos[i * 3 + 2] = z;
    const c = new THREE.Color().lerpColors(cA, cB, t);
    col[i * 3] = c.r;
    col[i * 3 + 1] = c.g;
    col[i * 3 + 2] = c.b;
  }
  return { positions: pos, colors: col };
}

function Stop({ def, index, palette }: { def: StopDef; index: number; palette: Palette }) {
  const pointsRef = useRef<THREE.Points>(null!);
  const groupRef = useRef<THREE.Group>(null!);
  const tone = palette.star[index % palette.star.length];
  const { positions, colors } = useMemo(
    () => buildPositions(def, tone.color, tone.accent),
    [def, tone.color, tone.accent]
  );

  useFrame((state, delta) => {
    if (!pointsRef.current || !groupRef.current) return;
    pointsRef.current.rotation.y += delta * (0.035 + index * 0.008);
    pointsRef.current.rotation.x += delta * 0.012;
    const breathe = 1 + Math.sin(state.clock.elapsedTime * 0.5 + index) * 0.03;
    groupRef.current.scale.setScalar(breathe);
  });

  return (
    <group ref={groupRef} position={def.position}>
      <points ref={pointsRef} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={def.count} array={positions} itemSize={3} args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" count={def.count} array={colors} itemSize={3} args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.04}
          sizeAttenuation
          vertexColors
          transparent
          opacity={0.92}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Soft core */}
      <mesh>
        <sphereGeometry args={[0.16, 18, 18]} />
        <meshBasicMaterial color={tone.color} />
      </mesh>
      <pointLight color={tone.color} intensity={2.2} distance={8} />
    </group>
  );
}

/* ==========================================================
   MOUSE LISTENER (lightweight)
   ========================================================== */
function MouseDriver() {
  useFrame(() => {
    /* nothing — mouseState already updated externally; placeholder kept for future */
  });
  return null;
}

/* ==========================================================
   SCROLL CAMERA — eased, cinematic
   ========================================================== */
function ScrollCamera({ progress }: { progress: number }) {
  const { camera } = useThree();
  const target = useMemo(() => new THREE.Vector3(), []);
  const lookTarget = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    const segments = STOPS.length - 1;
    const t = Math.min(0.999, Math.max(0, progress)) * segments;
    const i = Math.floor(t);
    const fracRaw = t - i;
    // smoothstep easing
    const frac = fracRaw * fracRaw * (3 - 2 * fracRaw);
    const a = STOPS[i].position;
    const b = STOPS[Math.min(segments, i + 1)].position;

    const offsetZ = 7 - frac * 1.2;
    const offsetY = Math.sin(frac * Math.PI) * 1.0;
    target.set(
      THREE.MathUtils.lerp(a[0], b[0], frac) + mouseState.x * 0.45,
      THREE.MathUtils.lerp(a[1], b[1], frac) + offsetY + mouseState.y * 0.3,
      THREE.MathUtils.lerp(a[2], b[2], frac) + offsetZ
    );
    lookTarget.set(
      THREE.MathUtils.lerp(a[0], b[0], frac),
      THREE.MathUtils.lerp(a[1], b[1], frac),
      THREE.MathUtils.lerp(a[2], b[2], frac) - 1
    );

    camera.position.lerp(target, 0.06);
    camera.lookAt(lookTarget);
    camera.rotation.z = Math.sin(progress * Math.PI * 2) * 0.04;
  });
  return null;
}

/* ==========================================================
   STARFIELD / PLANKTON — dual purpose for dark & light
   ========================================================== */
function StarField({ palette }: { palette: Palette }) {
  const ref = useRef<THREE.Points>(null!);
  const positions = useMemo(() => {
    const count = 1200;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 60 + Math.random() * 80;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.006;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.08} color={palette.starColor} transparent opacity={0.55} sizeAttenuation depthWrite={false} />
    </points>
  );
}

/* ==========================================================
   OCEAN GOD-RAYS (only in light/ocean mode)
   ========================================================== */
function OceanCaustics() {
  const ref = useRef<THREE.Group>(null!);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.05) * 0.08;
  });
  return (
    <group ref={ref} position={[0, 30, -40]}>
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh key={i} position={[(i - 2.5) * 6, 0, 0]} rotation={[0, 0, 0.1]}>
          <planeGeometry args={[3, 80]} />
          <meshBasicMaterial
            color="#7dd3fc"
            transparent
            opacity={0.04}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ==========================================================
   MAIN
   ========================================================== */
const Universe3D = () => {
  const progress = useScrollProgress();
  const { theme } = useTheme();
  const palette = theme === "dark" ? COSMOS : ZEN;
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseState.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseState.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={isMobile ? [1, 1.25] : [1, 1.6]}
        gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
      >
        <color attach="background" args={[palette.bg]} />
        <fog attach="fog" args={[palette.fog, palette.fogNear, palette.fogFar]} />

        <ambientLight intensity={theme === "dark" ? 0.25 : 0.7} />

        {/* Starfield only in dark/cosmos mode */}
        {theme === "dark" && <StarField palette={palette} />}

        {/* ZEN GARDEN WORLD — only in light mode (no stars/planets/code snippets/ocean) */}
        {theme === "light" && (
          <ZenGarden3D stops={STOPS.map((s) => s.position) as [number, number, number][]} />
        )}

        {/* Cosmic "stop" star clusters only in dark mode */}
        {theme === "dark" &&
          STOPS.map((s, i) => <Stop key={i} def={s} index={i} palette={palette} />)}

        {!isMobile && theme === "dark" && <CodeSnippets3D />}

        <MouseDriver />
        <ScrollCamera progress={progress} />

        <EffectComposer multisampling={0}>
          <Bloom intensity={palette.bloom} luminanceThreshold={0.2} luminanceSmoothing={0.9} mipmapBlur />
          <Vignette eskil={false} offset={0.2} darkness={theme === "dark" ? 0.7 : 0.5} />
        </EffectComposer>
      </Canvas>

      {/* Vignette overlay — uses ocean/cosmos tones directly so light mode keeps its underwater color */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          background:
            theme === "dark"
              ? "radial-gradient(ellipse at center, transparent 35%, hsl(230 45% 4% / 0.85) 98%)"
              : "radial-gradient(ellipse at center, transparent 55%, hsl(35 80% 92% / 0.45) 100%)",
        }}
      />
    </div>
  );
};

export default Universe3D;

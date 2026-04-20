import { Billboard, Text } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * CodeSnippets3D — floating Python-flavored code snippets in 3D space.
 * Each snippet billboards toward the camera, fades in/out based on camera distance,
 * and gently bobs to feel alive.
 */
export type Snippet = {
  position: [number, number, number];
  text: string;
  color: string;
};

export const SNIPPETS: Snippet[] = [
  {
    position: [3.2, 1.6, 0.5],
    color: "#ffb066",
    text: "def i_am_zero():\n    return ∞",
  },
  {
    position: [21.5, 4.2, -14],
    color: "#5fb8ff",
    text: "from fastapi import FastAPI\napp = FastAPI()\n\n@app.get('/')\nasync def root():\n    return {'self': 0}",
  },
  {
    position: [-21.5, -1.2, -34],
    color: "#c084fc",
    text: "import numpy as np\nx = np.linspace(0, π, 100)\ny = np.sin(x) + φ",
  },
  {
    position: [19, -3, -54],
    color: "#34d399",
    text: "class Mind(BaseModel):\n    name: str = 'Kartik'\n    state: int = 0",
  },
  {
    position: [-15.5, 5.5, -72],
    color: "#f472b6",
    text: "while universe.alive:\n    learn()\n    build()\n    repeat()",
  },
  {
    position: [14, 3.5, -92],
    color: "#a5f3fc",
    text: "@dataclass\nclass Self:\n    origin: int = 0\n    limit: float = float('inf')",
  },
];

function FloatingSnippet({ snippet, index }: { snippet: Snippet; index: number }) {
  const ref = useRef<THREE.Group>(null!);
  const matRef = useRef<THREE.Group>(null!);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.position.y = snippet.position[1] + Math.sin(t * 0.6 + index) * 0.18;

    // distance-based opacity
    const dist = state.camera.position.distanceTo(
      new THREE.Vector3(snippet.position[0], snippet.position[1], snippet.position[2])
    );
    const target = THREE.MathUtils.clamp(1 - Math.abs(dist - 6) / 9, 0, 1);
    if (matRef.current) {
      matRef.current.traverse((o: any) => {
        if (o.material && "opacity" in o.material) {
          o.material.opacity = THREE.MathUtils.lerp(o.material.opacity ?? 0, target, 0.06);
          o.material.transparent = true;
          o.material.depthWrite = false;
        }
      });
    }
  });

  return (
    <group
      ref={ref}
      position={[snippet.position[0], snippet.position[1], snippet.position[2]]}
    >
      <Billboard>
        <group ref={matRef}>
          <Text
            fontSize={0.22}
            color={snippet.color}
            anchorX="left"
            anchorY="middle"
            maxWidth={6}
            lineHeight={1.4}
            outlineWidth={0.008}
            outlineColor="#04050c"
            outlineOpacity={0.9}
          >
            {snippet.text}
          </Text>
        </group>
      </Billboard>
    </group>
  );
}

const CodeSnippets3D = () => {
  const items = useMemo(() => SNIPPETS, []);
  return (
    <group>
      {items.map((s, i) => (
        <FloatingSnippet key={i} snippet={s} index={i} />
      ))}
    </group>
  );
};

export default CodeSnippets3D;

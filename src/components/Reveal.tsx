import { ReactNode, CSSProperties } from "react";
import { useReveal } from "@/hooks/useReveal";

type Direction = "up" | "down" | "left" | "right" | "fade";

interface RevealProps {
  children: ReactNode;
  direction?: Direction;
  delay?: number; // ms
  className?: string;
  parallax?: number; // 0..30 — how much extra translate before reveal
  as?: keyof JSX.IntrinsicElements;
}

const offsetFor = (d: Direction, parallax: number) => {
  const p = 24 + parallax;
  switch (d) {
    case "up": return `translate3d(0, ${p}px, 0)`;
    case "down": return `translate3d(0, -${p}px, 0)`;
    case "left": return `translate3d(${p}px, 0, 0)`;
    case "right": return `translate3d(-${p}px, 0, 0)`;
    default: return "translate3d(0,0,0)";
  }
};

const Reveal = ({
  children,
  direction = "up",
  delay = 0,
  className = "",
  parallax = 0,
  as: Tag = "div",
}: RevealProps) => {
  const { ref, shown } = useReveal<HTMLDivElement>();
  const style: CSSProperties = {
    transition: "transform 900ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 700ms ease-out",
    transitionDelay: `${delay}ms`,
    transform: shown ? "translate3d(0,0,0)" : offsetFor(direction, parallax),
    opacity: shown ? 1 : 0,
    willChange: "transform, opacity",
  };
  // @ts-expect-error dynamic tag
  return <Tag ref={ref} style={style} className={className}>{children}</Tag>;
};

export default Reveal;

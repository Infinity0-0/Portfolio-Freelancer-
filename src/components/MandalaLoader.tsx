import { useEffect, useState } from "react";

interface Props {
  onComplete: () => void;
}

const MandalaLoader = ({ onComplete }: Props) => {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"draw" | "exit">("draw");

  useEffect(() => {
    const start = Date.now();
    const duration = 3600;
    const id = setInterval(() => {
      const p = Math.min(100, ((Date.now() - start) / duration) * 100);
      setProgress(p);
      if (p >= 100) {
        clearInterval(id);
        setPhase("exit");
        setTimeout(onComplete, 800);
      }
    }, 30);
    return () => clearInterval(id);
  }, [onComplete]);

  // Pre-build a small constellation of stars (deterministic positions)
  const stars = Array.from({ length: 60 }).map((_, i) => ({
    x: (i * 137.5) % 100,
    y: (i * 73.3) % 100,
    s: 1 + ((i * 7) % 3),
    d: (i * 0.13) % 4,
  }));

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#04050c] transition-opacity duration-700 ${
        phase === "exit" ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Aurora gradient backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,hsl(var(--primary)/0.28),transparent_55%),radial-gradient(ellipse_at_70%_80%,hsl(var(--accent)/0.22),transparent_55%)]" />

      {/* Subtle nebula sweep */}
      <div
        className="absolute inset-0 opacity-50"
        style={{
          background:
            "conic-gradient(from 0deg at 50% 50%, transparent 0deg, hsl(var(--primary)/0.08) 90deg, transparent 180deg, hsl(var(--accent)/0.06) 270deg, transparent 360deg)",
          animation: "spin-slow 40s linear infinite",
        }}
      />

      {/* Twinkling stars */}
      <div className="absolute inset-0 pointer-events-none">
        {stars.map((s, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: `${s.s}px`,
              height: `${s.s}px`,
              opacity: 0.6,
              boxShadow: "0 0 6px hsl(var(--primary)/0.6)",
              animation: `twinkle ${2 + (i % 4)}s ease-in-out ${s.d}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Shooting star */}
      <span
        className="absolute h-[2px] w-24 bg-gradient-to-r from-transparent via-white to-transparent"
        style={{
          top: "22%",
          left: "-10%",
          animation: "shoot 5s ease-in 1s infinite",
          filter: "drop-shadow(0 0 6px hsl(var(--primary)))",
        }}
      />

      {/* Center mandala — responsive */}
      <div className="relative z-10 w-[min(78vw,460px)] aspect-square flex items-center justify-center px-4">
        <svg
          viewBox="0 0 600 600"
          className={`w-full h-full transition-transform duration-700 ${
            phase === "exit" ? "scale-150" : "scale-100"
          }`}
        >
          <defs>
            <radialGradient id="centerGlow" cx="50%" cy="50%">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.4" />
              <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="300" cy="300" r="260" fill="url(#centerGlow)" />

          {/* Outer compass ring */}
          <g style={{ transformOrigin: "300px 300px", animation: "spin-slow 50s linear infinite" }}>
            <circle cx="300" cy="300" r="240" fill="none" stroke="hsl(var(--primary)/0.6)" strokeWidth="0.8" className="draw-line" />
            {Array.from({ length: 36 }).map((_, i) => {
              const a = (i * 10 * Math.PI) / 180;
              const long = i % 9 === 0;
              const r1 = long ? 220 : 230;
              return (
                <line
                  key={i}
                  x1={300 + Math.cos(a) * r1}
                  y1={300 + Math.sin(a) * r1}
                  x2={300 + Math.cos(a) * 240}
                  y2={300 + Math.sin(a) * 240}
                  stroke="hsl(var(--primary))"
                  strokeWidth={long ? 1.2 : 0.5}
                  opacity={long ? 0.9 : 0.4}
                />
              );
            })}
          </g>

          {/* Counter rotating delicate ring */}
          <g style={{ transformOrigin: "300px 300px", animation: "spin-reverse 70s linear infinite" }}>
            <circle cx="300" cy="300" r="180" fill="none" stroke="hsl(var(--accent)/0.55)" strokeWidth="0.6" strokeDasharray="2 6" />
            {Array.from({ length: 12 }).map((_, i) => {
              const a = (i * 30 * Math.PI) / 180;
              return (
                <circle
                  key={i}
                  cx={300 + Math.cos(a) * 180}
                  cy={300 + Math.sin(a) * 180}
                  r="3"
                  fill="hsl(var(--accent))"
                  className="animate-pulse-glow"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              );
            })}
          </g>

          {/* Inner geometric core */}
          <g style={{ transformOrigin: "300px 300px", animation: "spin-slow 30s linear infinite" }}>
            <polygon points="300,180 404,360 196,360" fill="none" stroke="hsl(var(--primary))" strokeWidth="1" opacity="0.85" />
            <polygon points="300,420 404,240 196,240" fill="none" stroke="hsl(var(--accent))" strokeWidth="1" opacity="0.85" />
          </g>

          {/* Bindu */}
          <circle cx="300" cy="300" r="9" fill="hsl(var(--primary))" className="animate-pulse-glow" />
          <circle cx="300" cy="300" r="22" fill="none" stroke="hsl(var(--primary)/0.5)" strokeWidth="0.6" />

          {/* Progress arc */}
          <circle
            cx="300"
            cy="300"
            r="275"
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="2.5"
            strokeDasharray={`${(progress / 100) * 1727} 1727`}
            transform="rotate(-90 300 300)"
            strokeLinecap="round"
            style={{ filter: "drop-shadow(0 0 10px hsl(var(--primary)))" }}
          />
        </svg>

        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-4 text-center">
          <div className="text-[9px] sm:text-[10px] tracking-[0.4em] sm:tracking-[0.5em] font-mono-mod text-primary/85 uppercase mb-2">
            ∞ · Aligning stars
          </div>
          <div className="font-display text-[2.4rem] sm:text-5xl md:text-6xl text-foreground font-light italic drop-shadow-[0_0_14px_hsl(var(--primary)/0.6)] leading-none">
            Kartik
          </div>
          <div className="font-mono-mod text-[10px] sm:text-xs text-primary/90 mt-3 tabular-nums tracking-widest">
            {String(Math.floor(progress)).padStart(3, "0")}%
          </div>
          <div className="mt-2 text-[9px] sm:text-[10px] font-mono-mod text-foreground/60 uppercase tracking-[0.3em] max-w-[14rem]">
            entering the multiverse
          </div>
        </div>
      </div>

      {/* Skip */}
      <button
        onClick={() => {
          setPhase("exit");
          setTimeout(onComplete, 500);
        }}
        className="absolute bottom-6 right-6 text-[10px] font-mono-mod uppercase tracking-[0.3em] text-foreground/50 hover:text-primary transition-colors border-b border-foreground/20 hover:border-primary pb-1"
      >
        Skip →
      </button>

      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        @keyframes shoot {
          0% { transform: translate(0, 0) rotate(15deg); opacity: 0; }
          10% { opacity: 1; }
          60% { transform: translate(120vw, 30vh) rotate(15deg); opacity: 0.8; }
          100% { transform: translate(140vw, 40vh) rotate(15deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default MandalaLoader;

import { useEffect, useRef, useState } from "react";
import { useTheme } from "./ThemeProvider";

/**
 * ThemeTransition — full-screen magical overlay played on theme change.
 * Light = sunrise zen-garden bloom (sakura petals, sun rays, glass shimmer).
 * Dark  = cosmic collapse (star bursts).
 */
const ThemeTransition = () => {
  const { theme } = useTheme();
  const [active, setActive] = useState(false);
  const [phase, setPhase] = useState<"to-light" | "to-dark" | null>(null);
  const prev = useRef(theme);

  useEffect(() => {
    if (prev.current === theme) return;
    setPhase(theme === "light" ? "to-light" : "to-dark");
    setActive(true);
    prev.current = theme;
    const t = setTimeout(() => setActive(false), 2200);
    return () => clearTimeout(t);
  }, [theme]);

  if (!active || !phase) return null;

  return (
    <div className="fixed inset-0 z-[60] pointer-events-none overflow-hidden">
      {phase === "to-light" ? (
        <>
          {/* Sunrise sky wash */}
          <div className="absolute inset-0 zen-bloom" />
          {/* Sun god rays */}
          {Array.from({ length: 9 }).map((_, i) => (
            <span
              key={`ray-${i}`}
              className="sun-ray"
              style={{
                left: `${4 + i * 11}%`,
                animationDelay: `${i * 0.07}s`,
              }}
            />
          ))}
          {/* Glass stone shimmer rising */}
          {Array.from({ length: 18 }).map((_, i) => (
            <span
              key={`g-${i}`}
              className="glass-shimmer"
              style={{
                left: `${5 + Math.random() * 90}%`,
                top: `${55 + Math.random() * 40}%`,
                width: `${8 + Math.random() * 18}px`,
                height: `${8 + Math.random() * 18}px`,
                animationDelay: `${Math.random() * 0.6}s`,
              }}
            />
          ))}
          {/* Sakura petals fluttering */}
          {Array.from({ length: 36 }).map((_, i) => (
            <span
              key={`p-${i}`}
              className="sakura-petal"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 50}%`,
                animationDelay: `${Math.random() * 0.9}s`,
              }}
            />
          ))}
        </>
      ) : (
        <>
          {/* Star collapse */}
          <div className="absolute inset-0 cosmic-collapse" />
          {Array.from({ length: 36 }).map((_, i) => (
            <span
              key={i}
              className="star-burst"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 0.5}s`,
              }}
            />
          ))}
        </>
      )}
    </div>
  );
};

export default ThemeTransition;

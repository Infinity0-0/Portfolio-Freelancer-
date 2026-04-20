import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "top", label: "Hero" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const SectionIndicator = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const compute = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      const idx = Math.min(SECTIONS.length - 1, Math.round(p * (SECTIONS.length - 1)));
      setActive(idx);
    };
    compute();
    window.addEventListener("scroll", compute, { passive: true });
    window.addEventListener("resize", compute);
    return () => {
      window.removeEventListener("scroll", compute);
      window.removeEventListener("resize", compute);
    };
  }, []);

  const handleClick = (id: string, idx: number) => {
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      // fallback: jump by proportion
      const max = document.documentElement.scrollHeight - window.innerHeight;
      window.scrollTo({ top: (idx / (SECTIONS.length - 1)) * max, behavior: "smooth" });
    }
  };

  return (
    <nav
      aria-label="Section navigation"
      className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-3 sm:gap-4"
    >
      {SECTIONS.map((s, i) => {
        const isActive = i === active;
        return (
          <button
            key={s.id}
            onClick={() => handleClick(s.id, i)}
            aria-label={`Go to ${s.label}`}
            className="group relative flex items-center justify-center"
          >
            {/* Halo ring on active */}
            <span
              className={`absolute rounded-full border transition-all duration-500 ${
                isActive
                  ? "w-5 h-5 border-primary/70 opacity-100 animate-pulse"
                  : "w-3 h-3 border-transparent opacity-0"
              }`}
            />
            {/* Dot */}
            <span
              className={`block rounded-full transition-all duration-500 ${
                isActive
                  ? "w-2.5 h-2.5 bg-primary shadow-[0_0_12px_hsl(var(--primary)/0.9)]"
                  : "w-1.5 h-1.5 bg-foreground/40 group-hover:bg-foreground/80 group-hover:scale-125"
              }`}
            />
            {/* Label tooltip */}
            <span
              className={`absolute right-full mr-3 whitespace-nowrap text-[10px] sm:text-xs font-mono-mod uppercase tracking-widest pointer-events-none transition-all duration-300 ${
                isActive
                  ? "opacity-100 text-primary translate-x-0"
                  : "opacity-0 text-foreground/70 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
              }`}
            >
              {s.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};

export default SectionIndicator;

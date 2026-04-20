import { useEffect, useRef } from "react";

/**
 * StarryBackground — twinkling stars + slow shooting stars.
 * Pure canvas, theme-aware, no mouse-driven deformation.
 */
type Star = {
  x: number;
  y: number;
  r: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  hue: number; // small variation
};

type Shooter = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
};

const StarryBackground = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let w = 0, h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    // Build many small stars
    const buildStars = (): Star[] => {
      const count = Math.min(260, Math.floor((w * h) / 6500));
      return Array.from({ length: count }).map(() => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.2 + 0.2,
        baseAlpha: Math.random() * 0.6 + 0.25,
        twinkleSpeed: Math.random() * 0.04 + 0.01,
        twinklePhase: Math.random() * Math.PI * 2,
        hue: Math.random(),
      }));
    };
    let stars = buildStars();
    window.addEventListener("resize", () => { stars = buildStars(); });

    const shooters: Shooter[] = [];

    const spawnShooter = () => {
      const fromLeft = Math.random() > 0.5;
      const startX = fromLeft ? -50 : w + 50;
      const startY = Math.random() * h * 0.6;
      const speed = 6 + Math.random() * 4;
      const angle = (fromLeft ? 1 : -1) * (Math.PI / 6 + Math.random() * 0.2);
      shooters.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed * (fromLeft ? 1 : -1),
        vy: Math.sin(Math.abs(angle)) * speed,
        life: 0,
        maxLife: 70 + Math.random() * 30,
      });
    };

    let raf = 0;
    let t = 0;

    const tick = () => {
      const isDark = document.documentElement.classList.contains("dark");
      ctx.clearRect(0, 0, w, h);

      // Hide the entire starfield in light/ocean mode — underwater world only
      if (!isDark) {
        raf = requestAnimationFrame(tick);
        return;
      }

      // Subtle nebula gradient
      const grad = ctx.createRadialGradient(w * 0.5, h * 0.4, 0, w * 0.5, h * 0.4, Math.max(w, h) * 0.7);
      grad.addColorStop(0, isDark ? "hsl(32 95% 62% / 0.06)" : "hsl(22 85% 48% / 0.04)");
      grad.addColorStop(0.5, isDark ? "hsl(195 85% 60% / 0.04)" : "hsl(195 70% 35% / 0.03)");
      grad.addColorStop(1, "transparent");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Stars
      for (const s of stars) {
        const tw = Math.sin(t * s.twinkleSpeed + s.twinklePhase) * 0.5 + 0.5;
        const alpha = s.baseAlpha * (0.4 + tw * 0.6);
        // soft glow
        ctx.beginPath();
        const color = s.hue > 0.85
          ? `hsl(32 95% 70% / ${alpha})`     // warm gold
          : s.hue > 0.7
          ? `hsl(195 85% 75% / ${alpha})`   // cyan
          : `hsl(0 0% 100% / ${alpha})`;     // white
        ctx.fillStyle = color;
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        // tiny halo for brighter stars
        if (s.r > 0.9) {
          ctx.beginPath();
          ctx.fillStyle = color.replace(/\/ [^)]+\)/, `/ ${alpha * 0.15})`);
          ctx.arc(s.x, s.y, s.r * 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Shooting stars
      if (Math.random() < 0.004 && shooters.length < 2) spawnShooter();
      for (let i = shooters.length - 1; i >= 0; i--) {
        const sh = shooters[i];
        sh.x += sh.vx;
        sh.y += sh.vy;
        sh.life++;
        const a = Math.max(0, 1 - sh.life / sh.maxLife);
        const tailLen = 60;
        const tailX = sh.x - sh.vx * (tailLen / 6);
        const tailY = sh.y - sh.vy * (tailLen / 6);
        const lg = ctx.createLinearGradient(sh.x, sh.y, tailX, tailY);
        lg.addColorStop(0, `hsl(32 95% 75% / ${a})`);
        lg.addColorStop(1, "transparent");
        ctx.strokeStyle = lg;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(sh.x, sh.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
        if (sh.life >= sh.maxLife || sh.x < -100 || sh.x > w + 100 || sh.y > h + 100) {
          shooters.splice(i, 1);
        }
      }

      t += 1;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="fixed inset-0 -z-[9] pointer-events-none"
    />
  );
};

export default StarryBackground;

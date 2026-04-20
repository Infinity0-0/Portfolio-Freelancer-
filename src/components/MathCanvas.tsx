import { useEffect, useRef } from "react";

/**
 * MathCanvas — interactive background painted to a single canvas.
 * - Particle field connected by faint lines (proximity graph)
 * - Mouse repels particles (gravity well)
 * - Floating math glyphs (π, e, φ, ∞, 0, ॐ, श्री, √) drifting
 * - Animated parametric Lissajous + golden spiral overlays
 * Theme-aware via CSS variables.
 */
const MathCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -9999, y: -9999, active: false });

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);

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

    // Read theme colors from CSS vars
    const getColors = () => {
      const styles = getComputedStyle(document.documentElement);
      const ink = styles.getPropertyValue("--ink").trim() || styles.getPropertyValue("--foreground").trim();
      const primary = styles.getPropertyValue("--primary").trim();
      const accent = styles.getPropertyValue("--accent").trim();
      const isDark = document.documentElement.classList.contains("dark");
      return {
        ink: `hsl(${ink})`,
        primary: `hsl(${primary})`,
        accent: `hsl(${accent})`,
        isDark,
      };
    };

    // Particles
    const PARTICLE_COUNT = Math.min(90, Math.floor((w * h) / 18000));
    const particles = Array.from({ length: PARTICLE_COUNT }).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.4 + 0.4,
    }));

    // Floating math glyphs
    const glyphSet = ["π", "e", "φ", "∞", "Σ", "∫", "θ", "λ", "Ω", "τ", "δ", "∇", "ψ", "ζ", "√", "α", "β", "γ"];
    const glyphs = Array.from({ length: 14 }).map(() => ({
      char: glyphSet[Math.floor(Math.random() * glyphSet.length)],
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
      size: Math.random() * 28 + 16,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.003,
      alpha: Math.random() * 0.08 + 0.04,
    }));

    // Lissajous curves orbit
    let t = 0;

    const onMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      mouse.current.active = true;
    };
    const onLeave = () => { mouse.current.active = false; mouse.current.x = -9999; mouse.current.y = -9999; };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);

    let raf = 0;
    const tick = () => {
      const colors = getColors();
      ctx.clearRect(0, 0, w, h);

      // ----- Background gradient wash -----
      const grad = ctx.createRadialGradient(
        mouse.current.active ? mouse.current.x : w / 2,
        mouse.current.active ? mouse.current.y : h / 2,
        0,
        w / 2, h / 2, Math.max(w, h) * 0.7
      );
      grad.addColorStop(0, colors.isDark ? `hsl(22 85% 48% / 0.10)` : `hsl(22 85% 48% / 0.06)`);
      grad.addColorStop(1, "transparent");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // ----- Lissajous curve (math beauty) -----
      ctx.save();
      ctx.translate(w * 0.85, h * 0.2);
      ctx.strokeStyle = colors.primary;
      ctx.globalAlpha = colors.isDark ? 0.18 : 0.12;
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      const A = 80, B = 80, a = 3, b = 2, delta = t * 0.002;
      for (let i = 0; i <= 400; i++) {
        const u = (i / 400) * Math.PI * 2;
        const x = A * Math.sin(a * u + delta);
        const y = B * Math.sin(b * u);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();

      // ----- Golden spiral (Fibonacci) -----
      ctx.save();
      ctx.translate(w * 0.12, h * 0.85);
      ctx.strokeStyle = colors.accent;
      ctx.globalAlpha = colors.isDark ? 0.2 : 0.14;
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      const phi = 1.61803398875;
      for (let i = 0; i < 600; i++) {
        const angle = i * 0.1 + t * 0.0008;
        const r = Math.pow(phi, angle / (Math.PI / 2)) * 0.5;
        const x = Math.cos(angle) * r;
        const y = Math.sin(angle) * r;
        if (r > 200) break;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();

      // ----- Floating glyphs -----
      ctx.save();
      glyphs.forEach((g) => {
        // mouse repulsion
        const dx = g.x - mouse.current.x;
        const dy = g.y - mouse.current.y;
        const dist2 = dx * dx + dy * dy;
        if (mouse.current.active && dist2 < 22500) {
          const f = (22500 - dist2) / 22500;
          g.vx += (dx / Math.sqrt(dist2 + 1)) * f * 0.05;
          g.vy += (dy / Math.sqrt(dist2 + 1)) * f * 0.05;
        }
        g.vx *= 0.985;
        g.vy *= 0.985;
        g.x += g.vx;
        g.y += g.vy;
        g.rot += g.vr;
        if (g.x < -50) g.x = w + 50;
        if (g.x > w + 50) g.x = -50;
        if (g.y < -50) g.y = h + 50;
        if (g.y > h + 50) g.y = -50;

        ctx.save();
        ctx.translate(g.x, g.y);
        ctx.rotate(g.rot);
        ctx.globalAlpha = g.alpha * (colors.isDark ? 1.5 : 1);
        ctx.fillStyle = colors.ink;
        ctx.font = `${g.size}px 'Cormorant Garamond', serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(g.char, 0, 0);
        ctx.restore();
      });
      ctx.restore();

      // ----- Particles + connecting lines -----
      const linkDist = 130;
      particles.forEach((p) => {
        // mouse interaction (gentle attraction within range)
        const dx = mouse.current.x - p.x;
        const dy = mouse.current.y - p.y;
        const dist2 = dx * dx + dy * dy;
        if (mouse.current.active && dist2 < 30000) {
          const f = (30000 - dist2) / 30000;
          p.vx -= (dx / Math.sqrt(dist2 + 1)) * f * 0.08;
          p.vy -= (dy / Math.sqrt(dist2 + 1)) * f * 0.08;
        }
        p.vx *= 0.99;
        p.vy *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
      });

      // Draw connections
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < linkDist) {
            const alpha = (1 - d / linkDist) * (colors.isDark ? 0.25 : 0.18);
            ctx.strokeStyle = colors.ink.replace("hsl", "hsla").replace(")", `, ${alpha})`);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      particles.forEach((p) => {
        ctx.fillStyle = colors.primary;
        ctx.globalAlpha = colors.isDark ? 0.7 : 0.55;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      // ----- Mouse aura (ripple) -----
      if (mouse.current.active) {
        const r = 90 + Math.sin(t * 0.05) * 10;
        const aura = ctx.createRadialGradient(mouse.current.x, mouse.current.y, 0, mouse.current.x, mouse.current.y, r);
        aura.addColorStop(0, colors.isDark ? `hsl(30 95% 60% / 0.18)` : `hsl(22 85% 48% / 0.14)`);
        aura.addColorStop(1, "transparent");
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(mouse.current.x, mouse.current.y, r, 0, Math.PI * 2);
        ctx.fill();

        // Concentric ring
        ctx.strokeStyle = colors.primary;
        ctx.globalAlpha = 0.25;
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        ctx.arc(mouse.current.x, mouse.current.y, 40 + Math.sin(t * 0.04) * 6, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(mouse.current.x, mouse.current.y, 70 + Math.cos(t * 0.04) * 8, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      t += 1;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 pointer-events-none"
      aria-hidden="true"
    />
  );
};

export default MathCanvas;

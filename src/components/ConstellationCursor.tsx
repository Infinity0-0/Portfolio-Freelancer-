import { useEffect, useRef, useState } from "react";

/**
 * ConstellationCursor — glowing dot + trailing ring.
 * After the cursor is idle for ~1.5s, faint lines are drawn from the cursor
 * to the 5 nearest "stars" (sampled points on screen). On any movement, lines fade.
 */
type StarPoint = { x: number; y: number };

const IDLE_MS = 1500;
const NUM_STARS = 90;
const NEAREST = 5;

const ConstellationCursor = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: pos.x, y: pos.y };
    let raf = 0;
    let idleTimer = 0;
    let constellationAlpha = 0; // 0..1 fade
    let stars: StarPoint[] = [];

    const buildStars = () => {
      stars = Array.from({ length: NUM_STARS }).map(() => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
      }));
    };
    buildStars();

    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars();
    };
    resize();
    window.addEventListener("resize", resize);

    const triggerIdle = () => {
      window.clearTimeout(idleTimer);
      // moved → fade out
      constellationAlpha = Math.max(0, constellationAlpha - 0.15);
      idleTimer = window.setTimeout(() => {
        // start fade-in (handled in tick by checking flag)
        (triggerIdle as any)._idle = true;
      }, IDLE_MS);
      (triggerIdle as any)._idle = false;
    };

    const onMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      setVisible(true);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      }
      triggerIdle();
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      setHovering(
        !!t.closest("a, button, [role='button'], input, textarea, select, [data-cursor-hover]")
      );
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      // smooth ring follow
      ring.x += (pos.x - ring.x) * 0.18;
      ring.y += (pos.y - ring.y) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      }

      // constellation alpha fade
      const idle = (triggerIdle as any)._idle === true;
      if (idle) constellationAlpha = Math.min(1, constellationAlpha + 0.04);
      else constellationAlpha = Math.max(0, constellationAlpha - 0.06);

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      if (constellationAlpha > 0.01) {
        // find nearest N stars to cursor
        const withDist = stars
          .map((s) => ({ s, d: Math.hypot(s.x - pos.x, s.y - pos.y) }))
          .sort((a, b) => a.d - b.d)
          .slice(0, NEAREST);

        // draw faint lines and small star dots
        for (const { s, d } of withDist) {
          const distFade = Math.max(0, 1 - d / 380);
          const a = constellationAlpha * distFade * 0.55;
          if (a <= 0.01) continue;

          // line
          const grad = ctx.createLinearGradient(pos.x, pos.y, s.x, s.y);
          grad.addColorStop(0, `hsl(32 95% 70% / ${a})`);
          grad.addColorStop(1, `hsl(195 85% 75% / ${a * 0.4})`);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(pos.x, pos.y);
          ctx.lineTo(s.x, s.y);
          ctx.stroke();

          // star dot
          ctx.beginPath();
          ctx.fillStyle = `hsl(32 95% 80% / ${constellationAlpha * 0.9})`;
          ctx.arc(s.x, s.y, 1.4, 0, Math.PI * 2);
          ctx.fill();
          // halo
          ctx.beginPath();
          ctx.fillStyle = `hsl(32 95% 70% / ${constellationAlpha * 0.18})`;
          ctx.arc(s.x, s.y, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    document.addEventListener("mouseleave", onLeave);
    document.documentElement.style.cursor = "none";

    // start idle countdown
    triggerIdle();

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(idleTimer);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("resize", resize);
      document.removeEventListener("mouseleave", onLeave);
      document.documentElement.style.cursor = "";
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[9997]"
        style={{ mixBlendMode: "screen" }}
      />
      <div
        ref={dotRef}
        aria-hidden
        className={`pointer-events-none fixed top-0 left-0 z-[9999] h-2 w-2 rounded-full bg-primary shadow-[0_0_14px_hsl(var(--primary))] transition-opacity duration-200 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        style={{ mixBlendMode: "screen" }}
      />
      <div
        ref={ringRef}
        aria-hidden
        className={`pointer-events-none fixed top-0 left-0 z-[9998] rounded-full border border-primary/60 transition-[width,height,opacity,background-color] duration-200 ease-out ${
          visible ? "opacity-100" : "opacity-0"
        } ${hovering ? "h-12 w-12 bg-primary/10 backdrop-blur-sm" : "h-8 w-8"}`}
        style={{ mixBlendMode: "screen" }}
      />
    </>
  );
};

export default ConstellationCursor;

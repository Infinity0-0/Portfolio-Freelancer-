const Hero = () => {
  return (
    <section id="top" className="relative min-h-screen flex items-center px-4 sm:px-6 lg:px-12 pt-20 sm:pt-24">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-6 sm:space-y-8">
          <div className="flex items-center gap-3 text-[10px] sm:text-xs font-mono-mod uppercase tracking-[0.25em] sm:tracking-[0.3em] text-ink-soft reveal-up">
            <span className="w-8 h-px bg-primary" />
            <span className="text-primary animate-pulse">●</span> Available for freelance · Full-Stack
          </div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-8xl lg:text-[9rem] leading-[0.9] text-ink reveal-up text-glow-soft" style={{ animationDelay: "0.1s" }}>
            Kartik<br />
            <span className="italic text-primary">Singh</span>
            <span className="text-primary">.</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-ink max-w-2xl text-balance reveal-up font-light leading-relaxed text-veil px-4 sm:px-6 py-4 sm:py-5" style={{ animationDelay: "0.3s" }}>
            I architect scalable web applications with{" "}
            <span className="text-primary font-medium">Python, Django & React</span> — designing high-performance APIs and
            crafting interfaces where geometry meets logic.
          </p>

          {/* Live math identity ribbon */}
          <div className="flex flex-wrap gap-x-4 sm:gap-x-6 gap-y-2 text-[10px] sm:text-xs font-mono-mod text-ink-soft reveal-up" style={{ animationDelay: "0.4s" }}>
            <span><span className="text-primary">e<sup>iπ</sup></span> + 1 = 0</span>
            <span className="opacity-60">·</span>
            <span><span className="text-primary">φ</span> = (1 + √5) / 2</span>
            <span className="opacity-60">·</span>
            <span><span className="text-primary">∑</span> 1/n² = π²/6</span>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 reveal-up" style={{ animationDelay: "0.55s" }}>
            <a
              href="#contact"
              className="group relative inline-flex items-center gap-2 sm:gap-3 bg-ink text-background px-5 sm:px-7 py-3 sm:py-4 text-xs sm:text-sm font-mono-mod uppercase tracking-wider overflow-hidden"
            >
              <span className="relative z-10">Start a project</span>
              <span className="relative z-10 group-hover:translate-x-1 transition-transform">→</span>
              <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </a>
            <a
              href="/Kartik_Singh_CV.pdf"
              download
              className="group relative inline-flex items-center gap-2 sm:gap-3 border border-primary text-primary hover:text-background px-5 sm:px-7 py-3 sm:py-4 text-xs sm:text-sm font-mono-mod uppercase tracking-wider overflow-hidden transition-colors"
            >
              <span className="relative z-10">Download CV</span>
              <span className="relative z-10 group-hover:translate-y-0.5 transition-transform">↓</span>
              <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-300 -z-0" />
            </a>
            <a
              href="#work"
              className="text-xs sm:text-sm font-mono-mod uppercase tracking-wider text-ink-soft hover:text-ink transition-colors border-b border-ink/30 pb-1"
            >
              View Work
            </a>
          </div>
        </div>

        <div className="lg:col-span-4 hidden lg:block">
          <div className="relative aspect-square">
            <svg viewBox="0 0 400 400" className="w-full h-full">
              <defs>
                <radialGradient id="heroGlow">
                  <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="200" cy="200" r="180" fill="url(#heroGlow)" />
              <g style={{ transformOrigin: "200px 200px" }} className="animate-spin-slow">
                <circle cx="200" cy="200" r="180" fill="none" stroke="hsl(var(--ink))" strokeWidth="0.5" />
                <circle cx="200" cy="200" r="140" fill="none" stroke="hsl(var(--ink))" strokeWidth="0.5" />
                {Array.from({ length: 8 }).map((_, i) => {
                  const a = (i * 45 * Math.PI) / 180;
                  return (
                    <circle
                      key={i}
                      cx={200 + Math.cos(a) * 90}
                      cy={200 + Math.sin(a) * 90}
                      r="90"
                      fill="none"
                      stroke="hsl(var(--primary))"
                      strokeWidth="0.4"
                      opacity="0.5"
                    />
                  );
                })}
              </g>
              <g style={{ transformOrigin: "200px 200px" }} className="animate-spin-reverse">
                <polygon points="200,80 320,290 80,290" fill="none" stroke="hsl(var(--primary))" strokeWidth="0.8" />
                <polygon points="200,320 320,110 80,110" fill="none" stroke="hsl(var(--accent))" strokeWidth="0.8" />
              </g>
              {/* Center: infinity symbol — math elegance */}
              <text x="200" y="212" textAnchor="middle" fontSize="36" fill="hsl(var(--primary))" fontFamily="serif" fontStyle="italic" opacity="0.9">∞</text>
              <circle cx="200" cy="200" r="6" fill="hsl(var(--primary))" className="animate-pulse-glow" />
            </svg>
          </div>
        </div>

        {/* Bottom marquee stats */}
        <div className="lg:col-span-12 mt-8 sm:mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 pt-8 sm:pt-10 border-t border-ink/10 reveal-up" style={{ animationDelay: "0.7s" }}>
          {[
            { k: "3+", v: "Years building" },
            { k: "10+", v: "Projects shipped" },
            { k: "REST", v: "API specialist" },
            { k: "BCA", v: "2025 Graduate" },
          ].map((s) => (
            <div key={s.v} className="group">
              <div className="font-display text-3xl sm:text-4xl text-ink group-hover:text-primary transition-colors">{s.k}</div>
              <div className="text-[10px] sm:text-xs font-mono-mod uppercase tracking-wider text-ink-soft mt-1">{s.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Hero;

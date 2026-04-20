import Reveal from "@/components/Reveal";

const About = () => {
  return (
    <section id="about" className="relative px-4 sm:px-6 lg:px-12 py-20 sm:py-32">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8 lg:gap-12">
        <div className="lg:col-span-4">
          <div className="sticky top-32">
            <Reveal direction="left">
              <div className="text-[10px] sm:text-xs font-mono-mod uppercase tracking-[0.25em] sm:tracking-[0.3em] text-primary mb-4">
                <span className="text-ink-soft mr-2">01</span> About
              </div>
            </Reveal>
            <Reveal direction="left" delay={120}>
              <h2 className="font-display text-4xl sm:text-5xl text-ink leading-tight text-glow-soft">
                Logic, <em className="text-primary">geometry</em>, and code.
              </h2>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-6">
          <Reveal direction="right" delay={80}>
            <div className="text-veil p-5 sm:p-6 md:p-8 space-y-4 sm:space-y-5 text-base sm:text-lg text-ink leading-relaxed font-light">
              <p>
                I'm a <span className="text-ink font-medium">detail-oriented Full-Stack Developer</span> with hands-on
                experience architecting scalable web applications. My work lives at the intersection of clean backend
                systems and interfaces that feel inevitable.
              </p>
              <p>
                I specialize in designing high-performance APIs with{" "}
                <span className="text-ink font-medium">Python (Django, FastAPI)</span> and crafting responsive frontends in
                React. I have a deep understanding of MySQL, MongoDB, and Linux environments — and I leverage AI-driven
                tools to optimize workflows and ship real-world solutions faster.
              </p>
              <p>
                Outside of code, I'm fascinated by mathematics — especially the geometry of circles. There's something
                quietly perfect about how complex systems emerge from simple rules.
              </p>
            </div>
          </Reveal>

          <Reveal direction="up" delay={200}>
            <div className="pt-4 grid grid-cols-2 gap-x-8 gap-y-4 text-sm font-mono-mod">
              {[
                ["Location", "India"],
                ["Education", "BCA · 2025"],
                ["Focus", "Full-Stack"],
                ["Status", "Available"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between border-b border-ink/10 pb-2">
                  <span className="text-ink-soft uppercase tracking-wider text-xs">{k}</span>
                  <span className="text-ink">{v}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
export default About;

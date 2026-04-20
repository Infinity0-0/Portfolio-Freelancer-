import Reveal from "@/components/Reveal";

const items = [
  {
    year: "2024 — Present",
    role: "Backend Developer",
    org: "Project: Shiphere",
    points: [
      "Developed and integrated REST APIs for Shiphere using Django",
      "Optimized backend performance using AI-assisted development tools",
      "Used AI tools to accelerate development and solve complex problems",
    ],
  },
  {
    year: "2022 — 2025",
    role: "Bachelor of Computer Application",
    org: "Modern College of Professional Studies · CCS University",
    points: [
      "Specialized in full-stack web development and database systems",
      "Built personal projects spanning React frontends and Python backends",
    ],
  },
  {
    year: "2021 — 2022",
    role: "Higher Secondary · Class XII",
    org: "Bal Gyan Public School · CBSE",
    points: ["Foundation in mathematics and computer science"],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="relative px-4 sm:px-6 lg:px-12 py-20 sm:py-32">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8 lg:gap-12">
        <div className="lg:col-span-4">
          <Reveal direction="left">
            <div className="text-[10px] sm:text-xs font-mono-mod uppercase tracking-[0.25em] sm:tracking-[0.3em] text-primary mb-4">
              <span className="text-ink-soft mr-2">04</span> Journey
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-ink text-glow-soft">
              A <em className="text-primary">timeline</em>.
            </h2>
          </Reveal>
        </div>

        <div className="lg:col-span-8 relative">
          <div className="absolute left-0 top-2 bottom-2 w-px bg-primary/30" />
          <div className="space-y-8">
            {items.map((it, i) => (
              <Reveal key={i} direction="right" delay={i * 100} parallax={15}>
                <div className="relative pl-7 sm:pl-8 group text-veil p-5 sm:p-6">
                  <div className="absolute left-[-5px] top-7 w-[11px] h-[11px] rounded-full border-2 border-primary bg-background group-hover:bg-primary transition-colors" />
                  <div className="text-[10px] sm:text-xs font-mono-mod uppercase tracking-wider text-primary mb-2">{it.year}</div>
                  <h3 className="font-display text-xl sm:text-2xl text-ink">{it.role}</h3>
                  <div className="text-xs sm:text-sm text-ink-soft mb-3 sm:mb-4 italic">{it.org}</div>
                  <ul className="space-y-2 text-sm sm:text-base text-ink font-light">
                    {it.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span className="text-primary">—</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
export default Experience;

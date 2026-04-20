import Reveal from "@/components/Reveal";

type Skill = { name: string; level: number };
type Group = { title: string; tag: string; symbol: string; items: Skill[] };

const groups: Group[] = [
  {
    title: "Frontend",
    tag: "interface",
    symbol: "◐",
    items: [
      { name: "React", level: 92 },
      { name: "TypeScript", level: 85 },
      { name: "Tailwind CSS", level: 90 },
      { name: "HTML5 / CSS3", level: 95 },
    ],
  },
  {
    title: "Backend",
    tag: "core",
    symbol: "△",
    items: [
      { name: "Python", level: 94 },
      { name: "Django", level: 90 },
      { name: "FastAPI", level: 86 },
      { name: "REST APIs", level: 92 },
    ],
  },
  {
    title: "Databases",
    tag: "memory",
    symbol: "◇",
    items: [
      { name: "MySQL", level: 88 },
      { name: "MongoDB", level: 80 },
      { name: "Firebase", level: 78 },
      { name: "PostgreSQL", level: 82 },
    ],
  },
  {
    title: "Tools & Env",
    tag: "ritual",
    symbol: "✶",
    items: [
      { name: "Git & GitHub", level: 92 },
      { name: "Postman", level: 88 },
      { name: "Linux / Bash", level: 80 },
      { name: "AI Tools", level: 85 },
    ],
  },
];

const dirs = ["up", "down", "up", "down"] as const;

const Skills = () => {
  return (
    <section id="skills" className="relative px-6 lg:px-12 py-24 md:py-32">
      <div className="max-w-7xl mx-auto">
        <Reveal direction="up">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
            <div>
              <div className="text-xs font-mono-mod uppercase tracking-[0.3em] text-primary mb-4">
                <span className="text-ink-soft mr-2">02</span> Toolkit
              </div>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-ink text-glow-soft">
                The <em className="text-primary">instruments</em>.
              </h2>
              <p className="mt-4 text-sm md:text-base text-ink-soft max-w-xl">
                Hand-picked craft tools — the ones I reach for daily to ship reliable, fast software.
              </p>
            </div>
            <div className="hidden md:flex items-center gap-2 font-mono-mod text-xs text-ink-soft">
              <span className="w-12 h-px bg-primary/50" />
              {groups.length} disciplines
            </div>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {groups.map((g, i) => (
            <Reveal key={g.title} direction={dirs[i]} delay={i * 90} parallax={10}>
              <div className="text-veil p-6 md:p-7 group hover:border-primary/40 transition-all duration-500 h-full relative overflow-hidden">
                {/* subtle corner glyph */}
                <div className="absolute -top-6 -right-6 text-7xl text-primary/10 font-display select-none pointer-events-none">
                  {g.symbol}
                </div>

                <div className="flex items-center justify-between mb-5 relative">
                  <span className="font-mono-mod text-[10px] uppercase tracking-widest text-ink-soft">
                    0{i + 1} · {g.tag}
                  </span>
                  <span className="text-primary text-lg group-hover:rotate-180 transition-transform duration-700">
                    {g.symbol}
                  </span>
                </div>

                <h3 className="font-display text-2xl md:text-[1.7rem] mb-5 text-ink relative">
                  {g.title}
                </h3>

                <ul className="space-y-3 font-mono-mod text-xs md:text-[13px] text-ink relative">
                  {g.items.map((it, idx) => (
                    <li key={it.name} className="space-y-1.5">
                      <div className="flex items-baseline justify-between">
                        <span className="flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-primary" />
                          {it.name}
                        </span>
                        <span className="text-[10px] text-ink-soft tabular-nums">
                          {it.level}
                        </span>
                      </div>
                      {/* skill bar */}
                      <div className="h-[3px] w-full bg-ink/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-primary to-primary-glow rounded-full origin-left animate-skill-fill"
                          style={
                            {
                              ["--w" as any]: `${it.level}%`,
                              animationDelay: `${i * 120 + idx * 80}ms`,
                            } as React.CSSProperties
                          }
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

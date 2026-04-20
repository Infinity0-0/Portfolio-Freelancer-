import Reveal from "@/components/Reveal";

const projects = [
  {
    n: "01",
    title: "Music Streaming Web App",
    tag: "Django · React · Media",
    desc: "A responsive streaming platform with real-time audio controls and dynamic playlist management. Built a robust Django backend handling user data and media storage at scale.",
    stack: ["Django", "React", "MySQL", "REST"],
  },
  {
    n: "02",
    title: "Sync Web App",
    tag: "Frontend · API Architecture",
    desc: "Responsive frontend in HTML5/CSS3/JS with seamless backend integration. Architected complex API requests and data flow for real-time data consistency under load.",
    stack: ["JavaScript", "REST APIs", "Real-time"],
  },
  {
    n: "03",
    title: "Shiphere — Backend",
    tag: "Django · REST · AI-Optimized",
    desc: "Developed and integrated REST APIs for the Shiphere platform using Django. Optimized backend performance and accelerated problem-solving with AI-assisted development tools.",
    stack: ["Django", "REST APIs", "AI Tools"],
  },
];

const Projects = () => {
  return (
    <section id="work" className="relative px-4 sm:px-6 lg:px-12 py-20 sm:py-32">
      <div className="max-w-7xl mx-auto">
        <Reveal direction="up">
          <div className="mb-12 sm:mb-20">
            <div className="text-[10px] sm:text-xs font-mono-mod uppercase tracking-[0.25em] sm:tracking-[0.3em] text-primary mb-4">
              <span className="text-ink-soft mr-2">03</span> Selected Work
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-ink max-w-3xl text-glow-soft">
              Things I've <em className="text-primary">built</em>.
            </h2>
          </div>
        </Reveal>

        <div className="space-y-4 sm:space-y-6">
          {projects.map((p, i) => (
            <Reveal key={p.n} direction={i % 2 === 0 ? "left" : "right"} delay={i * 80} parallax={20}>
              <article className="group text-veil hover:border-primary/40 transition-all duration-500 p-6 sm:p-8 md:p-12 grid md:grid-cols-12 gap-4 sm:gap-6 items-start cursor-pointer">
                <div className="md:col-span-1 font-mono-mod text-xs sm:text-sm text-primary">{p.n}</div>
                <div className="md:col-span-4">
                  <h3 className="font-display text-2xl sm:text-3xl md:text-4xl mb-2 text-ink group-hover:translate-x-2 group-hover:text-primary transition-all duration-500">
                    {p.title}
                  </h3>
                  <div className="text-[10px] sm:text-xs font-mono-mod uppercase tracking-wider text-ink-soft">{p.tag}</div>
                </div>
                <p className="md:col-span-5 text-sm sm:text-base leading-relaxed text-ink font-light">{p.desc}</p>
                <div className="md:col-span-2 flex md:justify-end items-start gap-2 flex-wrap">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="text-[10px] font-mono-mod uppercase tracking-wider border border-primary/40 text-ink px-2 py-1"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Projects;

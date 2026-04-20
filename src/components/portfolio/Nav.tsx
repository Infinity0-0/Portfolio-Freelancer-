import ThemeToggle from "@/components/ThemeToggle";

const Nav = () => {
  const links = [
    { href: "#about", label: "About" },
    { href: "#work", label: "Work" },
    { href: "#experience", label: "Experience" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 backdrop-blur-md bg-background/60 border-b border-ink/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 h-14 sm:h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 group">
          <svg width="24" height="24" viewBox="0 0 40 40" className="group-hover:rotate-180 transition-transform duration-700 sm:w-7 sm:h-7">
            <circle cx="20" cy="20" r="18" fill="none" stroke="hsl(var(--ink))" strokeWidth="0.8" />
            <circle cx="20" cy="20" r="12" fill="none" stroke="hsl(var(--primary))" strokeWidth="0.8" />
            <circle cx="20" cy="20" r="3" fill="hsl(var(--primary))" />
          </svg>
          <span className="font-display text-lg sm:text-xl italic text-ink">Kartik</span>
        </a>
        <ul className="hidden md:flex items-center gap-8 text-sm font-mono-mod">
          {links.map((l, i) => (
            <li key={l.href}>
              <a href={l.href} className="relative group text-ink-soft hover:text-ink transition-colors">
                <span className="text-primary mr-1.5 text-xs">0{i + 1}</span>
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary group-hover:w-full transition-all duration-300" />
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden sm:inline-block text-xs font-mono-mod uppercase tracking-widest border border-ink/30 px-4 py-2 hover:bg-ink hover:text-background transition-colors text-ink"
          >
            Let's talk
          </a>
        </div>
      </div>
    </nav>
  );
};
export default Nav;

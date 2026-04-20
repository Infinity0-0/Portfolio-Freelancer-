const Footer = () => (
  <footer className="px-6 lg:px-12 py-10 border-t border-ink/10">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono-mod text-ink-soft uppercase tracking-wider">
      <div>© {new Date().getFullYear()} Kartik Singh - All rights reserved.</div>
      <div className="flex items-center gap-2">
        <span className="w-1 h-1 rounded-full bg-primary animate-pulse" />
        Available for new work
      </div>
    </div>
  </footer>
);
export default Footer;

export default function Footer() {
  return (
    <footer className="py-12 px-4 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <span className="text-white font-bold text-xs">D</span>
          </div>
          <span className="text-sm font-semibold">
            DataFlow <span className="text-muted font-normal">GTM</span>
          </span>
        </div>

        <div className="flex items-center gap-6">
          <a href="#problem" className="text-xs text-muted hover:text-foreground transition">
            Why Us
          </a>
          <a href="#services" className="text-xs text-muted hover:text-foreground transition">
            Services
          </a>
          <a href="#process" className="text-xs text-muted hover:text-foreground transition">
            Process
          </a>
          <a href="#lead-magnet" className="text-xs text-muted hover:text-foreground transition">
            Free Playbook
          </a>
        </div>

        <p className="text-xs text-muted">
          &copy; {new Date().getFullYear()} DataFlow GTM. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-4 overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute top-40 right-1/4 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />

      <div className="relative max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-surface-light mb-8">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs text-muted">
            Now onboarding Q2 2026 clients
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-tight mb-6">
          Your data is a goldmine.
          <br />
          <span className="gradient-text">We help you act on it.</span>
        </h1>

        <p className="text-lg sm:text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
          We collect, enrich, and deliver revenue-ready data straight to your CRM
          — so your sales team spends time closing, not cleaning spreadsheets.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#lead-magnet"
            className="px-8 py-4 text-base font-semibold rounded-xl bg-primary hover:bg-primary-dark text-white transition animate-pulse-glow"
          >
            Download the Free GTM Data Playbook
          </a>
          <a
            href="#process"
            className="px-8 py-4 text-base font-semibold rounded-xl border border-border hover:border-primary/50 text-foreground transition"
          >
            See How It Works
          </a>
        </div>

        {/* Trust bar */}
        <div className="mt-16 pt-8 border-t border-border">
          <p className="text-xs text-muted uppercase tracking-wider mb-6">
            Trusted by GTM teams at
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-40">
            {["SaaS Co", "TechStart", "ScaleUp", "GrowthHQ", "DataDriven"].map((name) => (
              <span key={name} className="text-lg font-semibold tracking-wide">
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function CTA() {
  return (
    <section className="py-24 px-4 bg-surface">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Ready to turn your data into pipeline?
        </h2>
        <p className="text-muted mb-8 max-w-xl mx-auto leading-relaxed">
          Book a free 30-minute strategy call. We&apos;ll audit your current data stack
          and show you exactly how to 3x your pipeline with better data ops.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#lead-magnet"
            className="px-8 py-4 text-base font-semibold rounded-xl bg-primary hover:bg-primary-dark text-white transition"
          >
            Book Strategy Call
          </a>
          <a
            href="#lead-magnet"
            className="px-8 py-4 text-base font-semibold rounded-xl border border-border hover:border-primary/50 text-foreground transition"
          >
            Download Free Playbook
          </a>
        </div>
      </div>
    </section>
  );
}

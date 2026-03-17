const steps = [
  {
    number: "1",
    title: "Discovery Call",
    description: "We learn your ICP, target verticals, existing data sources, and CRM setup.",
    duration: "30 min",
  },
  {
    number: "2",
    title: "Data Audit & Strategy",
    description: "We audit your current data quality and design a custom collection + enrichment workflow.",
    duration: "2-3 days",
  },
  {
    number: "3",
    title: "Build & Enrich",
    description: "We build your prospect lists, run multi-source enrichment waterfalls, and score every lead.",
    duration: "5-7 days",
  },
  {
    number: "4",
    title: "CRM Delivery & Activation",
    description: "Clean, scored data flows into your CRM with segmentation, tags, and routing rules live.",
    duration: "1-2 days",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
            How It Works
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Live in your CRM within 2 weeks
          </h2>
          <p className="text-muted max-w-xl mx-auto">
            No 6-month implementations. No complex onboarding. We move fast so
            you see results fast.
          </p>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          <div className="space-y-12">
            {steps.map((step, i) => (
              <div key={i} className="relative flex items-start gap-6 md:gap-0">
                {/* Left content (desktop) */}
                <div className={`hidden md:block md:w-1/2 ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pr-12 md:text-right md:order-1 md:invisible'}`}>
                  {i % 2 === 0 && (
                    <div>
                      <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                      <p className="text-sm text-muted leading-relaxed">{step.description}</p>
                      <span className="inline-block mt-3 text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                        {step.duration}
                      </span>
                    </div>
                  )}
                </div>

                {/* Circle */}
                <div className="shrink-0 w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm z-10 md:absolute md:left-1/2 md:-translate-x-1/2">
                  {step.number}
                </div>

                {/* Right content (desktop) */}
                <div className={`hidden md:block md:w-1/2 ${i % 2 !== 0 ? 'md:pl-12' : 'md:pl-12 md:invisible'}`}>
                  {i % 2 !== 0 && (
                    <div>
                      <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                      <p className="text-sm text-muted leading-relaxed">{step.description}</p>
                      <span className="inline-block mt-3 text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                        {step.duration}
                      </span>
                    </div>
                  )}
                </div>

                {/* Mobile content */}
                <div className="md:hidden">
                  <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{step.description}</p>
                  <span className="inline-block mt-3 text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {step.duration}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

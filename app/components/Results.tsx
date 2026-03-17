const stats = [
  { value: "150+", label: "Data sources enriched from" },
  { value: "95%", label: "Email verification rate" },
  { value: "3x", label: "Pipeline increase avg." },
  { value: "<2 wks", label: "Time to first delivery" },
];

const testimonials = [
  {
    quote:
      "We went from manually building lists in spreadsheets to having a fully enriched pipeline flowing into HubSpot automatically. Our SDRs now spend 100% of their time selling.",
    name: "Sarah K.",
    role: "VP of Sales, Series B SaaS",
  },
  {
    quote:
      "The data quality improvement was immediate. We cut our bounce rate from 15% to under 2%, and our lead-to-opportunity conversion jumped 40% in the first quarter.",
    name: "Marcus T.",
    role: "Head of Growth, FinTech Startup",
  },
  {
    quote:
      "They understood our ICP deeply and delivered exactly the contacts we needed — enriched, scored, and ready to go. It felt like adding 3 people to our ops team overnight.",
    name: "Priya R.",
    role: "RevOps Lead, B2B Marketplace",
  },
];

export default function Results() {
  return (
    <section id="results" className="py-24 px-4 bg-surface">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
            Results
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Data that actually <span className="gradient-text">drives revenue</span>
          </h2>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((s, i) => (
            <div key={i} className="text-center p-6 rounded-2xl bg-background border border-border">
              <p className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                {s.value}
              </p>
              <p className="text-xs text-muted">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="gradient-border rounded-2xl p-8 bg-background"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <svg
                    key={j}
                    className="w-4 h-4 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm text-muted leading-relaxed mb-6 italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div>
                <p className="text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-muted">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

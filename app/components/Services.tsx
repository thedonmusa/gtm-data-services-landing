const services = [
  {
    step: "01",
    title: "Data Collection & Discovery",
    description:
      "We identify and pull high-quality prospect data from 150+ sources — firmographics, technographics, intent signals, and more. No more manual list building.",
    features: [
      "Company & contact discovery",
      "Firmographic data (size, revenue, funding)",
      "Technographic signals (tech stack detection)",
      "Intent data & buying signals",
    ],
    color: "from-primary to-primary-light",
  },
  {
    step: "02",
    title: "Data Enrichment & Scoring",
    description:
      "Every record gets enriched through a multi-source waterfall — verified emails, LinkedIn profiles, phone numbers, and ICP scoring so you know exactly who to prioritize.",
    features: [
      "Multi-source email verification",
      "ICP fit scoring & tiering",
      "Automated data cleansing",
      "Duplicate detection & merging",
    ],
    color: "from-accent to-blue-400",
  },
  {
    step: "03",
    title: "CRM Integration & Activation",
    description:
      "Clean, scored, enriched data flows directly into your CRM — segmented and tagged — so your sales team can act immediately on the highest-value leads.",
    features: [
      "Direct CRM sync (HubSpot, Salesforce, etc.)",
      "Lead routing & assignment rules",
      "Automated segmentation & tagging",
      "Real-time pipeline updates",
    ],
    color: "from-green-400 to-emerald-400",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-4 bg-surface">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
            Our Services
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            From raw data to <span className="gradient-text">revenue-ready pipeline</span>
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            A done-for-you GTM data engine. We handle the entire data lifecycle so
            your team can focus on what they do best — selling.
          </p>
        </div>

        <div className="space-y-8">
          {services.map((s, i) => (
            <div
              key={i}
              className="gradient-border rounded-2xl p-8 md:p-10 bg-background hover:bg-surface-light transition"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div
                  className={`shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center`}
                >
                  <span className="text-lg font-bold text-white">{s.step}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-3">{s.title}</h3>
                  <p className="text-muted mb-5 leading-relaxed">
                    {s.description}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {s.features.map((f, j) => (
                      <div key={j} className="flex items-center gap-2">
                        <svg
                          className="w-4 h-4 text-green-400 shrink-0"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        <span className="text-sm text-muted">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

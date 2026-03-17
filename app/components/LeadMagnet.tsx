"use client";

import { useState } from "react";

const chapters = [
  "Chapter 1: The GTM Data Stack — What You Actually Need",
  "Chapter 2: Building Your ICP Scoring Model",
  "Chapter 3: Multi-Source Enrichment Waterfalls",
  "Chapter 4: CRM Data Hygiene Playbook",
  "Chapter 5: Automating Lead Routing & Activation",
  "Bonus: 50+ Data Sources Comparison Matrix",
];

export default function LeadMagnet() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1000));
    setSubmitted(true);
    setLoading(false);
  };

  return (
    <section id="lead-magnet" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="gradient-border rounded-3xl p-8 md:p-12 bg-surface relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/5 rounded-full blur-3xl" />

          <div className="relative grid md:grid-cols-2 gap-10 items-center">
            {/* Left — content */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-6">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Free Download
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                The GTM Data Playbook
              </h2>
              <p className="text-muted mb-6 leading-relaxed">
                The exact framework we use to build revenue-ready data pipelines
                for B2B teams. 40+ pages of actionable strategies, templates, and
                tool comparisons.
              </p>

              <ul className="space-y-3">
                {chapters.map((ch, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-primary shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <span className="text-sm text-muted">{ch}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right — form */}
            <div className="bg-background rounded-2xl p-8 border border-border">
              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="w-8 h-8 text-green-400"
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
                  </div>
                  <h3 className="text-xl font-bold mb-2">Check your inbox!</h3>
                  <p className="text-sm text-muted">
                    The GTM Data Playbook is on its way to {email}
                  </p>
                </div>
              ) : (
                <>
                  <h3 className="text-lg font-bold mb-1">
                    Get your free copy
                  </h3>
                  <p className="text-sm text-muted mb-6">
                    Join 2,000+ GTM professionals who&apos;ve downloaded the playbook.
                  </p>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-1.5">
                        First name
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John"
                        className="w-full px-4 py-3 rounded-lg bg-surface border border-border text-foreground placeholder:text-muted/50 focus:outline-none focus:border-primary transition text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-1.5">
                        Work email
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@company.com"
                        className="w-full px-4 py-3 rounded-lg bg-surface border border-border text-foreground placeholder:text-muted/50 focus:outline-none focus:border-primary transition text-sm"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full px-6 py-3.5 rounded-lg bg-primary hover:bg-primary-dark text-white font-semibold text-sm transition disabled:opacity-50"
                    >
                      {loading ? "Sending..." : "Download Free Playbook"}
                    </button>
                    <p className="text-xs text-muted text-center">
                      No spam. Unsubscribe anytime.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

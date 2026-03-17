# The GTM Data Playbook
## How B2B Teams Build Revenue-Ready Data Pipelines

---

## Chapter 1: The GTM Data Stack — What You Actually Need

### The Problem With Most GTM Data Stacks
Most B2B companies have data scattered across 5-10 tools that don't talk to each other. The result: duplicates, missing fields, stale records, and a CRM that nobody trusts.

### The Modern GTM Data Stack
A properly architected GTM data stack has three layers:

**Layer 1: Collection**
- Company discovery (firmographics, technographics)
- Contact discovery (decision-makers at target accounts)
- Intent signals (job changes, funding events, tech installs)

**Layer 2: Enrichment**
- Multi-source data waterfalls (not just one provider)
- Email verification (reduce bounce rates below 2%)
- ICP scoring (prioritize who matters most)
- Data cleansing (standardize, deduplicate, validate)

**Layer 3: Activation**
- CRM integration (HubSpot, Salesforce, Pipedrive)
- Lead routing (right lead, right rep, right time)
- Segmentation (tier-based outreach strategies)
- Automated workflows (trigger actions on data changes)

### Tool Comparison Matrix
| Category | Budget Option | Mid-Market | Enterprise |
|----------|--------------|------------|------------|
| Company Data | Apollo | Clay | ZoomInfo |
| Contact Data | Apollo | Clay + Waterfall | ZoomInfo + Lusha |
| Email Verification | NeverBounce | ZeroBounce | Kickbox |
| Enrichment | Clearbit Free | Clay Waterfall | ZoomInfo + Clearbit |
| CRM | HubSpot Free | HubSpot Pro | Salesforce |
| Intent Data | Bombora (basic) | Clay Signals | 6sense |

---

## Chapter 2: Building Your ICP Scoring Model

### Why Most ICP Definitions Fail
"We sell to mid-market SaaS companies" is not an ICP. A real ICP is a weighted scoring model that quantifies fit across multiple dimensions.

### The 5-Dimension ICP Scoring Framework

**Dimension 1: Industry Fit (0-25 points)**
- Primary verticals (exact match): 25 pts
- Adjacent verticals (partial match): 15 pts
- Tangential verticals: 5 pts

**Dimension 2: Company Size (0-25 points)**
- Sweet spot (e.g., 51-200 employees): 25 pts
- Acceptable (e.g., 201-500): 20 pts
- Stretch (e.g., 11-50 or 501-1000): 10 pts

**Dimension 3: Funding & Revenue Stage (0-20 points)**
- Series A-C with recent raise: 20 pts
- Bootstrapped profitable: 15 pts
- Pre-seed/Seed: 5 pts

**Dimension 4: Technology Signals (0-15 points)**
- Uses complementary tech (e.g., HubSpot + Salesforce): 15 pts
- Uses adjacent tech: 10 pts
- No signal: 0 pts

**Dimension 5: Behavioral Intent (0-15 points)**
- Recent job posting for relevant role: 15 pts
- Company growth signals: 10 pts
- Hiring freeze / layoffs: -10 pts

### Tier Classification
| Tier | Score Range | Action |
|------|------------|--------|
| T1 (Hot) | 75-100 | Multi-channel outbound + personalized sequences |
| T2 (Warm) | 55-74 | Standard outbound sequences |
| T3 (Nurture) | 35-54 | Add to nurture campaigns |
| DQ (Disqualified) | 0-34 | Do not contact |

---

## Chapter 3: Multi-Source Enrichment Waterfalls

### Why Single-Source Enrichment Fails
No single data provider covers more than 60-70% of the B2B market. If you rely on one source, you're missing 30-40% of your addressable market.

### The Waterfall Approach
A waterfall runs multiple providers in sequence, falling through to the next source when the previous one returns no data.

**Example Email Waterfall:**
1. Clay (built-in providers) → ~65% coverage
2. Apollo → +15% incremental
3. Hunter.io → +8% incremental
4. RocketReach → +5% incremental
5. Pattern matching + verification → +3% incremental

**Total coverage: ~96%**

### Waterfall Design Principles
1. **Order by accuracy, not coverage** — Start with the most reliable source
2. **Verify everything** — Run all emails through verification before CRM load
3. **Track source attribution** — Know which provider found each data point
4. **Monitor hit rates** — If a provider drops below 10% incremental, remove it
5. **Respect rate limits** — Stagger API calls to avoid throttling

### Cost Optimization
- Don't enrich DQ'd companies (save 30-40% of credits)
- Enrich T1 accounts fully, T2 selectively, T3 minimally
- Cache results to avoid re-enriching the same records
- Negotiate annual contracts with providers for volume discounts

---

## Chapter 4: CRM Data Hygiene Playbook

### The Cost of Bad Data
- 30% of sales rep time wasted on bad data (Salesforce Research)
- 25% of B2B databases decay annually (Gartner)
- $15M average annual cost of poor data quality (IBM)

### The Data Hygiene Framework

**Daily Automation:**
- Bounce detection and email status updates
- Duplicate detection on new records
- Job change monitoring for key contacts

**Weekly Process:**
- Enrichment refresh for stale records (>90 days old)
- Missing field audit (company size, industry, revenue)
- Lead status reconciliation

**Monthly Audit:**
- Full database health score
- Provider accuracy comparison
- Coverage gap analysis by segment
- ICP score recalculation

### Field Standardization Rules
| Field | Standard Format | Example |
|-------|----------------|---------|
| Company Name | Title Case, no Inc/LLC | "Acme Software" |
| Industry | Predefined picklist | "SaaS", "FinTech", "HealthTech" |
| Employee Count | Numeric range | "51-200" |
| Revenue | USD range | "$10M-$50M" |
| Funding Stage | Standardized | "Series B" |
| Job Title | Normalized | "VP of Sales" (not "Vice President, Sales & BD") |

---

## Chapter 5: Automating Lead Routing & Activation

### The Speed-to-Lead Imperative
Responding within 5 minutes = 21x more likely to qualify a lead (InsideSales.com). Most companies respond in 42 hours.

### Automated Routing Framework

**Route by Tier:**
- T1 leads → Immediate alert to AE + personalized sequence
- T2 leads → SDR queue with enrichment context
- T3 leads → Automated nurture sequence
- DQ leads → Suppression list

**Route by Segment:**
- Enterprise (500+ employees) → Enterprise AE
- Mid-Market (50-499) → MM AE
- SMB (1-49) → Self-serve or SMB team

**Route by Signal:**
- Pricing page visit + T1 score → Immediate AE notification
- Job change at target account → SDR outreach trigger
- Funding announcement → Personalized congratulations + pitch

### CRM Automation Templates

**Template 1: New Lead Processing**
```
Trigger: New lead created
→ Enrich via waterfall
→ Score against ICP
→ Assign tier
→ Route to appropriate owner
→ Trigger appropriate sequence
```

**Template 2: Lead Recycling**
```
Trigger: Lead untouched for 30 days
→ Re-enrich data
→ Rescore
→ If score improved → Re-route
→ If score same → Extend nurture
→ If score decreased → Move to archive
```

---

## Bonus: 50+ Data Sources Comparison Matrix

### Company Data Providers
| Provider | Coverage | Accuracy | Cost | Best For |
|----------|----------|----------|------|----------|
| Clay | 85% | High | $$ | Waterfall orchestration |
| Apollo | 75% | Medium-High | $ | Budget-friendly starting point |
| ZoomInfo | 90% | High | $$$$ | Enterprise teams |
| Clearbit | 70% | High | $$$ | Tech companies |
| Crunchbase | 60% | High | $$ | Startup/VC ecosystem |
| PitchBook | 55% | Very High | $$$$ | Financial data |

### Contact Data Providers
| Provider | Email Coverage | Phone Coverage | Cost |
|----------|---------------|----------------|------|
| Clay Waterfall | 90%+ | 70% | $$ |
| Apollo | 75% | 60% | $ |
| ZoomInfo | 85% | 80% | $$$$ |
| Lusha | 70% | 75% | $$ |
| RocketReach | 65% | 50% | $$ |
| Hunter.io | 60% | N/A | $ |

### Intent Data Providers
| Provider | Signal Types | Cost | Best For |
|----------|-------------|------|----------|
| Bombora | Topic-level | $$$ | Content engagement |
| 6sense | Account-level | $$$$ | Enterprise ABM |
| Clay Signals | Job changes, funding | $$ | Event-driven outbound |
| G2 | Software research | $$$ | SaaS companies |
| TrustRadius | Software research | $$$ | Enterprise software |

---

## Getting Started Checklist

- [ ] Define your ICP with the 5-dimension scoring model
- [ ] Audit your current CRM data quality (field completeness, accuracy)
- [ ] Select your enrichment waterfall stack (min. 3 sources)
- [ ] Set up email verification before any outbound
- [ ] Build automated lead routing rules by tier
- [ ] Implement weekly data hygiene processes
- [ ] Track enrichment hit rates and optimize monthly

---

*Built by DataFlow GTM — We turn raw data into revenue-ready pipelines.*

*Want us to build this for you? Book a free strategy call at dataflowgtm.com*

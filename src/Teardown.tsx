interface Finding {
  n: number;
  before: string;
  after: string;
  finding: string;
  fix: string;
  impact: string;
}

const FINDINGS: Finding[] = [
  {
    n: 1,
    before: "Mystery-discount quiz popup on load",
    after: "Dismissible offer + exit-intent capture",
    finding:
      "A mystery-discount quiz popup fires on page load, interrupting the first impression before the visitor has seen a single product.",
    fix: "Replace it with a non-blocking, dismissible offer strip and capture email on exit-intent / deep scroll instead.",
    impact: "Less mobile bounce, intent preserved.",
  },
  {
    n: 2,
    before: "Three+ stacked banners",
    after: "One slim trust bar",
    finding:
      "Pride countdown, free-shipping, happy-customers and limited-batch banners stack on top of each other, pushing content down and adding visual noise.",
    fix: "Consolidate everything into one slim, elegant trust bar with the three highest-value promises.",
    impact: "Faster first paint, less clutter.",
  },
  {
    n: 3,
    before: "100+ images on one PDP",
    after: "Focused 5-image lazy gallery",
    finding:
      "The product page renders 100+ images, hammering mobile load and burying the buy decision under endless scrolling.",
    fix: "Curate a focused, lazy-loaded 5-image gallery with a thumbnail strip and a sticky main image on desktop.",
    impact: "Better mobile LCP.",
  },
  {
    n: 4,
    before: "Trust signals scattered",
    after: "4 badges under Add to Cart",
    finding:
      "Returns, guarantee, shipping and social proof are scattered across the page, far from the moment of decision.",
    fix: "Group four compact trust badges directly under the Add to Cart button.",
    impact: "Reduces purchase anxiety at the decision point.",
  },
  {
    n: 5,
    before: "No persistent mobile ATC",
    after: "Sticky mobile add-to-cart bar",
    finding:
      "On mobile, the Add to Cart button scrolls away — and most of the traffic is mobile.",
    fix: "Add a sticky bottom add-to-cart bar that appears once the buy box scrolls out of view.",
    impact: "Recovers scroll-depth conversions.",
  },
  {
    n: 6,
    before: "Flat collection grid",
    after: "Uniform cards + working filters",
    finding:
      "The collection grid has inconsistent card heights and no real filtering or sorting, so browsing feels aimless.",
    fix: "Standardise the cards, add hover quick-add, and ship working filter chips and sort.",
    impact: "Higher browse-to-PDP rate.",
  },
  {
    n: 7,
    before: "Urgency overload",
    after: "One honest scarcity line + story",
    finding:
      "Countdowns and 'limited' claims pile up until they read as pressure, not authenticity — which erodes trust for a fine-jewelry buyer.",
    fix: "Keep one honest small-batch scarcity line and add a character story to deepen emotional connection and lift set/AOV.",
    impact: "Trust + average order value.",
  },
];

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 text-gold shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function Teardown() {
  return (
    <div className="animate-fadeup max-w-5xl mx-auto px-4 pt-8">
      <header className="text-center max-w-2xl mx-auto">
        <p className="eyebrow">CRO Teardown</p>
        <h1 className="font-display text-4xl sm:text-5xl tracking-wide mt-2 leading-none">
          WHAT I CHANGED &amp; WHY
        </h1>
        <p className="text-sm text-muted mt-4 leading-relaxed">
          A live redesign concept built from the real kraymerart.com. Each card
          below pairs an issue observed on the live storefront with a concrete fix
          and the conversion impact it targets.
        </p>
      </header>

      <div className="mt-12 space-y-4">
        {FINDINGS.map((f) => (
          <article
            key={f.n}
            className="card-surface p-5 sm:p-6 transition-all duration-300 hover:border-gold/60"
          >
            <div className="flex items-start gap-4">
              <span className="font-display text-2xl text-gold/80 leading-none pt-0.5 w-8 shrink-0">
                {String(f.n).padStart(2, "0")}
              </span>
              <div className="flex-1">
                {/* Before -> After framing */}
                <div className="flex flex-wrap items-center gap-2.5 mb-4">
                  <span className="text-xs px-2.5 py-1 rounded-md border border-hair text-muted line-through decoration-muted/50">
                    {f.before}
                  </span>
                  <Arrow />
                  <span className="text-xs px-2.5 py-1 rounded-md border border-gold/60 text-goldlite bg-gold/10">
                    {f.after}
                  </span>
                </div>

                <dl className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <dt className="eyebrow mb-1">Finding</dt>
                    <dd className="text-sm text-muted leading-relaxed">{f.finding}</dd>
                  </div>
                  <div>
                    <dt className="eyebrow mb-1">Fix</dt>
                    <dd className="text-sm text-white/90 leading-relaxed">{f.fix}</dd>
                  </div>
                  <div>
                    <dt className="eyebrow mb-1">Impact</dt>
                    <dd className="text-sm text-goldlite leading-relaxed">{f.impact}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </article>
        ))}
      </div>

      <p className="text-center text-xs text-muted/80 mt-12 max-w-xl mx-auto leading-relaxed">
        Concept and build by Tobias Brown. Findings are based on the publicly
        available live storefront; product imagery is hotlinked from the brand's
        public CDN for demonstration only. Not affiliated with Kraymer Art.
      </p>
    </div>
  );
}

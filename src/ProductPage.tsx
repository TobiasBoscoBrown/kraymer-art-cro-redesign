import { useEffect, useRef, useState } from "react";
import { byId } from "./data";
import { Accordion, CraftIcon, Stars } from "./ui";
import { ProductCard } from "./ProductCard";

const durin = byId("durin");

const GALLERY = [
  { src: durin.img, alt: "Durin Necklace, front view" },
  { src: durin.alt!, alt: "Durin Necklace, detail view" },
  { src: byId("lyney").img, alt: "Durin Necklace styled shot" },
  { src: byId("lynette").img, alt: "Durin Necklace on chain detail" },
  { src: byId("yae-raiden").img, alt: "Durin Necklace styled with earrings" },
];

const RELATED = ["lyney", "lynette", "lyney-lynette-set", "yae-raiden"].map(byId);

const TRUST = [
  { label: "60-day returns", icon: "return" },
  { label: "Lifetime guarantee", icon: "shield" },
  { label: "Ships in 48h", icon: "truck" },
  { label: "10,000+ happy customers", icon: "heart" },
];

const REVIEWS = [
  {
    name: "Mara V.",
    rating: 5,
    text: "The detailing is unreal — it photographs like couture and the gold has held up beautifully. Felt like a real heirloom, not merch.",
  },
  {
    name: "Devon K.",
    rating: 5,
    text: "Bought the Durin piece for my partner who is deep in the fandom. The weight and finish are genuinely fine-jewelry quality.",
  },
  {
    name: "Aisha R.",
    rating: 5,
    text: "Arrived in two days in gorgeous packaging. The sterling silver chain is substantial and the gemstone catches light perfectly.",
  },
];

function MiniTrustIcon({ name }: { name: string }) {
  const c = "h-5 w-5 text-gold";
  if (name === "return")
    return (
      <svg viewBox="0 0 24 24" className={c} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M3 12a9 9 0 109-9 9 9 0 00-7.5 4" />
        <path d="M4 3v4h4" />
      </svg>
    );
  if (name === "shield")
    return (
      <svg viewBox="0 0 24 24" className={c} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 3l7 3v5c0 5-3.5 8-7 9-3.5-1-7-4-7-9V6l7-3z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    );
  if (name === "truck")
    return (
      <svg viewBox="0 0 24 24" className={c} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M3 6h11v9H3zM14 9h4l3 3v3h-7" />
        <circle cx="7" cy="18" r="1.6" />
        <circle cx="17" cy="18" r="1.6" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" className={c} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M12 20s-7-4.3-7-9.3A3.7 3.7 0 0112 8a3.7 3.7 0 017 2.7c0 5-7 9.3-7 9.3z" />
    </svg>
  );
}

export default function ProductPage() {
  const [active, setActive] = useState(0);
  const [metal, setMetal] = useState("Gold");
  const [length, setLength] = useState("45cm");
  const [qty, setQty] = useState(1);
  const [showSticky, setShowSticky] = useState(false);
  const buyBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = buyBoxRef.current;
    if (!el) return;
    const onScroll = () => {
      const past = el.getBoundingClientRect().bottom < 0;
      setShowSticky(past);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="animate-fadeup">
      <div className="max-w-6xl mx-auto px-4 pt-6">
        {/* Breadcrumb */}
        <nav className="text-xs text-muted mb-5" aria-label="Breadcrumb">
          <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">
            Genshin Collection
          </a>
          <span className="mx-2 text-gold/60">/</span>
          <span className="text-white">Durin Necklace</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Gallery */}
          <div className="lg:sticky lg:top-32 self-start">
            <div className="card-surface overflow-hidden aspect-square bg-ink">
              <img
                key={active}
                src={GALLERY[active].src}
                alt={GALLERY[active].alt}
                loading="lazy"
                className="h-full w-full object-cover animate-fadeup"
              />
            </div>
            <div className="mt-3 flex gap-2.5 overflow-x-auto no-scrollbar">
              {GALLERY.map((g, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  aria-label={`View image ${i + 1}`}
                  className={`shrink-0 h-16 w-16 sm:h-20 sm:w-20 rounded-lg overflow-hidden border transition-all duration-200 ${
                    i === active ? "border-gold" : "border-hair opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={g.src} alt={g.alt} loading="lazy" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Buy box */}
          <div ref={buyBoxRef}>
            <p className="eyebrow">Genshin Impact · Durin</p>
            <h1 className="font-display text-4xl sm:text-5xl tracking-wide mt-2 leading-none">
              DURIN NECKLACE
            </h1>
            <div className="flex items-center gap-2 mt-3">
              <Stars value={4.9} />
              <span className="text-sm text-muted">4.9 · 412 reviews</span>
            </div>

            <div className="flex items-baseline gap-3 mt-4">
              <span className="text-2xl text-white font-medium">$185</span>
              <span className="text-base text-muted line-through">$230</span>
              <span className="text-xs uppercase tracking-[0.14em] text-gold">Save $45</span>
            </div>

            <p className="mt-3 text-sm text-muted">
              18K gold vermeil · 925 sterling silver · ethically sourced gemstones
            </p>

            {/* Metal */}
            <div className="mt-6">
              <p className="eyebrow mb-2">Metal</p>
              <div className="flex gap-2">
                {["Gold", "Silver"].map((m) => (
                  <button
                    key={m}
                    onClick={() => setMetal(m)}
                    className={`pill ${metal === m ? "pill-active" : ""}`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* Length */}
            <div className="mt-4">
              <p className="eyebrow mb-2">Chain length</p>
              <div className="flex gap-2">
                {["45cm", "50cm"].map((l) => (
                  <button
                    key={l}
                    onClick={() => setLength(l)}
                    className={`pill ${length === l ? "pill-active" : ""}`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-4">
              <p className="eyebrow mb-2">Quantity</p>
              <div className="inline-flex items-center border border-hair rounded-md">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="px-3.5 py-2 text-muted hover:text-white transition-colors"
                >
                  −
                </button>
                <span className="w-10 text-center text-white" aria-live="polite">
                  {qty}
                </span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="px-3.5 py-2 text-muted hover:text-white transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-6 space-y-3">
              <button className="btn-gold w-full py-3.5 text-sm tracking-[0.1em] uppercase">
                Add to Cart — ${185 * qty}
              </button>
              <button className="btn-outline w-full py-3.5 text-sm tracking-[0.1em] uppercase">
                Buy it now
              </button>
            </div>

            {/* Trust row */}
            <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2">
              {TRUST.map((t) => (
                <div
                  key={t.label}
                  className="card-surface flex flex-col items-center text-center gap-1.5 px-2 py-3"
                >
                  <MiniTrustIcon name={t.icon} />
                  <span className="text-[10px] uppercase tracking-[0.08em] text-muted leading-tight">
                    {t.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Honest scarcity */}
            <p className="mt-4 text-xs text-muted flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold inline-block" />
              Small-batch craft — 23 left in this run
            </p>

            {/* Accordions */}
            <div className="mt-6">
              <Accordion title="Description" defaultOpen>
                A statement piece for the Durin devotee. The pendant is hand-finished
                in 18K gold vermeil over solid 925 sterling silver, set with an
                ethically sourced gemstone that nods to the character's lore. Designed
                to be worn every day and kept for years.
              </Accordion>
              <Accordion title="Materials & Care">
                18K gold vermeil over 925 sterling silver. Ethically sourced
                gemstones. To keep the finish bright, store dry and away from
                perfume, and polish gently with the included cloth. Avoid showering
                or swimming while wearing.
              </Accordion>
              <Accordion title="Shipping & Returns">
                Ships within 48 hours with tracked delivery. Free shipping over $50.
                60-day risk-free returns and a lifetime guarantee on craftsmanship —
                if anything is wrong, we make it right.
              </Accordion>
            </div>
          </div>
        </div>
      </div>

      {/* The Story */}
      <section className="max-w-3xl mx-auto px-4 mt-20 text-center">
        <p className="eyebrow">The Story</p>
        <h2 className="font-serif text-3xl sm:text-4xl mt-3 text-white">
          Forged from a legend, made to be worn
        </h2>
        <p className="mt-5 text-muted leading-relaxed">
          Durin's tale is one of depth, loyalty, and a fire that refuses to dim.
          We translated that spirit into metal and stone — a piece with real
          weight, deliberate edges, and a warm gold glow that feels alive against
          the skin. It isn't a costume accessory; it's a quiet token of the story
          you carry, crafted to the standard of fine jewelry so it can travel with
          you long after the next chapter begins.
        </p>
      </section>

      {/* Craftsmanship strip */}
      <section className="max-w-6xl mx-auto px-4 mt-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { icon: "gold", h: "18K gold vermeil", p: "Rich, durable gold over solid silver." },
            { icon: "silver", h: "925 sterling silver", p: "A substantial, hypoallergenic base." },
            { icon: "gem", h: "Ethical gemstones", p: "Responsibly sourced, hand-set stones." },
            { icon: "hand", h: "Made by artisans", p: "Hand-finished by professional makers." },
          ].map((c) => (
            <div key={c.h} className="card-surface p-5 flex flex-col gap-2.5">
              <CraftIcon name={c.icon} />
              <h3 className="text-sm font-medium text-white">{c.h}</h3>
              <p className="text-xs text-muted leading-relaxed">{c.p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="max-w-6xl mx-auto px-4 mt-20">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <p className="eyebrow">Reviews</p>
            <div className="flex items-end gap-3 mt-2">
              <span className="font-display text-5xl text-gold leading-none">4.9</span>
              <div className="pb-1">
                <Stars value={5} />
                <p className="text-xs text-muted mt-1">from 10,000+ customers</p>
              </div>
            </div>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {REVIEWS.map((r) => (
            <figure key={r.name} className="bg-ivory text-ink rounded-xl p-5 flex flex-col gap-3">
              <Stars value={r.rating} className="text-gold" />
              <blockquote className="text-sm leading-relaxed text-ink/90">
                “{r.text}”
              </blockquote>
              <figcaption className="text-xs font-medium text-ink/70 mt-auto">
                {r.name} · Verified buyer
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Guarantee band */}
      <section className="max-w-6xl mx-auto px-4 mt-16">
        <div className="rounded-2xl border border-gold/60 bg-gradient-to-r from-gold/10 to-transparent px-6 py-8 text-center">
          <p className="font-serif text-2xl sm:text-3xl text-white">
            60-day risk-free returns + lifetime guarantee
          </p>
          <p className="text-sm text-muted mt-2">
            Wear it, love it, or send it back. Our craftsmanship is covered for life.
          </p>
        </div>
      </section>

      {/* Complete the look */}
      <section className="max-w-6xl mx-auto px-4 mt-20">
        <p className="eyebrow text-center">Complete the look</p>
        <h2 className="font-serif text-3xl text-center mt-2 mb-8 text-white">
          Pairs beautifully with
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {RELATED.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      {/* Sticky mobile ATC */}
      <div
        className={`lg:hidden fixed inset-x-0 bottom-0 z-50 bg-ink/95 backdrop-blur-md border-t border-hair transition-transform duration-300 ${
          showSticky ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="flex items-center gap-3 px-4 py-3">
          <img
            src={durin.img}
            alt=""
            loading="lazy"
            className="h-11 w-11 rounded-md object-cover border border-hair"
          />
          <div className="min-w-0 flex-1">
            <p className="text-xs text-white truncate">Durin Necklace</p>
            <p className="text-sm text-gold font-medium">${185 * qty}</p>
          </div>
          <button className="btn-gold px-5 py-2.5 text-xs tracking-[0.1em] uppercase whitespace-nowrap">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

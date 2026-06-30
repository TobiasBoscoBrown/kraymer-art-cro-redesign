import { useState } from "react";
import { Wordmark } from "./ui";

export type View = "product" | "collection" | "teardown";

/* ---------- Consolidated announcement bar ---------- */
export function AnnouncementBar() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className="bg-ink2 border-b border-hair text-center relative">
      <p className="text-[11px] sm:text-xs tracking-[0.14em] text-muted py-2 px-8 uppercase">
        Free shipping over $50
        <span className="text-gold mx-2">·</span>
        60-day risk-free returns
        <span className="text-gold mx-2">·</span>
        Lifetime guarantee
      </p>
      <button
        onClick={() => setOpen(false)}
        aria-label="Dismiss announcement"
        className="absolute right-2 top-1/2 -translate-y-1/2 text-muted hover:text-white transition-colors p-1"
      >
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>
  );
}

function IconBtn({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <button
      aria-label={label}
      className="text-muted hover:text-goldlite transition-colors p-1.5"
    >
      {children}
    </button>
  );
}

/* ---------- Sticky header + view toggle ---------- */
export function Header({
  view,
  setView,
}: {
  view: View;
  setView: (v: View) => void;
}) {
  const nav = ["Anime Jewelry", "Genshin", "Sets", "About"];
  const tabs: { id: View; label: string }[] = [
    { id: "product", label: "Product Page" },
    { id: "collection", label: "Collection" },
    { id: "teardown", label: "CRO Teardown" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-ink/90 backdrop-blur-md border-b border-hair">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-3 items-center h-16">
          <nav className="hidden md:flex gap-6" aria-label="Primary">
            {nav.map((n) => (
              <a
                key={n}
                href="#"
                onClick={(e) => e.preventDefault()}
                className="text-xs uppercase tracking-[0.16em] text-muted hover:text-white transition-colors"
              >
                {n}
              </a>
            ))}
          </nav>
          <div className="flex md:justify-center justify-start">
            <Wordmark />
          </div>
          <div className="flex justify-end items-center gap-1">
            <IconBtn label="Search">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.3-4.3" />
              </svg>
            </IconBtn>
            <IconBtn label="Cart">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M6 6h15l-1.5 9h-12L6 6z" />
                <path d="M6 6L5 3H2" />
                <circle cx="9" cy="20" r="1.4" />
                <circle cx="18" cy="20" r="1.4" />
              </svg>
            </IconBtn>
          </div>
        </div>
      </div>

      {/* View toggle */}
      <div className="border-t border-hair bg-ink2/60">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-center gap-1 py-2 overflow-x-auto no-scrollbar">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setView(t.id)}
                className={`whitespace-nowrap text-[11px] sm:text-xs uppercase tracking-[0.14em] px-3.5 py-1.5 rounded-full transition-all duration-200 ${
                  view === t.id
                    ? "bg-gold text-ink font-semibold"
                    : "text-muted hover:text-white border border-transparent hover:border-hair"
                }`}
                aria-current={view === t.id ? "page" : undefined}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}

/* ---------- Footer ---------- */
export function Footer() {
  const cols: { h: string; links: string[] }[] = [
    { h: "Shop", links: ["Anime Jewelry", "Genshin Collection", "Earrings", "Sets", "Mystery Box"] },
    { h: "Help", links: ["Shipping", "Returns", "Size Guide", "Care", "Contact"] },
    { h: "Brand", links: ["Our Story", "Craftsmanship", "Reviews", "Wholesale"] },
  ];
  return (
    <footer className="border-t border-hair bg-ink2 mt-20">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <Wordmark className="items-start" />
            <p className="mt-4 text-sm text-muted leading-relaxed max-w-xs">
              Handcrafted fine jewelry inspired by your favourite characters.
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.h}>
              <h4 className="eyebrow mb-3">{c.h}</h4>
              <ul className="space-y-2">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      className="text-sm text-muted hover:text-white transition-colors"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 pt-6 border-t border-hair">
          <p className="text-xs text-muted/80 leading-relaxed">
            Independent CRO redesign concept for Kraymer Art — built by Tobias
            Brown using publicly available brand assets. Not affiliated.
          </p>
        </div>
      </div>
    </footer>
  );
}

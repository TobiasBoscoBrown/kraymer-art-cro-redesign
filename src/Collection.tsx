import { useMemo, useState } from "react";
import { PRODUCTS, type ProductType } from "./data";
import { ProductCard } from "./ProductCard";

type Filter = "All" | "Necklaces" | "Earrings" | "Sets" | "Boxes";
type Sort = "Featured" | "Price: Low to High" | "Price: High to Low";

const FILTERS: Filter[] = ["All", "Necklaces", "Earrings", "Sets", "Boxes"];
const SORTS: Sort[] = ["Featured", "Price: Low to High", "Price: High to Low"];

const FILTER_MAP: Record<Exclude<Filter, "All">, ProductType> = {
  Necklaces: "Necklace",
  Earrings: "Earrings",
  Sets: "Set",
  Boxes: "Box",
};

export default function Collection() {
  const [filter, setFilter] = useState<Filter>("All");
  const [sort, setSort] = useState<Sort>("Featured");

  const items = useMemo(() => {
    let list = [...PRODUCTS];
    if (filter !== "All") {
      const t = FILTER_MAP[filter];
      list = list.filter((p) => p.type === t);
    }
    if (sort === "Price: Low to High") list.sort((a, b) => a.price - b.price);
    if (sort === "Price: High to Low") list.sort((a, b) => b.price - a.price);
    return list;
  }, [filter, sort]);

  return (
    <div className="animate-fadeup">
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 pt-8 pb-6 text-center">
        <p className="eyebrow">Collection</p>
        <h1 className="font-display text-4xl sm:text-6xl tracking-wide mt-2 leading-none">
          GENSHIN COLLECTION
        </h1>
        <p className="text-sm text-muted mt-3">
          {PRODUCTS.length} pieces · Handcrafted fine jewelry inspired by your
          favourite characters.
        </p>
      </section>

      {/* Sticky filter / sort bar */}
      <div className="sticky top-[8.5rem] z-30 bg-ink/90 backdrop-blur-md border-y border-hair">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          {/* Mobile filters button */}
          <details className="sm:hidden relative">
            <summary className="pill list-none flex items-center gap-2">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M4 6h16M7 12h10M10 18h4" />
              </svg>
              Filters
            </summary>
            <div className="absolute left-0 mt-2 w-44 card-surface p-2 z-40 space-y-1">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`block w-full text-left text-sm px-3 py-1.5 rounded-md transition-colors ${
                    filter === f ? "bg-gold text-ink" : "text-muted hover:text-white"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </details>

          {/* Desktop filter chips */}
          <div className="hidden sm:flex gap-2 flex-wrap">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`pill ${filter === f ? "pill-active" : ""}`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Sort */}
          <label className="flex items-center gap-2 text-xs text-muted shrink-0">
            <span className="hidden sm:inline uppercase tracking-[0.14em]">Sort</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="bg-panel border border-hair rounded-md text-white text-sm px-3 py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-goldlite/40"
              aria-label="Sort products"
            >
              {SORTS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {/* Grid */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <p className="text-xs text-muted mb-4">{items.length} results</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {items.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
        {items.length === 0 && (
          <p className="text-center text-muted py-16">No pieces in this filter yet.</p>
        )}
      </section>
    </div>
  );
}

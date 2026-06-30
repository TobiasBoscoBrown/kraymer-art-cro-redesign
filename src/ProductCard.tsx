import { useState } from "react";
import type { Product } from "./data";
import { usd } from "./data";
import { Badge, Stars } from "./ui";

export function ProductCard({ p }: { p: Product }) {
  const [hover, setHover] = useState(false);
  const showAlt = hover && p.alt;
  return (
    <div
      className="group card-surface overflow-hidden flex flex-col transition-all duration-300 hover:border-gold/60"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="relative aspect-square overflow-hidden bg-ink">
        <img
          src={p.img}
          alt={p.title}
          loading="lazy"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            showAlt ? "opacity-0" : "opacity-100"
          }`}
        />
        {p.alt && (
          <img
            src={p.alt}
            alt={`${p.title} alternate view`}
            loading="lazy"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              showAlt ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
        {p.badge && (
          <div className="absolute top-2.5 left-2.5">
            <Badge>{p.badge}</Badge>
          </div>
        )}
        <div className="absolute inset-x-2.5 bottom-2.5 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button className="btn-gold w-full text-xs py-2 tracking-[0.12em] uppercase">
            Quick add
          </button>
        </div>
      </div>
      <div className="p-3.5 flex flex-col gap-1">
        <h3 className="text-sm text-white leading-snug line-clamp-2 min-h-[2.5rem]">
          {p.title}
        </h3>
        <div className="flex items-center gap-1.5">
          <Stars value={p.rating} />
          <span className="text-[11px] text-muted">{p.rating.toFixed(1)}</span>
        </div>
        <p className="text-gold font-medium mt-0.5">{usd(p.price)}</p>
      </div>
    </div>
  );
}

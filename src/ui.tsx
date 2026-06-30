import { useState, type ReactNode } from "react";

/* ---------- Wordmark ---------- */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center leading-none ${className}`}>
      <span className="font-serif font-semibold tracking-[0.04em] text-[1.55rem] sm:text-[1.7rem] text-white">
        KRAYMER
      </span>
      <span className="text-[10px] tracking-[0.55em] text-gold/90 -mt-0.5 pl-[0.55em]">
        ART
      </span>
    </div>
  );
}

/* ---------- Stars ---------- */
export function Stars({
  value = 5,
  className = "",
}: {
  value?: number;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex text-gold ${className}`}
      aria-label={`${value} out of 5 stars`}
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className="h-3.5 w-3.5"
          fill={i < Math.round(value) ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.2"
          aria-hidden="true"
        >
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 15.9 4.8 17.6l1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

/* ---------- Badge ---------- */
export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block text-[10px] uppercase tracking-[0.16em] px-2 py-0.5 rounded-full border border-hair text-gold bg-ink/60 backdrop-blur">
      {children}
    </span>
  );
}

/* ---------- Accordion ---------- */
export function Accordion({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-hair">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between py-4 text-left group"
        aria-expanded={open}
      >
        <span className="text-sm font-medium tracking-wide text-white group-hover:text-goldlite transition-colors">
          {title}
        </span>
        <svg
          viewBox="0 0 24 24"
          className={`h-4 w-4 text-gold transition-transform duration-300 ${
            open ? "rotate-45" : ""
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>
      <div
        className={`grid transition-all duration-300 ease-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="pb-4 text-sm text-muted leading-relaxed">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Inline craft icons ---------- */
export function CraftIcon({ name }: { name: string }) {
  const common = "h-6 w-6 text-gold";
  switch (name) {
    case "gold":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <path d="M12 2l3 5 5 .8-3.6 3.6.9 5L12 19l-5.3 2.4.9-5L4 7.8 9 7l3-5z" />
        </svg>
      );
    case "silver":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="3.2" />
        </svg>
      );
    case "gem":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <path d="M6 3h12l3 5-9 13L3 8l3-5z" />
          <path d="M3 8h18M9 3L6 8l6 13 6-13-3-5" />
        </svg>
      );
    case "hand":
    default:
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <path d="M7 11V6a1.5 1.5 0 013 0v4m0-4.5a1.5 1.5 0 013 0V10m0-3a1.5 1.5 0 013 0v6a6 6 0 01-6 6h-1.5a5 5 0 01-3.7-1.6L5 18.5a1.6 1.6 0 012.3-2.2l.7.7V6.5a1.5 1.5 0 013 0" />
        </svg>
      );
  }
}

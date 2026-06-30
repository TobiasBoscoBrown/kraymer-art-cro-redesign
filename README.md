# Kraymer Art — Storefront CRO Redesign Concept

A live, deployable **conversion-rate-optimization (CRO) redesign concept** for the real anime-inspired fine jewelry brand **[Kraymer Art](https://kraymerart.com)**, built as a sales proof of work.

It is a single-page React app with a slim top toggle that switches between three views:

1. **Product Page** — a mobile-first redesign of the *Durin Necklace* PDP, including a focused lazy-loaded gallery, a grouped trust row under the Add to Cart button, a persistent sticky mobile add-to-cart bar, character "story" lore, a craftsmanship strip, reviews, a guarantee band, and a "Complete the look" grid.
2. **Collection** — a redesigned *Genshin Collection* grid with working filter chips and sort, uniform quick-add cards, and hover image swaps.
3. **CRO Teardown** — an annotated "what I changed and why" breakdown with seven finding → fix → impact cards based on issues observed on the live storefront.

## Stack

- **Vite** + **React** + **TypeScript**
- **Tailwind CSS v3** (pinned to `3.4.17`)
- No runtime UI dependencies beyond React — animations are CSS-only.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Outputs a static `dist/` that deploys cleanly to Vercel (Vite default settings — no special config needed).

## Note

This is an **independent CRO redesign concept for Kraymer Art**, built by **Tobias Brown** using publicly available brand assets (product names, prices, and hotlinked product imagery from the live store). It is **not affiliated with, endorsed by, or operated by Kraymer Art**. Product images are hotlinked from the brand's public CDN for demonstration purposes only.

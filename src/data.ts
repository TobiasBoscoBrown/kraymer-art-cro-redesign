export type ProductType = "Necklace" | "Earrings" | "Set" | "Box";

export interface Product {
  id: string;
  title: string;
  price: number;
  type: ProductType;
  img: string;
  alt?: string;
  badge?: "Bestseller" | "New" | "Pre-order" | "Set";
  rating: number;
}

export const PRODUCTS: Product[] = [
  {
    id: "durin",
    title: "Durin Necklace",
    price: 185,
    type: "Necklace",
    img: "https://cdn.shopify.com/s/files/1/0666/9015/4658/files/Untitleddesign-38.webp?v=1782592071",
    alt: "https://cdn.shopify.com/s/files/1/0666/9015/4658/files/Untitleddesign-37.webp?v=1782592069",
    badge: "Bestseller",
    rating: 4.9,
  },
  {
    id: "lynette",
    title: "Lynette Necklace",
    price: 165,
    type: "Necklace",
    img: "https://cdn.shopify.com/s/files/1/0666/9015/4658/files/101.webp?v=1782228376",
    alt: "https://cdn.shopify.com/s/files/1/0666/9015/4658/files/102.webp?v=1782228376",
    rating: 4.9,
  },
  {
    id: "lyney",
    title: "Lyney Necklace",
    price: 137,
    type: "Necklace",
    img: "https://cdn.shopify.com/s/files/1/0666/9015/4658/files/97.webp?v=1782228376",
    alt: "https://cdn.shopify.com/s/files/1/0666/9015/4658/files/98.webp?v=1782228376",
    badge: "New",
    rating: 4.8,
  },
  {
    id: "lyney-lynette-set",
    title: "Lyney x Lynette Necklace Set",
    price: 240,
    type: "Set",
    img: "https://cdn.shopify.com/s/files/1/0666/9015/4658/files/95.webp?v=1782228376",
    badge: "Set",
    rating: 4.9,
  },
  {
    id: "yae-raiden",
    title: "Yae Miko x Raiden Earrings",
    price: 192,
    type: "Earrings",
    img: "https://cdn.shopify.com/s/files/1/0666/9015/4658/files/Untitleddesign-26.webp?v=1782123059",
    badge: "Bestseller",
    rating: 4.9,
  },
  {
    id: "collector-box",
    title: "Collector Club Box – Anime Mystery Box",
    price: 67,
    type: "Box",
    img: "https://cdn.shopify.com/s/files/1/0666/9015/4658/files/SHOPIFYLOOTBOXARTF.webp?v=1782139417",
    badge: "New",
    rating: 4.7,
  },
  {
    id: "pride-duos",
    title: "Pride Anime Duos Collector's Set",
    price: 205,
    type: "Set",
    img: "https://cdn.shopify.com/s/files/1/0666/9015/4658/files/Untitled_design-25.webp?v=1781526611",
    badge: "Set",
    rating: 4.8,
  },
  {
    id: "pride-animals",
    title: "Pride Animals Collector's Set",
    price: 353,
    type: "Set",
    img: "https://cdn.shopify.com/s/files/1/0666/9015/4658/files/Untitleddesign-22.webp?v=1781518750",
    badge: "Pre-order",
    rating: 4.8,
  },
];

export const byId = (id: string) => PRODUCTS.find((p) => p.id === id)!;

export const usd = (n: number) => `$${n}`;

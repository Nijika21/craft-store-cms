export interface StarterProduct {
  slug: string;
  name: string;
  artisan: string;
  category: string;
  priceIdr: number;
  stock: number;
}

export const STARTER_PRODUCTS: StarterProduct[] = [
  { slug: "teak-serving-tray", name: "Teak Serving Tray", artisan: "Jepara Woodwork", category: "Dining", priceIdr: 165000, stock: 12 },
  { slug: "ceramic-pour-over", name: "Stoneware Pour-Over", artisan: "Plered Ceramics", category: "Dining", priceIdr: 140000, stock: 8 },
  { slug: "handwoven-table-runner", name: "Ikat Table Runner", artisan: "Sikka Weavers", category: "Textiles", priceIdr: 290000, stock: 5 },
  { slug: "rattan-storage-basket", name: "Woven Rattan Basket", artisan: "Trangsan Rattan", category: "Home", priceIdr: 185000, stock: 14 },
];

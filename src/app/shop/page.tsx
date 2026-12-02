import { STARTER_PRODUCTS } from "@/lib/catalog";

export default function ShopPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Storefront Catalog</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        {STARTER_PRODUCTS.map((product) => (
          <div key={product.slug} className="rounded-lg border border-stone-200 bg-white p-5">
            <p className="text-xs uppercase tracking-wide text-stone-500">{product.artisan}</p>
            <h2 className="mt-1 font-medium text-stone-900">{product.name}</h2>
            <p className="mt-2 text-sm text-stone-700">Rp {product.priceIdr.toLocaleString("id-ID")}</p>
            <p className="mt-1 text-xs text-stone-500">{product.stock} in stock</p>
          </div>
        ))}
      </div>
    </div>
  );
}

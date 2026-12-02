import { STARTER_PRODUCTS } from "@/lib/catalog";

export default function AdminProductsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Products & Variant Stock</h1>
      <table className="w-full border-collapse rounded-lg border border-stone-200 bg-white text-left text-sm">
        <thead className="border-b border-stone-200 bg-stone-50 text-stone-600">
          <tr>
            <th className="p-3">Product</th>
            <th className="p-3">Artisan</th>
            <th className="p-3">Price</th>
            <th className="p-3">Stock</th>
          </tr>
        </thead>
        <tbody>
          {STARTER_PRODUCTS.map((p) => (
            <tr key={p.slug} className="border-b border-stone-100">
              <td className="p-3 font-medium">{p.name}</td>
              <td className="p-3 text-stone-600">{p.artisan}</td>
              <td className="p-3">Rp {p.priceIdr.toLocaleString("id-ID")}</td>
              <td className="p-3">{p.stock}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

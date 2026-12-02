import Link from "next/link";
import { STARTER_PRODUCTS } from "@/lib/catalog";

export default function AdminDashboardPage() {
  const lowStock = STARTER_PRODUCTS.filter((p) => p.stock <= 8).length;
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Merchant Panel</h1>
        <div className="flex gap-3 text-sm">
          <Link href="/admin/products" className="underline">Products</Link>
          <Link href="/admin/orders" className="underline">Orders</Link>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-stone-200 bg-white p-4">
          <p className="text-xs uppercase text-stone-500">Active products</p>
          <p className="mt-1 text-2xl font-semibold">{STARTER_PRODUCTS.length}</p>
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-4">
          <p className="text-xs uppercase text-stone-500">Low stock alerts</p>
          <p className="mt-1 text-2xl font-semibold">{lowStock}</p>
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-4">
          <p className="text-xs uppercase text-stone-500">Pending shipments</p>
          <p className="mt-1 text-2xl font-semibold">0</p>
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold tracking-tight text-stone-900">
        Artisan homeware storefront and merchant panel
      </h1>
      <p className="max-w-2xl text-stone-600">
        Clean Next.js, Prisma, and Better Auth starting point for managing regional craft catalogs,
        variant inventory, order status tracking, and shipping fulfillment.
      </p>
      <div className="flex gap-3">
        <Link href="/shop" className="rounded bg-stone-900 px-4 py-2 text-sm text-white">
          Open storefront
        </Link>
        <Link href="/admin" className="rounded border border-stone-300 bg-white px-4 py-2 text-sm text-stone-800">
          Open merchant panel
        </Link>
      </div>
    </div>
  );
}

export default function AdminOrdersPage() {
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">Order Fulfillment</h1>
      <p className="text-sm text-stone-600">
        Connect your PostgreSQL instance via <code>DATABASE_URL</code> to manage live order stages,
        courier tracking numbers, and printable shipping labels.
      </p>
    </div>
  );
}

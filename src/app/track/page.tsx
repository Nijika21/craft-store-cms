"use client";

import { useState } from "react";

export default function TrackPage() {
  const [code, setCode] = useState("");
  const [checked, setChecked] = useState<string | null>(null);

  return (
    <div className="max-w-md space-y-4">
      <h1 className="text-2xl font-semibold">Track Order</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setChecked(code.trim() || null);
        }}
        className="space-y-3"
      >
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Order number (e.g. ORD-1042)"
          className="w-full rounded border border-stone-300 bg-white px-3 py-2 text-sm"
        />
        <button className="rounded bg-stone-900 px-4 py-2 text-sm text-white">Check status</button>
      </form>
      {checked && (
        <p className="rounded border border-stone-200 bg-white p-3 text-sm text-stone-700">
          Connect Prisma order lookup in <code>src/app/track/page.tsx</code> to query status for <strong>{checked}</strong>.
        </p>
      )}
    </div>
  );
}

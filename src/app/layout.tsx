import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Craft Store CMS",
  description: "Online storefront and merchant back-office starter with Next.js and Prisma.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <header className="border-b border-stone-200 bg-white">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
            <Link href="/" className="font-semibold tracking-tight text-stone-900">
              craft-store-cms
            </Link>
            <nav className="flex gap-5 text-sm text-stone-600">
              <Link href="/shop" className="hover:text-stone-900">Storefront</Link>
              <Link href="/track" className="hover:text-stone-900">Track Order</Link>
              <Link href="/admin" className="hover:text-stone-900">Merchant Panel</Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-6 py-10">{children}</main>
      </body>
    </html>
  );
}

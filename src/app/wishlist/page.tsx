"use client";

import Link from "next/link";
import { ArrowLeft, Heart } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import ProductCard from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <main className="flex-1 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/#catalog"
          className="inline-flex items-center gap-2 text-xs font-medium text-muted hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Catalog
        </Link>

        <div className="mt-4 flex items-end justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              Saved Hardware
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-foreground">
              Wishlist
            </h1>
          </div>
          <span className="font-mono text-xs text-muted">
            {savedProducts.length} saved
          </span>
        </div>

        {savedProducts.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface py-20 text-center">
            <Heart className="h-6 w-6 text-muted" />
            <p className="mt-3 text-sm font-semibold text-foreground">
              No saved instruments yet
            </p>
            <p className="mt-1 text-xs text-muted">
              Tap the heart icon on any product to keep track of it here.
            </p>
            <Link
              href="/#catalog"
              className="mt-5 rounded-full bg-foreground px-5 py-2.5 text-xs font-semibold text-background hover:bg-accent transition-colors"
            >
              Browse Hardware
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}

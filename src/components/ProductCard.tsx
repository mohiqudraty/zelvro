"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Plus, Star } from "lucide-react";
import { Product } from "@/data/products";
import { useStore } from "@/context/StoreContext";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const saved = isWishlisted(product.id);

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:border-foreground/30 hover:shadow-[0_12px_30px_-15px_rgba(20,20,19,0.14)]">
      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-background">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-foreground/90 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-background backdrop-blur-sm">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
          className={`absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
            saved
              ? "border-accent bg-accent text-white"
              : "border-border/80 bg-surface/90 text-foreground hover:border-foreground"
          }`}
        >
          <Heart className={`h-3.5 w-3.5 ${saved ? "fill-current" : ""}`} />
        </button>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-muted">
          <span className="font-mono uppercase tracking-wider text-[11px]">
            {product.category}
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-foreground">
            <Star className="h-3 w-3 fill-accent text-accent" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link
          href={`/products/${product.slug}`}
          className="mt-1.5 text-base font-semibold text-foreground transition-colors hover:text-accent"
        >
          {product.name}
        </Link>

        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
          {product.tagline}
        </p>

        {/* Variants */}
        <div className="mt-3 flex items-center gap-1.5">
          {product.variants.map((v) => (
            <span
              key={v.name}
              title={v.name}
              className="h-3.5 w-3.5 rounded-full border border-black/15"
              style={{ backgroundColor: v.hex }}
            />
          ))}
        </div>

        {/* Footer */}
        <div className="mt-auto flex items-center justify-between border-t border-border pt-4 mt-4">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-base font-semibold text-foreground">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="font-mono text-xs text-muted line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => addToCart(product)}
            className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-3.5 py-1.5 text-xs font-medium text-background transition-colors hover:bg-accent"
          >
            <Plus className="h-3.5 w-3.5" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

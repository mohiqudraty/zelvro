"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  Check,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from "lucide-react";
import { Product, PRODUCTS } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import ProductCard from "@/components/ProductCard";

interface ProductDetailViewProps {
  product: Product;
}

export default function ProductDetailView({ product }: ProductDetailViewProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [activeImg, setActiveImg] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants[0]?.name || "Standard"
  );
  const [qty, setQty] = useState(1);

  const saved = isWishlisted(product.id);
  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  ).slice(0, 4);

  return (
    <main className="flex-1 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <Link
          href="/#catalog"
          className="inline-flex items-center gap-2 text-xs font-medium text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Hardware Catalog
        </Link>

        {/* Main Split */}
        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-surface">
              <Image
                src={product.images[activeImg] || product.images[0]}
                alt={`${product.name} view ${activeImg + 1}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              {product.badge && (
                <span className="absolute left-4 top-4 rounded-full bg-foreground px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-background">
                  {product.badge}
                </span>
              )}
            </div>

            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImg(idx)}
                    className={`relative aspect-[4/3] overflow-hidden rounded-xl border transition-all ${
                      activeImg === idx
                        ? "border-foreground ring-1 ring-foreground"
                        : "border-border opacity-75 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      fill
                      sizes="160px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Purchase Panel */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex items-center justify-between text-xs text-muted">
              <span className="font-mono uppercase tracking-wider">
                {product.sku} · {product.category}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-foreground">
                <Star className="h-3.5 w-3.5 fill-accent text-accent" />
                {product.rating.toFixed(1)} ({product.reviewCount})
              </span>
            </div>

            <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {product.name}
            </h1>

            <p className="mt-2 text-sm text-muted">{product.tagline}</p>

            <div className="mt-5 flex items-baseline gap-3">
              <span className="font-mono text-2xl font-bold text-foreground">
                ${product.price}
              </span>
              {product.originalPrice && (
                <span className="font-mono text-sm text-muted line-through">
                  ${product.originalPrice}
                </span>
              )}
              <span className="ml-auto inline-flex items-center gap-1 font-mono text-xs text-emerald-700">
                <Check className="h-3.5 w-3.5" />
                In Stock
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-muted">
              {product.description}
            </p>

            {/* Variant Selector */}
            <div className="mt-6 border-t border-border pt-6">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono uppercase tracking-wider text-muted">
                  Finish
                </span>
                <span className="font-medium text-foreground">
                  {selectedVariant}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {product.variants.map((variant) => {
                  const active = selectedVariant === variant.name;
                  return (
                    <button
                      key={variant.name}
                      type="button"
                      onClick={() => setSelectedVariant(variant.name)}
                      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                        active
                          ? "border-foreground bg-foreground text-background"
                          : "border-border bg-surface text-foreground hover:border-foreground/50"
                      }`}
                    >
                      <span
                        className={`h-3 w-3 rounded-full border ${
                          active ? "border-white/60" : "border-black/20"
                        }`}
                        style={{ backgroundColor: variant.hex }}
                      />
                      {variant.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & CTA */}
            <div className="mt-6 flex items-center gap-3">
              <div className="inline-flex h-12 items-center rounded-full border border-border bg-surface px-2">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-foreground hover:bg-background"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center font-mono text-sm font-semibold">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-foreground hover:bg-background"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => addToCart(product, selectedVariant, qty)}
                className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-foreground px-6 text-sm font-semibold text-background transition-colors hover:bg-accent"
              >
                <ShoppingBag className="h-4 w-4" />
                Add to Bag — ${(product.price * qty).toLocaleString()}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Toggle wishlist"
                className={`inline-flex h-12 w-12 items-center justify-center rounded-full border transition-colors ${
                  saved
                    ? "border-accent bg-accent text-white"
                    : "border-border bg-surface text-foreground hover:border-foreground"
                }`}
              >
                <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
              </button>
            </div>

            {/* Shipping / Warranty note */}
            <div className="mt-6 grid grid-cols-2 gap-3 rounded-xl border border-border bg-surface p-4 text-xs text-muted">
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-accent shrink-0" />
                <span>Ships in 24h via Express</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-accent shrink-0" />
                <span>2-Year Direct Warranty</span>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Specs + Reviews */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-border pt-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
              Technical Sheet
            </h2>
            <h3 className="mt-1 text-xl font-bold text-foreground">
              Specifications
            </h3>
            <dl className="mt-5 divide-y divide-border rounded-2xl border border-border bg-surface">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-center justify-between gap-4 px-5 py-3.5 text-sm"
                >
                  <dt className="text-muted">{spec.label}</dt>
                  <dd className="text-right font-mono text-xs font-medium text-foreground">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
              Field Feedback
            </h2>
            <h3 className="mt-1 text-xl font-bold text-foreground">
              Verified Reviews
            </h3>
            <div className="mt-5 space-y-4">
              {product.reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-2xl border border-border bg-surface p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {rev.author}
                      </p>
                      <p className="text-xs text-muted">{rev.role}</p>
                    </div>
                    <span className="font-mono text-xs text-muted">
                      {rev.date}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-0.5">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-accent text-accent"
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {rev.comment}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-16 border-t border-border pt-12">
            <h2 className="text-xl font-bold text-foreground">
              More in {product.category}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

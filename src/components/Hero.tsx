"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ShieldCheck, Sparkles, Truck } from "lucide-react";

export default function Hero() {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Batch 04 — Now Shipping
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              Tactile instruments for deep work.
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-muted sm:text-lg">
              Studio-grade planar audio, gasket-mounted aluminum keyboards, and
              calm desk hardware—stripped of gimmicks and built to last.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="#catalog"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-accent"
              >
                Explore Catalog
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products/zelvro-h1-studio-monitor"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-foreground"
              >
                Inspect H1 Reference
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-border pt-6 max-w-md">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-foreground">
                  <ShieldCheck className="h-4 w-4 text-accent" />
                  <span className="text-xs font-semibold">2-Year</span>
                </div>
                <p className="text-xs text-muted">Direct warranty</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-foreground">
                  <Truck className="h-4 w-4 text-accent" />
                  <span className="text-xs font-semibold">Free Express</span>
                </div>
                <p className="text-xs text-muted">Orders over $150</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-foreground">
                  <Sparkles className="h-4 w-4 text-accent" />
                  <span className="text-xs font-semibold">6063 Alloy</span>
                </div>
                <p className="text-xs text-muted">CNC machined</p>
              </div>
            </div>
          </motion.div>

          {/* Right Flagship Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-2xl border border-border bg-surface">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
                <Image
                  src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=85"
                  alt="Zelvro H1 Reference planar headphones"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-border bg-surface px-5 py-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    ZV-AUD-01 · Flagship Release
                  </p>
                  <p className="text-sm font-semibold text-foreground">
                    Zelvro H1 Reference Planar Headphones
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-base font-semibold text-foreground">
                    $349
                  </p>
                  <Link
                    href="/products/zelvro-h1-studio-monitor"
                    className="text-xs font-medium text-accent hover:underline"
                  >
                    View specs →
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-accent" />
              <span className="text-base font-bold tracking-[0.14em] uppercase">
                Zelvro
              </span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              Precision audio gear, mechanical keyboards, and calm desk
              instruments engineered for people who care about tactile tools.
            </p>

            <form onSubmit={handleSubmit} className="pt-2 max-w-sm">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
                Release Dispatches
              </label>
              {subscribed ? (
                <div className="flex items-center gap-2 rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground">
                  <Check className="h-4 w-4 text-accent" />
                  <span>You&apos;re on the list for upcoming hardware drops.</span>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@studio.com"
                    className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted/70 focus:border-foreground focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="inline-flex items-center justify-center rounded-lg bg-foreground px-3.5 py-2 text-background transition-colors hover:bg-accent"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </form>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
              Hardware
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/#catalog" className="hover:text-accent transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/?category=Audio#catalog" className="hover:text-accent transition-colors">
                  Studio Audio
                </Link>
              </li>
              <li>
                <Link href="/?category=Keyboards#catalog" className="hover:text-accent transition-colors">
                  Mechanical Keyboards
                </Link>
              </li>
              <li>
                <Link href="/?category=Desk%20Gear#catalog" className="hover:text-accent transition-colors">
                  Desk Gear
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
              Support
            </h3>
            <ul className="space-y-2 text-sm text-foreground">
              <li>2-Year Hardware Warranty</li>
              <li>30-Day Home Trial</li>
              <li>Firmware &amp; QMK Files</li>
              <li>Worldwide Express</li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
              Studio Lab
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              Designed for focused workspaces. Every batch is individually
              inspected and serialized before shipping.
            </p>
            <p className="font-mono text-xs text-muted">
              support@zelvro-hardware.demo
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Zelvro Instruments. All rights reserved.</p>
          <p className="font-mono">REV 2.4 — BUILT WITH NEXT.JS</p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, CheckCircle2, Lock, ShoppingBag } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function CheckoutPage() {
  const { cart, subtotal, clearCart } = useStore();
  const [orderId, setOrderId] = useState<string | null>(null);
  const [customerEmail, setCustomerEmail] = useState("");
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    address: "",
    city: "",
    postal: "",
  });

  const shipping = subtotal >= 150 || subtotal === 0 ? 0 : 18;
  const total = subtotal + shipping;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generated = `ZV-${Math.floor(100000 + Math.random() * 900000)}`;
    setCustomerEmail(form.email);
    setOrderId(generated);
    clearCart();
  };

  if (orderId) {
    return (
      <main className="flex-1 py-16">
        <div className="mx-auto max-w-lg px-4 text-center">
          <div className="rounded-2xl border border-border bg-surface p-8 sm:p-10">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
            <p className="mt-4 font-mono text-xs uppercase tracking-wider text-accent">
              Order Confirmed · {orderId}
            </p>
            <h1 className="mt-2 text-2xl font-bold text-foreground">
              Thank you for your order
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              A confirmation receipt and tracking details have been prepared for{" "}
              <span className="font-medium text-foreground">
                {customerEmail}
              </span>
              . Your batch will dispatch within 24 hours.
            </p>
            <Link
              href="/"
              className="mt-7 inline-flex items-center justify-center rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background hover:bg-accent transition-colors"
            >
              Return to Storefront
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="flex-1 py-16">
        <div className="mx-auto max-w-lg px-4 text-center">
          <div className="rounded-2xl border border-border bg-surface p-10">
            <ShoppingBag className="mx-auto h-8 w-8 text-muted" />
            <h1 className="mt-4 text-xl font-bold text-foreground">
              Nothing to check out yet
            </h1>
            <p className="mt-2 text-sm text-muted">
              Add hardware to your bag before proceeding to checkout.
            </p>
            <Link
              href="/#catalog"
              className="mt-6 inline-flex rounded-full bg-foreground px-6 py-2.5 text-sm font-semibold text-background hover:bg-accent transition-colors"
            >
              Browse Catalog
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/#catalog"
          className="inline-flex items-center gap-2 text-xs font-medium text-muted hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Continue Shopping
        </Link>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground">
          Checkout
        </h1>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Shipping Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 space-y-6 rounded-2xl border border-border bg-surface p-6 sm:p-8"
          >
            <div>
              <h2 className="text-base font-semibold text-foreground">
                Shipping Details
              </h2>
              <p className="text-xs text-muted mt-0.5">
                Demo checkout — no real payment is processed.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-foreground mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) =>
                    setForm({ ...form, fullName: e.target.value })
                  }
                  placeholder="Alex Rahman"
                  className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:border-foreground focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-foreground mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="alex@studio.com"
                  className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:border-foreground focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-foreground mb-1.5">
                  Street Address
                </label>
                <input
                  type="text"
                  required
                  value={form.address}
                  onChange={(e) =>
                    setForm({ ...form, address: e.target.value })
                  }
                  placeholder="House 14, Road 7, Banani"
                  className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:border-foreground focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-foreground mb-1.5">
                  City
                </label>
                <input
                  type="text"
                  required
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="Dhaka"
                  className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:border-foreground focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-foreground mb-1.5">
                  Postal Code
                </label>
                <input
                  type="text"
                  required
                  value={form.postal}
                  onChange={(e) => setForm({ ...form, postal: e.target.value })}
                  placeholder="1213"
                  className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:border-foreground focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-semibold text-background transition-colors hover:bg-accent"
            >
              <Lock className="h-4 w-4" />
              Place Order — ${total.toLocaleString()}
            </button>
          </form>

          {/* Order Summary */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-7">
              <h2 className="text-base font-semibold text-foreground">
                Order Summary
              </h2>

              <ul className="mt-5 divide-y divide-border">
                {cart.map((item) => (
                  <li
                    key={`${item.product.id}-${item.variantName}`}
                    className="flex items-center gap-3.5 py-3.5"
                  >
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-background">
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="truncate text-sm font-medium text-foreground">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-muted">
                        {item.variantName} × {item.quantity}
                      </p>
                    </div>
                    <span className="font-mono text-sm font-semibold text-foreground">
                      ${(item.product.price * item.quantity).toLocaleString()}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
                <div className="flex justify-between text-muted">
                  <span>Subtotal</span>
                  <span className="font-mono text-foreground">
                    ${subtotal.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-muted">
                  <span>Express Shipping</span>
                  <span className="font-mono text-foreground">
                    {shipping === 0 ? "FREE" : `$${shipping}`}
                  </span>
                </div>
                <div className="flex justify-between border-t border-border pt-3 text-base font-bold text-foreground">
                  <span>Total</span>
                  <span className="font-mono">${total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const FREE_SHIPPING_THRESHOLD = 150;

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
    totalItems,
  } = useStore();

  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal
  );
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-border bg-surface shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-4 w-4 text-accent" />
                <h2 className="text-sm font-semibold text-foreground">
                  Your Bag{" "}
                  <span className="font-mono text-xs text-muted">
                    ({totalItems})
                  </span>
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close bag"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-foreground hover:bg-background"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Free shipping bar */}
            {cart.length > 0 && (
              <div className="border-b border-border bg-background px-6 py-3">
                <p className="text-xs text-muted">
                  {remainingForFreeShipping === 0 ? (
                    <span className="font-medium text-foreground">
                      Free express shipping unlocked.
                    </span>
                  ) : (
                    <>
                      Add{" "}
                      <span className="font-mono font-semibold text-foreground">
                        ${remainingForFreeShipping}
                      </span>{" "}
                      more for free express shipping.
                    </>
                  )}
                </p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-border">
                  <div
                    className="h-full rounded-full bg-accent transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background text-muted">
                    <ShoppingBag className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-sm font-semibold text-foreground">
                    Your bag is empty
                  </p>
                  <p className="mt-1 max-w-xs text-xs text-muted">
                    Explore our studio audio and mechanical keyboard lineup to
                    add instruments here.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsCartOpen(false)}
                    className="mt-5 rounded-full bg-foreground px-5 py-2.5 text-xs font-semibold text-background hover:bg-accent transition-colors"
                  >
                    Continue Browsing
                  </button>
                </div>
              ) : (
                <ul className="space-y-4">
                  {cart.map((item) => (
                    <li
                      key={`${item.product.id}-${item.variantName}`}
                      className="flex gap-4 rounded-xl border border-border bg-background p-3"
                    >
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-surface">
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link
                              href={`/products/${item.product.slug}`}
                              onClick={() => setIsCartOpen(false)}
                              className="text-sm font-semibold text-foreground hover:text-accent"
                            >
                              {item.product.name}
                            </Link>
                            <p className="text-xs text-muted">
                              {item.variantName}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              removeFromCart(item.product.id, item.variantName)
                            }
                            aria-label="Remove item"
                            className="text-muted hover:text-foreground"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-border bg-surface">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.variantName,
                                  -1
                                )
                              }
                              aria-label="Decrease quantity"
                              className="px-2.5 py-1 text-foreground hover:text-accent"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-6 text-center font-mono text-xs font-medium">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.variantName,
                                  1
                                )
                              }
                              aria-label="Increase quantity"
                              className="px-2.5 py-1 text-foreground hover:text-accent"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <span className="font-mono text-sm font-semibold text-foreground">
                            ${(item.product.price * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="border-t border-border bg-surface px-6 py-5 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted">Subtotal</span>
                  <span className="font-mono text-lg font-bold text-foreground">
                    ${subtotal.toLocaleString()}
                  </span>
                </div>
                <p className="text-[11px] text-muted">
                  Taxes and shipping confirmed at checkout.
                </p>
                <Link
                  href="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-semibold text-background transition-colors hover:bg-accent"
                >
                  Proceed to Checkout
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

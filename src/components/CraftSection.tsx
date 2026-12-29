import Image from "next/image";
import { Cpu, Layers, Sliders } from "lucide-react";

const PILLARS = [
  {
    icon: Layers,
    title: "Machined 6063 Aluminum",
    body: "Every flagship chassis is milled from solid billets, bead-blasted, and anodized for a fingerprint-resistant matte finish.",
  },
  {
    icon: Sliders,
    title: "Reference Acoustic Tuning",
    body: "Individually measured drivers with flat, honest response curves—no bloated bass boost or fatiguing treble spikes.",
  },
  {
    icon: Cpu,
    title: "Open, Repairable Hardware",
    body: "Standard Torx fasteners, user-replaceable batteries, and QMK/VIA open firmware so your tools outlive trends.",
  },
];

export default function CraftSection() {
  return (
    <section id="craft" className="border-t border-border bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-background">
            <Image
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85"
              alt="Minimalist engineering desk workspace"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-wider text-accent">
                Industrial Philosophy
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Fewer buttons. Better materials. Zero visual noise.
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                Most desk electronics are designed to be replaced in two years.
                We design Zelvro instruments to age gracefully beside your
                monitor and stay repairable for the long run.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-border bg-background p-4 space-y-2.5"
                  >
                    <Icon className="h-5 w-5 text-accent" />
                    <h3 className="text-sm font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

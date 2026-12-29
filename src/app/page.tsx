import { Suspense } from "react";
import Hero from "@/components/Hero";
import CatalogSection from "@/components/CatalogSection";
import CraftSection from "@/components/CraftSection";

export default function HomePage() {
  return (
    <main className="flex-1">
      <Hero />
      <Suspense fallback={null}>
        <CatalogSection />
      </Suspense>
      <CraftSection />
    </main>
  );
}

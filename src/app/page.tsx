import { Hero } from "@/components/home/hero";
import { Stats } from "@/components/home/stats";
import { FeaturedProperties } from "@/components/home/featured-properties";
import { CitiesGrid } from "@/components/home/cities-grid";
import { AIFeatures } from "@/components/home/ai-features";
import { CTA } from "@/components/home/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <FeaturedProperties />
      <CitiesGrid />
      <AIFeatures />
      <CTA />
    </>
  );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROPERTIES } from "@/lib/data/properties";
import { PropertyCard } from "../property/property-card";

export function FeaturedProperties() {
  const featured = PROPERTIES.filter((p) => p.featured).slice(0, 6);
  return (
    <section className="section bg-navy-50 dark:bg-navy-900">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-600">
              Handpicked
            </span>
            <h2 className="heading mt-2 text-3xl md:text-4xl">
              Featured <span className="gradient-text">Premium Properties</span>
            </h2>
            <p className="mt-2 text-navy-600 dark:text-navy-400 max-w-2xl">
              AI-curated, RERA-verified listings from India&apos;s most trusted developers.
            </p>
          </div>
          <Link
            href="/properties"
            className="inline-flex items-center gap-1.5 font-semibold text-brand-600 hover:gap-3 transition-all"
          >
            View All Properties <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {featured.map((p, i) => (
            <PropertyCard key={p.id} property={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

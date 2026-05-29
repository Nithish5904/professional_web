import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";

export function CTA() {
  return (
    <section className="section bg-white dark:bg-navy-950">
      <div className="container">
        <div className="relative overflow-hidden rounded-3xl bg-brand-gradient px-6 py-12 md:px-16 md:py-20 shadow-premium">
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-accent-400/30 blur-3xl" />

          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur border border-white/20 px-3 py-1 text-xs font-semibold text-white mb-4">
                <Building2 className="h-3.5 w-3.5" />
                List Your Property
              </div>
              <h2 className="heading text-3xl md:text-4xl text-white leading-tight">
                Want to Sell or Rent your property?
              </h2>
              <p className="mt-3 text-white/85 max-w-lg">
                List with InfyNest and reach 250,000+ verified buyers and tenants
                across India. Free for first 30 days.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row md:justify-end gap-3">
              <Link
                href="/properties?intent=sell"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-brand-700 shadow-soft transition hover:scale-105"
              >
                Post Property Free <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/40 bg-white/10 backdrop-blur px-6 py-3.5 font-bold text-white hover:bg-white/20"
              >
                Talk to Expert
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

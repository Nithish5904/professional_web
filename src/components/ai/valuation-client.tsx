"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Brain,
  Sparkles,
  TrendingUp,
  Wallet,
  Target,
  Activity,
  Building2,
  Zap,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { CITY_NAMES } from "@/lib/data/cities";
import { valuate, type ValuationInput, type ValuationResult } from "@/lib/ai/valuation";
import { formatINR } from "@/lib/utils";
import { PROPERTIES } from "@/lib/data/properties";
import { PropertyCard } from "../property/property-card";

export function ValuationClient() {
  const [input, setInput] = useState<ValuationInput>({
    city: "Hyderabad",
    locality: "Gachibowli",
    areaSqFt: 1500,
    bhk: 3,
    ageYears: 2,
    amenitiesCount: 10,
    furnishing: "Semi-Furnished",
  });
  const [result, setResult] = useState<ValuationResult | null>(null);

  const recommendations = useMemo(() => {
    const city = input.city;
    return PROPERTIES.filter((p) => p.city === city)
      .slice(0, 3)
      .concat(
        PROPERTIES.filter((p) => p.city !== city && p.bhk === input.bhk).slice(0, 2)
      )
      .slice(0, 4);
  }, [input.city, input.bhk]);

  const update = <K extends keyof ValuationInput>(k: K, v: ValuationInput[K]) =>
    setInput({ ...input, [k]: v });

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-navy-gradient" />
        <div className="absolute -top-32 -right-32 h-80 w-80 rounded-full bg-accent-500/30 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-brand-500/30 blur-3xl" />

        <div className="container relative pt-16 pb-10 md:pt-24 md:pb-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full glass border border-white/20 px-4 py-1.5 text-xs font-semibold text-white mb-5">
              <Sparkles className="h-3.5 w-3.5 text-accent-400" /> InfyAI Engine
            </div>
            <h1 className="heading text-4xl md:text-5xl lg:text-6xl text-white leading-tight">
              AI Property{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-400 to-white">
                Valuation
              </span>
            </h1>
            <p className="mt-4 text-lg text-white/80 max-w-2xl">
              Get an instant fair-market estimate, appreciation forecast and
              investment score — powered by 1M+ Indian property records.
            </p>
          </div>
        </div>
      </section>

      <section className="container -mt-8 pb-16 relative z-10">
        <div className="grid lg:grid-cols-[400px_1fr] gap-6">
          {/* Input panel */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="card p-6 lg:sticky lg:top-24 self-start"
          >
            <div className="flex items-center gap-2.5 mb-5">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-gradient text-white shadow-glow">
                <Brain className="h-4.5 w-4.5" />
              </span>
              <div>
                <h3 className="font-display font-bold text-lg">Property Inputs</h3>
                <p className="text-xs text-navy-500">Provide details for an estimate</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="label">City</label>
                <select
                  value={input.city}
                  onChange={(e) => update("city", e.target.value)}
                  className="input"
                >
                  {CITY_NAMES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">Locality</label>
                <input
                  className="input"
                  value={input.locality}
                  onChange={(e) => update("locality", e.target.value)}
                  placeholder="e.g., Gachibowli"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="label !mb-0">Area (sq ft)</label>
                  <span className="text-sm font-bold text-brand-600">
                    {input.areaSqFt.toLocaleString("en-IN")}
                  </span>
                </div>
                <input
                  type="range"
                  min={400}
                  max={6000}
                  step={50}
                  value={input.areaSqFt}
                  onChange={(e) => update("areaSqFt", Number(e.target.value))}
                  className="w-full accent-brand-600"
                />
              </div>
              <div>
                <label className="label">BHK</label>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => update("bhk", b)}
                      className={`flex-1 rounded-lg border px-3 py-2 text-sm font-semibold transition ${
                        input.bhk === b
                          ? "border-brand-600 bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300"
                          : "border-navy-200 dark:border-white/10 text-navy-700 dark:text-navy-300"
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="label !mb-0">Property Age</label>
                  <span className="text-sm font-bold text-brand-600">
                    {input.ageYears} {input.ageYears === 1 ? "year" : "years"}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={30}
                  step={1}
                  value={input.ageYears}
                  onChange={(e) => update("ageYears", Number(e.target.value))}
                  className="w-full accent-brand-600"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="label !mb-0">Amenities Count</label>
                  <span className="text-sm font-bold text-brand-600">
                    {input.amenitiesCount}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={20}
                  step={1}
                  value={input.amenitiesCount}
                  onChange={(e) => update("amenitiesCount", Number(e.target.value))}
                  className="w-full accent-brand-600"
                />
              </div>
              <div>
                <label className="label">Furnishing</label>
                <select
                  value={input.furnishing}
                  onChange={(e) =>
                    update("furnishing", e.target.value as ValuationInput["furnishing"])
                  }
                  className="input"
                >
                  <option>Unfurnished</option>
                  <option>Semi-Furnished</option>
                  <option>Fully Furnished</option>
                </select>
              </div>
              <button
                type="button"
                onClick={() => setResult(valuate(input))}
                className="btn-primary w-full"
              >
                <Zap className="h-4 w-4" />
                Calculate AI Valuation
              </button>
            </div>
          </motion.div>

          {/* Results */}
          <div className="space-y-6">
            {result ? (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <div className="card p-6 md:p-8 bg-gradient-to-br from-brand-50/60 via-white to-accent-50/60 dark:from-brand-900/20 dark:via-navy-900 dark:to-accent-900/20">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="h-5 w-5 text-accent-500" />
                    <span className="text-xs font-bold uppercase tracking-wider text-accent-600">
                      AI Estimated Market Value
                    </span>
                  </div>
                  <div className="font-display text-4xl md:text-5xl font-bold text-navy-900 dark:text-white">
                    {formatINR(result.estimatedValue)}
                  </div>
                  <div className="mt-2 text-sm text-navy-600 dark:text-navy-300">
                    Range:{" "}
                    <strong>
                      {formatINR(result.rangeLow)} – {formatINR(result.rangeHigh)}
                    </strong>{" "}
                    · ₹{result.pricePerSqFt.toLocaleString("en-IN")}/sq ft
                  </div>

                  <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
                    <Metric
                      icon={TrendingUp}
                      label="5Y Appreciation"
                      value={`${result.appreciation5y}%`}
                    />
                    <Metric
                      icon={Wallet}
                      label="Rental Yield"
                      value={`${result.rentalYield}%`}
                    />
                    <Metric
                      icon={Target}
                      label="Investment Score"
                      value={`${result.investmentScore}/100`}
                    />
                    <Metric
                      icon={Activity}
                      label="Demand Score"
                      value={`${result.demandScore}/100`}
                    />
                  </div>
                </div>

                <div className="card p-6">
                  <h3 className="font-display font-bold text-lg mb-3 flex items-center gap-2">
                    <Brain className="h-5 w-5 text-brand-600" /> AI Insights
                  </h3>
                  <ul className="space-y-2.5">
                    {result.insights.map((line, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-navy-700 dark:text-navy-200"
                      >
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-accent-500 shrink-0" />
                        {line}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 grid grid-cols-2 gap-3 pt-4 border-t border-navy-100 dark:border-white/5">
                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-navy-500">
                        Estimated Monthly Rent
                      </div>
                      <div className="font-display text-lg font-bold">
                        ₹{result.monthlyRent.toLocaleString("en-IN")}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-navy-500">
                        Annual Rent
                      </div>
                      <div className="font-display text-lg font-bold">
                        ₹{(result.monthlyRent * 12).toLocaleString("en-IN")}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="card p-10 text-center">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand-50 text-brand-600 dark:bg-brand-900/30 mb-4">
                  <Brain className="h-7 w-7" />
                </div>
                <h3 className="font-display font-bold text-xl">
                  Ready to value your property
                </h3>
                <p className="mt-2 text-sm text-navy-600 dark:text-navy-400 max-w-md mx-auto">
                  Adjust the inputs on the left and click <strong>Calculate AI Valuation</strong>{" "}
                  to get an instant fair-market estimate.
                </p>
              </div>
            )}

            {/* Recommendations */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="heading text-2xl">
                  Smart{" "}
                  <span className="gradient-text">Recommendations</span>
                </h3>
                <Link
                  href="/properties"
                  className="text-sm font-semibold text-brand-600 inline-flex items-center gap-1 hover:gap-2 transition-all"
                >
                  See more <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <p className="text-sm text-navy-600 dark:text-navy-400 mb-4">
                AI-matched properties based on your inputs and high-growth localities.
              </p>
              <div className="grid sm:grid-cols-2 gap-5">
                {recommendations.map((p, i) => (
                  <PropertyCard key={p.id} property={p} index={i} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recommendation engine sections */}
      <section className="section bg-navy-50 dark:bg-navy-900">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-600">
              AI Recommendation Engine
            </span>
            <h2 className="heading mt-2 text-3xl md:text-4xl">
              Discover what our AI{" "}
              <span className="gradient-text">recommends for you</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: "Similar Properties",
                desc: "Find properties matching your preferred BHK, area and price.",
                icon: Building2,
              },
              {
                title: "Nearby Properties",
                desc: "Explore alternatives in the same locality and adjacent micro-markets.",
                icon: TrendingUp,
              },
              {
                title: "Best Investments",
                desc: "Top-ranked by InfyAI investment score and 5Y appreciation.",
                icon: Target,
              },
              {
                title: "High-Growth Locations",
                desc: "Localities outpacing city averages on demand and price.",
                icon: Sparkles,
              },
            ].map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="card p-5 hover:shadow-premium hover:-translate-y-1"
              >
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-gradient text-white shadow-glow mb-3">
                  <c.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display font-bold">{c.title}</h3>
                <p className="mt-1 text-sm text-navy-600 dark:text-navy-400">
                  {c.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function Metric({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-white/70 dark:bg-navy-800/60 backdrop-blur p-3 border border-white/40 dark:border-white/5">
      <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-navy-500">
        <Icon className="h-3.5 w-3.5" />
        {label}
      </div>
      <div className="mt-1 font-display text-lg font-bold text-navy-900 dark:text-white">
        {value}
      </div>
    </div>
  );
}

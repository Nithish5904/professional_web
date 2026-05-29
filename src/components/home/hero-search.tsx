"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Search,
  MapPin,
  Building2,
  Wallet,
  BedDouble,
  Sparkles,
  ShoppingBag,
  Key,
  Tag,
} from "lucide-react";
import { CITY_NAMES } from "@/lib/data/cities";
import { PROPERTY_TYPES } from "@/lib/data/properties";

const BUDGETS = [
  { value: "0-5000000", label: "Under ₹50 L" },
  { value: "5000000-10000000", label: "₹50 L – ₹1 Cr" },
  { value: "10000000-20000000", label: "₹1 Cr – ₹2 Cr" },
  { value: "20000000-50000000", label: "₹2 Cr – ₹5 Cr" },
  { value: "50000000-1000000000", label: "Above ₹5 Cr" },
];

const BHKS = [1, 2, 3, 4, 5];
const INTENTS = [
  { value: "buy", label: "Buy", icon: ShoppingBag },
  { value: "rent", label: "Rent", icon: Key },
  { value: "sell", label: "Sell", icon: Tag },
];

export function HeroSearch() {
  const router = useRouter();
  const [intent, setIntent] = useState("buy");
  const [city, setCity] = useState("");
  const [locality, setLocality] = useState("");
  const [type, setType] = useState("");
  const [budget, setBudget] = useState("");
  const [bhk, setBhk] = useState("");

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (intent) params.set("intent", intent);
    if (city) params.set("city", city);
    if (locality) params.set("q", locality);
    if (type) params.set("type", type);
    if (budget) params.set("budget", budget);
    if (bhk) params.set("bhk", bhk);
    router.push(`/properties?${params.toString()}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.2 }}
      className="glass-strong rounded-2xl shadow-premium p-2 md:p-3"
    >
      <div className="flex gap-1.5 mb-3 px-1.5 pt-1.5">
        {INTENTS.map((i) => (
          <button
            key={i.value}
            type="button"
            onClick={() => setIntent(i.value)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
              intent === i.value
                ? "bg-brand-gradient text-white shadow-glow"
                : "text-navy-700 hover:bg-navy-100 dark:text-navy-200 dark:hover:bg-navy-800"
            }`}
          >
            <i.icon className="h-4 w-4" />
            {i.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-2">
        <div className="lg:col-span-3 relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-600" />
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="input pl-9 appearance-none cursor-pointer"
          >
            <option value="">All Cities</option>
            {CITY_NAMES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-3 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-600" />
          <input
            type="text"
            placeholder="Locality, project, builder…"
            value={locality}
            onChange={(e) => setLocality(e.target.value)}
            className="input pl-9"
          />
        </div>

        <div className="lg:col-span-2 relative">
          <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-600" />
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="input pl-9 appearance-none cursor-pointer"
          >
            <option value="">Type</option>
            {PROPERTY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-2 relative">
          <Wallet className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-600" />
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="input pl-9 appearance-none cursor-pointer"
          >
            <option value="">Budget</option>
            {BUDGETS.map((b) => (
              <option key={b.value} value={b.value}>
                {b.label}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-2 relative">
          <BedDouble className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-600" />
          <select
            value={bhk}
            onChange={(e) => setBhk(e.target.value)}
            className="input pl-9 appearance-none cursor-pointer"
          >
            <option value="">BHK</option>
            {BHKS.map((b) => (
              <option key={b} value={b}>
                {b} BHK
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-3 flex flex-col sm:flex-row gap-2">
        <button
          type="button"
          onClick={handleSearch}
          className="btn-primary flex-1 py-3.5"
        >
          <Search className="h-4 w-4" />
          Search Properties
        </button>
        <Link
          href="/ai-valuation"
          className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-accent-500 bg-accent-50 px-5 py-3 font-semibold text-accent-700 transition hover:bg-accent-500 hover:text-white dark:bg-accent-900/20 dark:text-accent-300 dark:hover:bg-accent-500 dark:hover:text-white"
        >
          <Sparkles className="h-4 w-4" />
          AI Property Recommendations
        </Link>
      </div>
    </motion.div>
  );
}

"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Grid3x3, List, ArrowUpDown } from "lucide-react";
import { PROPERTIES } from "@/lib/data/properties";
import { PropertyCard } from "./property-card";
import { FilterSidebar, DEFAULT_FILTERS, type Filters } from "./filter-sidebar";

type SortKey = "relevance" | "price-asc" | "price-desc" | "rating" | "ai-score";

export function PropertiesListing() {
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [sort, setSort] = useState<SortKey>("relevance");
  const [view, setView] = useState<"grid" | "list">("grid");

  // Hydrate filters from query string on mount
  useEffect(() => {
    const next: Filters = { ...DEFAULT_FILTERS };
    const city = searchParams.get("city");
    const q = searchParams.get("q");
    const type = searchParams.get("type");
    const bhk = searchParams.get("bhk");
    const budget = searchParams.get("budget");
    if (city) next.city = city;
    if (q) next.q = q;
    if (type) next.type = type;
    if (bhk) next.bhk = bhk;
    if (budget) {
      const [min, max] = budget.split("-").map(Number);
      if (!Number.isNaN(min)) next.minBudget = min;
      if (!Number.isNaN(max)) next.maxBudget = max;
    }
    setFilters(next);
  }, [searchParams]);

  const filtered = useMemo(() => {
    let out = PROPERTIES.filter((p) => {
      if (filters.city && p.city !== filters.city) return false;
      if (filters.type && p.type !== filters.type) return false;
      if (filters.bhk && p.bhk !== Number(filters.bhk)) return false;
      if (filters.builder && p.builder !== filters.builder) return false;
      if (filters.furnishing && p.furnishing !== filters.furnishing) return false;
      if (filters.parking && p.parking < Number(filters.parking)) return false;
      if (filters.possession && p.possession !== filters.possession) return false;
      if (filters.reraOnly && !p.reraApproved) return false;
      if (filters.newLaunchOnly && !p.newLaunch) return false;
      if (p.price < filters.minBudget || p.price > filters.maxBudget) return false;
      if (filters.q) {
        const q = filters.q.toLowerCase();
        const haystack = `${p.name} ${p.builder} ${p.locality} ${p.city}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    switch (sort) {
      case "price-asc":
        out = [...out].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        out = [...out].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        out = [...out].sort((a, b) => b.rating - a.rating);
        break;
      case "ai-score":
        out = [...out].sort((a, b) => b.investmentScore - a.investmentScore);
        break;
    }
    return out;
  }, [filters, sort]);

  return (
    <div className="container py-8 md:py-12">
      <div className="mb-6">
        <h1 className="heading text-3xl md:text-4xl">
          Properties for{" "}
          <span className="gradient-text">
            {searchParams.get("intent") === "rent"
              ? "Rent"
              : searchParams.get("intent") === "sell"
              ? "Sale"
              : "Sale"}
          </span>
          {filters.city ? ` in ${filters.city}` : " across India"}
        </h1>
        <p className="mt-1.5 text-navy-600 dark:text-navy-400">
          {filtered.length} verified listings matching your criteria
        </p>
      </div>

      <div className="grid lg:grid-cols-[280px_1fr] gap-6">
        <div className="space-y-3">
          <FilterSidebar
            filters={filters}
            onChange={setFilters}
            onReset={() => setFilters(DEFAULT_FILTERS)}
          />
        </div>

        <div className="space-y-5">
          <div className="card flex flex-wrap items-center justify-between gap-3 p-3.5">
            <div className="text-sm text-navy-600 dark:text-navy-300">
              Showing <strong>{filtered.length}</strong> properties
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <ArrowUpDown className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-navy-500" />
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortKey)}
                  className="rounded-lg border border-navy-200 bg-white pl-8 pr-3 py-2 text-sm dark:border-white/10 dark:bg-navy-800 cursor-pointer"
                >
                  <option value="relevance">Most Relevant</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                  <option value="ai-score">AI Investment Score</option>
                </select>
              </div>
              <div className="hidden sm:flex items-center gap-1 rounded-lg border border-navy-200 dark:border-white/10 p-0.5">
                <button
                  onClick={() => setView("grid")}
                  className={`grid h-8 w-8 place-items-center rounded ${
                    view === "grid"
                      ? "bg-brand-600 text-white"
                      : "text-navy-500 hover:text-navy-900 dark:hover:text-white"
                  }`}
                  aria-label="Grid view"
                >
                  <Grid3x3 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setView("list")}
                  className={`grid h-8 w-8 place-items-center rounded ${
                    view === "list"
                      ? "bg-brand-600 text-white"
                      : "text-navy-500 hover:text-navy-900 dark:hover:text-white"
                  }`}
                  aria-label="List view"
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="card p-16 text-center">
              <h3 className="font-display text-xl font-bold">No properties found</h3>
              <p className="mt-2 text-navy-600 dark:text-navy-400">
                Try widening your budget or removing some filters.
              </p>
            </div>
          ) : (
            <div
              className={
                view === "grid"
                  ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
                  : "grid grid-cols-1 gap-4"
              }
            >
              {filtered.map((p, i) => (
                <PropertyCard key={p.id} property={p} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

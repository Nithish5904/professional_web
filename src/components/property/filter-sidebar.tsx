"use client";

import { Search, X, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { CITY_NAMES } from "@/lib/data/cities";
import { BUILDERS, PROPERTY_TYPES } from "@/lib/data/properties";

export interface Filters {
  q: string;
  city: string;
  type: string;
  bhk: string;
  minBudget: number;
  maxBudget: number;
  builder: string;
  furnishing: string;
  parking: string;
  possession: string;
  reraOnly: boolean;
  newLaunchOnly: boolean;
}

export const DEFAULT_FILTERS: Filters = {
  q: "",
  city: "",
  type: "",
  bhk: "",
  minBudget: 0,
  maxBudget: 200_000_000,
  builder: "",
  furnishing: "",
  parking: "",
  possession: "",
  reraOnly: false,
  newLaunchOnly: false,
};

interface Props {
  filters: Filters;
  onChange: (f: Filters) => void;
  onReset: () => void;
}

export function FilterSidebar({ filters, onChange, onReset }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const update = <K extends keyof Filters>(key: K, value: Filters[K]) =>
    onChange({ ...filters, [key]: value });

  const Inner = (
    <div className="space-y-5">
      <div>
        <label className="label">Search</label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-400" />
          <input
            value={filters.q}
            onChange={(e) => update("q", e.target.value)}
            placeholder="Project, locality, builder…"
            className="input pl-9"
          />
        </div>
      </div>

      <div>
        <label className="label">City</label>
        <select
          value={filters.city}
          onChange={(e) => update("city", e.target.value)}
          className="input"
        >
          <option value="">All Cities</option>
          {CITY_NAMES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="label">Budget</label>
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-navy-600 dark:text-navy-400">
            <span>₹{(filters.minBudget / 1_00_000).toFixed(0)} L</span>
            <span>
              {filters.maxBudget >= 1_00_00_000
                ? `₹${(filters.maxBudget / 1_00_00_000).toFixed(1)} Cr`
                : `₹${(filters.maxBudget / 1_00_000).toFixed(0)} L`}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={200_000_000}
            step={500_000}
            value={filters.maxBudget}
            onChange={(e) => update("maxBudget", Number(e.target.value))}
            className="w-full accent-brand-600"
          />
        </div>
      </div>

      <div>
        <label className="label">BHK</label>
        <div className="flex flex-wrap gap-1.5">
          {["", "1", "2", "3", "4", "5"].map((b) => (
            <button
              key={b || "any"}
              type="button"
              onClick={() => update("bhk", b)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                filters.bhk === b
                  ? "border-brand-600 bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300"
                  : "border-navy-200 dark:border-white/10 text-navy-700 dark:text-navy-300 hover:border-brand-400"
              }`}
            >
              {b ? `${b} BHK` : "Any"}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="label">Property Type</label>
        <select
          value={filters.type}
          onChange={(e) => update("type", e.target.value)}
          className="input"
        >
          <option value="">All Types</option>
          {PROPERTY_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="label">Builder</label>
        <select
          value={filters.builder}
          onChange={(e) => update("builder", e.target.value)}
          className="input"
        >
          <option value="">All Builders</option>
          {BUILDERS.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Furnishing</label>
          <select
            value={filters.furnishing}
            onChange={(e) => update("furnishing", e.target.value)}
            className="input"
          >
            <option value="">Any</option>
            <option>Unfurnished</option>
            <option>Semi-Furnished</option>
            <option>Fully Furnished</option>
          </select>
        </div>
        <div>
          <label className="label">Parking</label>
          <select
            value={filters.parking}
            onChange={(e) => update("parking", e.target.value)}
            className="input"
          >
            <option value="">Any</option>
            <option value="1">1+ Slot</option>
            <option value="2">2+ Slots</option>
            <option value="3">3+ Slots</option>
          </select>
        </div>
      </div>

      <div>
        <label className="label">Possession</label>
        <select
          value={filters.possession}
          onChange={(e) => update("possession", e.target.value)}
          className="input"
        >
          <option value="">Any</option>
          <option>Ready to Move</option>
          <option>Under Construction</option>
          <option>New Launch</option>
        </select>
      </div>

      <div className="space-y-2.5 pt-2 border-t border-navy-100 dark:border-white/5">
        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.reraOnly}
            onChange={(e) => update("reraOnly", e.target.checked)}
            className="h-4 w-4 accent-brand-600"
          />
          <span className="text-sm font-medium">RERA Approved Only</span>
        </label>
        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.newLaunchOnly}
            onChange={(e) => update("newLaunchOnly", e.target.checked)}
            className="h-4 w-4 accent-brand-600"
          />
          <span className="text-sm font-medium">New Launch Only</span>
        </label>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="btn-secondary w-full text-sm"
      >
        Reset Filters
      </button>
    </div>
  );

  return (
    <>
      {/* Mobile trigger */}
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="lg:hidden btn-secondary w-full"
      >
        <SlidersHorizontal className="h-4 w-4" /> Filters
      </button>

      {/* Desktop sidebar */}
      <aside className="hidden lg:block card p-5 sticky top-24 self-start max-h-[calc(100vh-7rem)] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-bold text-lg">Filters</h3>
          <SlidersHorizontal className="h-4 w-4 text-brand-600" />
        </div>
        {Inner}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-navy-900/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative ml-auto w-[88%] max-w-sm bg-white dark:bg-navy-900 h-full overflow-y-auto p-5 animate-fade-in-up">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-lg">Filters</h3>
              <button onClick={() => setMobileOpen(false)} className="btn-ghost p-2">
                <X className="h-5 w-5" />
              </button>
            </div>
            {Inner}
          </div>
        </div>
      )}
    </>
  );
}

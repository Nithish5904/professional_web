"use client";

import Link from "next/link";
import { useState } from "react";
import {
  MapPin,
  BedDouble,
  Bath,
  Maximize2,
  Star,
  ShieldCheck,
  Calendar,
  Sparkles,
  Building2,
  School,
  Stethoscope,
  TrainFront,
  Phone,
  CalendarCheck,
  Share2,
  Heart,
  Play,
  Check,
  TrendingUp,
  Target,
  Activity,
  Wallet,
} from "lucide-react";
import type { Property } from "@/lib/types";
import { formatINR } from "@/lib/utils";
import { Gallery } from "./gallery";
import { EMICalculator } from "./emi-calculator";
import { ContactModal } from "./contact-modal";
import { PropertyCard } from "./property-card";

const TABS = ["Overview", "Amenities", "Location", "AI Insights"] as const;
type Tab = (typeof TABS)[number];

export function PropertyDetails({
  property,
  similar,
}: {
  property: Property;
  similar: Property[];
}) {
  const [tab, setTab] = useState<Tab>("Overview");
  const [contactOpen, setContactOpen] = useState<null | "agent" | "visit">(null);
  const [saved, setSaved] = useState(false);

  return (
    <>
      <div className="container py-6 md:py-10">
        {/* Breadcrumb */}
        <nav className="text-xs text-navy-500 dark:text-navy-400 mb-4">
          <Link href="/" className="hover:text-brand-600">Home</Link>
          <span className="mx-1.5">/</span>
          <Link href="/properties" className="hover:text-brand-600">Properties</Link>
          <span className="mx-1.5">/</span>
          <Link href={`/properties?city=${property.city}`} className="hover:text-brand-600">
            {property.city}
          </Link>
          <span className="mx-1.5">/</span>
          <span className="text-navy-700 dark:text-navy-300">{property.name}</span>
        </nav>

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              {property.reraApproved && (
                <span className="inline-flex items-center gap-1 chip text-accent-700 border-accent-300 bg-accent-50 dark:bg-accent-900/20 dark:text-accent-300 dark:border-accent-900/50">
                  <ShieldCheck className="h-3 w-3" /> RERA Approved
                </span>
              )}
              {property.newLaunch && (
                <span className="chip bg-accent-500 text-white border-accent-500">
                  New Launch
                </span>
              )}
              <span className="chip">{property.type}</span>
              <span className="chip">{property.possession}</span>
            </div>
            <h1 className="heading text-3xl md:text-4xl">{property.name}</h1>
            <p className="mt-1.5 text-navy-600 dark:text-navy-300 flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-brand-600" />
              {property.locality}, {property.city}, {property.state}
            </p>
            <p className="mt-1 text-sm text-navy-500 dark:text-navy-400">
              by <strong>{property.builder}</strong> · RERA: {property.reraNumber}
            </p>
          </div>
          <div className="flex flex-col items-start lg:items-end gap-2">
            <div className="font-display text-3xl md:text-4xl font-bold text-navy-900 dark:text-white">
              {formatINR(property.price)}
            </div>
            <div className="text-sm text-navy-500 dark:text-navy-400">
              ₹{property.pricePerSqFt.toLocaleString("en-IN")}/sq ft
            </div>
            <div className="flex gap-2 mt-1">
              <button
                onClick={() => setSaved((s) => !s)}
                className="btn-secondary py-2 px-3 text-sm"
              >
                <Heart className={`h-4 w-4 ${saved ? "fill-red-500 text-red-500" : ""}`} />
                {saved ? "Saved" : "Save"}
              </button>
              <button className="btn-secondary py-2 px-3 text-sm">
                <Share2 className="h-4 w-4" /> Share
              </button>
            </div>
          </div>
        </div>

        {/* Gallery */}
        <Gallery images={property.images} alt={property.name} />

        <div className="mt-8 grid lg:grid-cols-[1fr_360px] gap-6">
          {/* Left column */}
          <div className="space-y-6">
            {/* Quick stats */}
            <div className="card p-5 grid grid-cols-2 md:grid-cols-4 gap-4">
              <Stat icon={BedDouble} label="Bedrooms" value={`${property.bhk} BHK`} />
              <Stat icon={Bath} label="Bathrooms" value={`${property.bathrooms}`} />
              <Stat
                icon={Maximize2}
                label="Carpet Area"
                value={`${property.areaSqFt.toLocaleString("en-IN")} sq ft`}
              />
              <Stat icon={Calendar} label="Possession" value={property.possessionDate} />
            </div>

            {/* Tabs */}
            <div className="card p-2 inline-flex flex-wrap gap-1">
              {TABS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                    tab === t
                      ? "bg-brand-gradient text-white shadow-glow"
                      : "text-navy-700 hover:bg-navy-100 dark:text-navy-300 dark:hover:bg-navy-800"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="card p-6 space-y-6">
              {tab === "Overview" && (
                <>
                  <div>
                    <h3 className="font-display font-bold text-lg mb-2">About this Property</h3>
                    <p className="text-navy-600 dark:text-navy-300 leading-relaxed">
                      {property.description}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-base mb-3">Specifications</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
                      <Row k="Builder" v={property.builder} />
                      <Row k="Type" v={property.type} />
                      <Row k="Furnishing" v={property.furnishing} />
                      <Row k="Parking" v={`${property.parking} ${property.parking === 1 ? "Slot" : "Slots"}`} />
                      <Row k="Possession" v={`${property.possession} (${property.possessionDate})`} />
                      <Row k="Rating" v={`${property.rating} / 5 (${property.reviews} reviews)`} />
                      {property.rentMonthly && (
                        <Row k="Monthly Rent" v={`₹${property.rentMonthly.toLocaleString("en-IN")}`} />
                      )}
                    </div>
                  </div>

                  <div className="rounded-xl border border-navy-200 dark:border-white/10 p-5 bg-gradient-to-br from-brand-50/70 to-transparent dark:from-brand-900/10">
                    <div className="flex items-start gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-gradient text-white shrink-0">
                        <Play className="h-4 w-4 fill-current" />
                      </span>
                      <div className="flex-1">
                        <h4 className="font-display font-bold">Virtual Tour Available</h4>
                        <p className="text-sm text-navy-600 dark:text-navy-300">
                          Walk through this property in 360° from anywhere.
                        </p>
                      </div>
                      <button className="btn-primary text-sm py-2 px-4 shrink-0">
                        Start Tour
                      </button>
                    </div>
                  </div>
                </>
              )}

              {tab === "Amenities" && (
                <div>
                  <h3 className="font-display font-bold text-lg mb-3">Amenities</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                    {property.amenities.map((a) => (
                      <div
                        key={a}
                        className="flex items-center gap-2.5 rounded-lg border border-navy-100 dark:border-white/5 bg-navy-50/50 dark:bg-navy-800/40 px-3 py-2.5 text-sm"
                      >
                        <span className="grid h-7 w-7 place-items-center rounded-md bg-accent-100 text-accent-600 dark:bg-accent-900/30">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        {a}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === "Location" && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display font-bold text-lg mb-3">Location & Map</h3>
                    <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-navy-200 dark:border-white/10">
                      <iframe
                        title="map"
                        src={`https://www.google.com/maps?q=${property.coordinates.lat},${property.coordinates.lng}&z=14&output=embed`}
                        className="absolute inset-0 h-full w-full"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <NearbySection icon={School} title="Schools" items={property.nearbySchools} />
                    <NearbySection icon={Stethoscope} title="Hospitals" items={property.nearbyHospitals} />
                    <NearbySection icon={TrainFront} title="Metro Stations" items={property.nearbyMetro} />
                  </div>
                </div>
              )}

              {tab === "AI Insights" && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="h-5 w-5 text-accent-500" />
                    <h3 className="font-display font-bold text-lg">
                      InfyAI Property Intelligence
                    </h3>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    <AIScore
                      icon={Wallet}
                      label="AI Estimated Value"
                      value={formatINR(property.aiEstimatedValue)}
                      delta={
                        ((property.aiEstimatedValue - property.price) / property.price) * 100
                      }
                    />
                    <AIScore
                      icon={TrendingUp}
                      label="5Y Appreciation"
                      value={`${property.appreciationForecast}%`}
                      tone="accent"
                    />
                    <AIScore
                      icon={Target}
                      label="Investment Score"
                      value={`${property.investmentScore}/100`}
                      tone="brand"
                    />
                    <AIScore
                      icon={Building2}
                      label="Rental Yield"
                      value={`${property.rentalYield}%`}
                    />
                    <AIScore
                      icon={Activity}
                      label="Demand Score"
                      value={`${property.demandScore}/100`}
                      tone="accent"
                    />
                    <AIScore
                      icon={Star}
                      label="Builder Rating"
                      value={`${property.rating}/5`}
                    />
                  </div>
                  <div className="rounded-xl bg-gradient-to-br from-brand-50 to-accent-50 dark:from-brand-900/20 dark:to-accent-900/20 p-5">
                    <h4 className="font-display font-bold mb-2">AI Recommendation</h4>
                    <p className="text-sm text-navy-700 dark:text-navy-200 leading-relaxed">
                      {property.investmentScore > 80
                        ? "Strong Buy — High demand locality with healthy yield and above-market appreciation forecast. Likely to outperform city average over the next 5 years."
                        : property.investmentScore > 65
                        ? "Buy — Solid fundamentals with stable returns. Good fit for end-use and long-term hold strategies."
                        : "Hold — Moderate fundamentals. Consider negotiating on price or exploring nearby high-growth localities."}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Similar */}
            {similar.length > 0 && (
              <div>
                <h3 className="heading text-2xl mb-4">
                  Similar <span className="gradient-text">Properties</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {similar.slice(0, 3).map((p, i) => (
                    <PropertyCard key={p.id} property={p} index={i} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right column */}
          <div className="space-y-5 lg:sticky lg:top-24 self-start">
            <div className="card p-6 space-y-3">
              <h3 className="font-display font-bold text-lg">
                Interested in this property?
              </h3>
              <button
                onClick={() => setContactOpen("agent")}
                className="btn-primary w-full"
              >
                <Phone className="h-4 w-4" />
                Contact Agent
              </button>
              <button
                onClick={() => setContactOpen("visit")}
                className="btn-secondary w-full"
              >
                <CalendarCheck className="h-4 w-4" />
                Schedule a Visit
              </button>
              <div className="text-[11px] text-navy-500 dark:text-navy-400 text-center pt-1">
                Verified by InfyNest · Response in 30 min
              </div>
            </div>
            <EMICalculator propertyPrice={property.price} />
          </div>
        </div>
      </div>

      <ContactModal
        open={!!contactOpen}
        onClose={() => setContactOpen(null)}
        type={contactOpen ?? "agent"}
        propertyName={property.name}
      />
    </>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-2 text-xs text-navy-500 dark:text-navy-400">
        <Icon className="h-3.5 w-3.5 text-brand-600" />
        {label}
      </div>
      <div className="mt-1 font-display font-bold text-navy-900 dark:text-white">
        {value}
      </div>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between gap-2 border-b border-navy-100 dark:border-white/5 pb-1.5">
      <span className="text-navy-500 dark:text-navy-400">{k}</span>
      <span className="font-semibold text-navy-900 dark:text-navy-100">{v}</span>
    </div>
  );
}

function NearbySection({
  icon: Icon,
  title,
  items,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  items: { name: string; distanceKm: number }[];
}) {
  return (
    <div className="rounded-xl border border-navy-100 dark:border-white/5 p-4">
      <div className="flex items-center gap-2 mb-3">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-900/30">
          <Icon className="h-4 w-4" />
        </span>
        <h4 className="font-display font-bold">{title}</h4>
      </div>
      <ul className="space-y-2">
        {items.map((i) => (
          <li key={i.name} className="flex items-center justify-between text-sm">
            <span className="text-navy-700 dark:text-navy-200 line-clamp-1">{i.name}</span>
            <span className="text-xs font-semibold text-brand-600 shrink-0">
              {i.distanceKm} km
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AIScore({
  icon: Icon,
  label,
  value,
  delta,
  tone = "default",
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  delta?: number;
  tone?: "default" | "accent" | "brand";
}) {
  const toneClass =
    tone === "accent"
      ? "from-accent-500/15 to-accent-500/5 border-accent-200 dark:border-accent-900/40"
      : tone === "brand"
      ? "from-brand-500/15 to-brand-500/5 border-brand-200 dark:border-brand-900/40"
      : "from-navy-100 to-transparent border-navy-200 dark:border-white/10";
  return (
    <div className={`rounded-xl border bg-gradient-to-br ${toneClass} p-4`}>
      <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-navy-500 dark:text-navy-400">
        <Icon className="h-3.5 w-3.5" />
        {label}
      </div>
      <div className="mt-1.5 font-display text-lg font-bold text-navy-900 dark:text-white">
        {value}
      </div>
      {delta !== undefined && (
        <div
          className={`mt-0.5 text-[11px] font-semibold ${
            delta >= 0 ? "text-accent-600" : "text-red-500"
          }`}
        >
          {delta >= 0 ? "▲" : "▼"} {Math.abs(delta).toFixed(1)}% vs listed
        </div>
      )}
    </div>
  );
}

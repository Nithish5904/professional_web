"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  BedDouble,
  Bath,
  Maximize2,
  Star,
  MapPin,
  Sparkles,
  ShieldCheck,
  Heart,
} from "lucide-react";
import { useState } from "react";
import type { Property } from "@/lib/types";
import { formatINR } from "@/lib/utils";

export function PropertyCard({
  property,
  index = 0,
}: {
  property: Property;
  index?: number;
}) {
  const [saved, setSaved] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.3) }}
      className="card group overflow-hidden hover:shadow-premium hover:-translate-y-1"
    >
      <Link href={`/properties/${property.slug}`} className="block">
        <div className="relative aspect-[16/11] overflow-hidden">
          <Image
            src={property.images[0]}
            alt={property.name}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-transparent" />
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {property.newLaunch && (
              <span className="rounded-full bg-accent-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-glow-accent">
                New Launch
              </span>
            )}
            {property.reraApproved && (
              <span className="inline-flex items-center gap-1 rounded-full bg-white/90 backdrop-blur px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-navy-900">
                <ShieldCheck className="h-3 w-3 text-accent-600" /> RERA
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              setSaved((s) => !s);
            }}
            className="absolute top-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 backdrop-blur text-navy-700 shadow-soft transition hover:scale-110"
            aria-label="Save property"
          >
            <Heart
              className={`h-4 w-4 ${saved ? "fill-red-500 text-red-500" : ""}`}
            />
          </button>
          <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
            <div>
              <div className="text-2xl font-bold text-white drop-shadow">
                {formatINR(property.price)}
              </div>
              <div className="text-xs text-white/85">
                ₹{property.pricePerSqFt.toLocaleString("en-IN")}/sq ft
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-lg bg-white/90 backdrop-blur px-2 py-1 text-xs font-bold text-navy-900">
              <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
              {property.rating}
            </span>
          </div>
        </div>
        <div className="p-4 space-y-3">
          <div>
            <h3 className="font-display font-bold text-base text-navy-900 dark:text-white line-clamp-1">
              {property.name}
            </h3>
            <p className="text-xs text-navy-500 dark:text-navy-400 mt-0.5">
              by {property.builder}
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-navy-600 dark:text-navy-300">
            <MapPin className="h-3.5 w-3.5 text-brand-600 shrink-0" />
            <span className="line-clamp-1">
              {property.locality}, {property.city}
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs text-navy-600 dark:text-navy-300 pt-1 border-t border-navy-100 dark:border-white/5">
            <span className="inline-flex items-center gap-1">
              <BedDouble className="h-3.5 w-3.5 text-brand-600" />
              {property.bhk} BHK
            </span>
            <span className="inline-flex items-center gap-1">
              <Bath className="h-3.5 w-3.5 text-brand-600" />
              {property.bathrooms}
            </span>
            <span className="inline-flex items-center gap-1">
              <Maximize2 className="h-3.5 w-3.5 text-brand-600" />
              {property.areaSqFt.toLocaleString("en-IN")} sq ft
            </span>
          </div>
          <div className="flex items-center justify-between pt-1">
            <span className="chip text-[10px]">{property.type}</span>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-accent-600">
              <Sparkles className="h-3 w-3" />
              AI: {formatINR(property.aiEstimatedValue)}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

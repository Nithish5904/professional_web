"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { CITIES } from "@/lib/data/cities";

export function CitiesGrid() {
  return (
    <section className="section bg-white dark:bg-navy-950">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-600">
            Explore by City
          </span>
          <h2 className="heading mt-2 text-3xl md:text-4xl">
            Properties Across <span className="gradient-text">India&apos;s Top 20 Cities</span>
          </h2>
          <p className="mt-3 text-navy-600 dark:text-navy-400">
            From metros to fast-growing tier-2 cities — find your perfect home anywhere in India.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {CITIES.map((city, i) => (
            <motion.div
              key={city.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: Math.min(i * 0.03, 0.4) }}
            >
              <Link
                href={`/properties?city=${encodeURIComponent(city.name)}`}
                className="group block relative aspect-[4/5] overflow-hidden rounded-2xl shadow-soft hover:shadow-premium transition"
              >
                <Image
                  src={city.image}
                  alt={city.name}
                  fill
                  sizes="(min-width: 1280px) 20vw, (min-width: 768px) 33vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <div className="font-display text-lg md:text-xl font-bold text-white">
                    {city.name}
                  </div>
                  <div className="text-xs text-white/80">
                    {city.totalProperties.toLocaleString("en-IN")} properties
                  </div>
                  <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-accent-500/90 backdrop-blur px-2 py-0.5 text-[10px] font-bold text-white">
                    <TrendingUp className="h-3 w-3" />
                    {city.yoyAppreciation}% YoY
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

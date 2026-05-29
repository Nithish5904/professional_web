"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Sparkles, TrendingUp } from "lucide-react";
import { HeroSearch } from "./hero-search";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-navy-gradient" />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1800&auto=format&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900/40 via-navy-900/70 to-navy-950" />

      {/* Decorative blobs */}
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-brand-500/30 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-accent-500/30 blur-3xl" />

      <div className="container relative pt-20 pb-12 md:pt-28 md:pb-20 lg:pt-36 lg:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full glass border border-white/20 px-4 py-1.5 text-xs font-semibold text-white mb-6">
            <Sparkles className="h-3.5 w-3.5 text-accent-400" />
            India&apos;s most intelligent real estate platform
          </div>
          <h1 className="heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white leading-[1.05]">
            Find Your{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-400 via-brand-300 to-white">
              Dream Property
            </span>{" "}
            Across India
          </h1>
          <p className="mt-5 text-lg md:text-xl text-white/80 max-w-2xl leading-relaxed">
            Discover RERA-approved homes, predict future appreciation with AI,
            and invest with confidence in 20+ Indian cities.
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur border border-white/15 px-3 py-1.5 text-xs font-medium text-white">
              <ShieldCheck className="h-3.5 w-3.5 text-accent-400" />
              100% RERA Verified
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur border border-white/15 px-3 py-1.5 text-xs font-medium text-white">
              <Sparkles className="h-3.5 w-3.5 text-accent-400" />
              AI-Powered Insights
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur border border-white/15 px-3 py-1.5 text-xs font-medium text-white">
              <TrendingUp className="h-3.5 w-3.5 text-accent-400" />
              Real-time Market Data
            </span>
          </div>
        </motion.div>

        <div className="mt-10 lg:mt-12">
          <HeroSearch />
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Brain,
  TrendingUp,
  Target,
  LineChart,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const FEATURES = [
  {
    icon: Brain,
    title: "AI Property Valuation",
    desc: "Get instant fair-market estimates powered by 1M+ data points across India.",
    href: "/ai-valuation",
  },
  {
    icon: TrendingUp,
    title: "Appreciation Forecast",
    desc: "5-year price trajectory with confidence bands for any locality.",
    href: "/investment",
  },
  {
    icon: Target,
    title: "Smart Recommendations",
    desc: "Discover similar, nearby and best-value properties matched to you.",
    href: "/properties",
  },
  {
    icon: LineChart,
    title: "Investment Score",
    desc: "Multi-factor score combining yield, demand, builder rating and more.",
    href: "/investment",
  },
];

export function AIFeatures() {
  return (
    <section className="section relative overflow-hidden">
      <div className="absolute inset-0 bg-navy-gradient" />
      <div className="absolute -top-32 -right-32 h-80 w-80 rounded-full bg-accent-500/20 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="container relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full glass border border-white/20 px-3.5 py-1.5 text-xs font-semibold text-white mb-5">
              <Sparkles className="h-3.5 w-3.5 text-accent-400" />
              Powered by InfyAI
            </div>
            <h2 className="heading text-3xl md:text-4xl lg:text-5xl text-white leading-tight">
              Make smarter decisions with{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-400 to-white">
                AI-driven insights
              </span>
            </h2>
            <p className="mt-4 text-white/80 text-lg leading-relaxed">
              Our proprietary AI engine analyzes millions of property records,
              builder track records and macro indicators to give you the edge.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/ai-valuation" className="btn-primary">
                <Sparkles className="h-4 w-4" />
                Try AI Valuation
              </Link>
              <Link
                href="/investment"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/5 backdrop-blur px-5 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Investment Dashboard <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <Link
                  href={f.href}
                  className="group block glass border border-white/15 rounded-2xl p-5 hover:border-accent-400/60 hover:-translate-y-1 transition"
                >
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-accent-500 to-brand-500 text-white shadow-glow mb-4">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display font-bold text-white text-base">
                    {f.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-white/70 leading-relaxed">
                    {f.desc}
                  </p>
                  <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent-400 group-hover:gap-2 transition-all">
                    Learn more <ArrowRight className="h-3 w-3" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

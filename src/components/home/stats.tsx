"use client";

import { motion } from "framer-motion";
import { Building2, MapPin, Users, Activity } from "lucide-react";
import { AnimatedCounter } from "../ui/animated-counter";

const STATS = [
  {
    icon: Building2,
    value: 48000,
    label: "Total Properties",
    suffix: "+",
    color: "from-brand-500 to-brand-700",
  },
  {
    icon: Activity,
    value: 12500,
    label: "Active Listings",
    suffix: "+",
    color: "from-accent-500 to-accent-700",
  },
  {
    icon: MapPin,
    value: 20,
    label: "Cities Covered",
    suffix: "+",
    color: "from-brand-500 to-accent-500",
  },
  {
    icon: Users,
    value: 250000,
    label: "Happy Customers",
    suffix: "+",
    color: "from-navy-700 to-brand-600",
  },
];

export function Stats() {
  return (
    <section className="section bg-white dark:bg-navy-950">
      <div className="container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card p-6 md:p-8 text-center group hover:shadow-premium hover:-translate-y-1"
            >
              <div
                className={`mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${stat.color} text-white shadow-glow`}
              >
                <stat.icon className="h-7 w-7" />
              </div>
              <div className="font-display text-3xl md:text-4xl font-bold text-navy-900 dark:text-white">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-1.5 text-sm font-medium text-navy-600 dark:text-navy-400">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

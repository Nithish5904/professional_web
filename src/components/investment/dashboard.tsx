"use client";

import { useMemo, useState } from "react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  TrendingUp,
  Activity,
  Wallet,
  Target,
  Sparkles,
  Building2,
  IndianRupee,
} from "lucide-react";
import { motion } from "framer-motion";
import { CITIES } from "@/lib/data/cities";
import { AnimatedCounter } from "../ui/animated-counter";

export function InvestmentDashboard() {
  const [selectedCities, setSelectedCities] = useState<string[]>([
    "Hyderabad",
    "Bangalore",
    "Mumbai",
    "Pune",
  ]);

  const toggleCity = (c: string) => {
    setSelectedCities((curr) =>
      curr.includes(c)
        ? curr.filter((x) => x !== c)
        : curr.length < 6
        ? [...curr, c]
        : curr
    );
  };

  // Top investment cities by appreciation × demand score
  const topCities = useMemo(
    () =>
      [...CITIES]
        .map((c) => ({
          ...c,
          score: Math.round(
            c.yoyAppreciation * 4 + c.demandIndex * 0.3 + c.rentalYield * 8
          ),
        }))
        .sort((a, b) => b.score - a.score)
        .slice(0, 8),
    []
  );

  // Generate 5-year price trend per selected city
  const trendData = useMemo(() => {
    const years = ["2021", "2022", "2023", "2024", "2025", "2026", "2027"];
    return years.map((year, idx) => {
      const row: Record<string, string | number> = { year };
      selectedCities.forEach((cityName) => {
        const c = CITIES.find((x) => x.name === cityName);
        if (!c) return;
        const base = c.avgPricePerSqFt;
        const factor = Math.pow(1 + c.yoyAppreciation / 100, idx - 3);
        row[cityName] = Math.round(base * factor);
      });
      return row;
    });
  }, [selectedCities]);

  const appreciationBarData = topCities.map((c) => ({
    city: c.name,
    YoY: c.yoyAppreciation,
  }));

  const yieldData = CITIES.map((c) => ({
    city: c.name.length > 8 ? c.name.slice(0, 8) + "…" : c.name,
    yield: c.rentalYield,
  })).slice(0, 12);

  const demandRadar = topCities.slice(0, 6).map((c) => ({
    city: c.name,
    Demand: c.demandIndex,
    Yield: c.rentalYield * 20,
    YoY: c.yoyAppreciation * 5,
  }));

  const COLORS = ["#2563EB", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#06B6D4"];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-navy-gradient" />
        <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full bg-brand-500/30 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-accent-500/30 blur-3xl" />

        <div className="container relative pt-16 pb-10 md:pt-24 md:pb-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full glass border border-white/20 px-4 py-1.5 text-xs font-semibold text-white mb-5">
              <Sparkles className="h-3.5 w-3.5 text-accent-400" />
              Real-time Market Intelligence
            </div>
            <h1 className="heading text-4xl md:text-5xl lg:text-6xl text-white leading-tight">
              Investment{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-400 to-white">
                Dashboard
              </span>
            </h1>
            <p className="mt-4 text-lg text-white/80 max-w-2xl">
              Track price trends, appreciation, rental yields and demand
              indices across India&apos;s top property markets.
            </p>
          </div>
        </div>
      </section>

      <section className="container -mt-8 pb-16 relative z-10 space-y-6">
        {/* Macro KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KPI
            icon={Building2}
            label="Total Properties"
            value={48000}
            suffix="+"
            color="from-brand-500 to-brand-700"
          />
          <KPI
            icon={TrendingUp}
            label="Avg YoY Appreciation"
            value={9.2}
            suffix="%"
            decimals={1}
            color="from-accent-500 to-accent-700"
          />
          <KPI
            icon={Wallet}
            label="Avg Rental Yield"
            value={3.6}
            suffix="%"
            decimals={1}
            color="from-amber-500 to-amber-700"
          />
          <KPI
            icon={Activity}
            label="Demand Index"
            value={84}
            suffix="/100"
            color="from-purple-500 to-purple-700"
          />
        </div>

        {/* City selector */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="font-display font-bold text-lg">Compare Cities</h3>
              <p className="text-xs text-navy-500">
                Select up to 6 cities for charts
              </p>
            </div>
            <span className="chip">{selectedCities.length}/6 selected</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {CITIES.map((c) => {
              const active = selectedCities.includes(c.name);
              return (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => toggleCity(c.name)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "border-brand-600 bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300"
                      : "border-navy-200 dark:border-white/10 text-navy-600 dark:text-navy-300 hover:border-brand-400"
                  }`}
                >
                  {c.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Price trends */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card p-5"
        >
          <ChartHeader
            title="Price Trends"
            subtitle="Avg price per sq ft (₹) — 7-year view with 3Y forward forecast"
            icon={TrendingUp}
          />
          <div className="h-72 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-navy-200 dark:stroke-white/10" />
                <XAxis dataKey="year" tick={{ fontSize: 12 }} stroke="currentColor" className="text-navy-500" />
                <YAxis tick={{ fontSize: 12 }} stroke="currentColor" className="text-navy-500" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(15,23,42,0.95)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 12,
                    color: "white",
                    fontSize: 12,
                  }}
                  formatter={(v: number) => `₹${v.toLocaleString("en-IN")}`}
                />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                {selectedCities.map((c, i) => (
                  <Line
                    key={c}
                    type="monotone"
                    dataKey={c}
                    stroke={COLORS[i % COLORS.length]}
                    strokeWidth={2.5}
                    dot={{ r: 3 }}
                    activeDot={{ r: 6 }}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card p-5"
          >
            <ChartHeader
              title="YoY Appreciation"
              subtitle="Top 8 cities by year-on-year price growth"
              icon={TrendingUp}
            />
            <div className="h-72 mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={appreciationBarData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" className="stroke-navy-200 dark:stroke-white/10" />
                  <XAxis type="number" tick={{ fontSize: 12 }} stroke="currentColor" className="text-navy-500" />
                  <YAxis dataKey="city" type="category" tick={{ fontSize: 11 }} width={80} stroke="currentColor" className="text-navy-500" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(15,23,42,0.95)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 12,
                      color: "white",
                      fontSize: 12,
                    }}
                    formatter={(v: number) => `${v}%`}
                  />
                  <Bar dataKey="YoY" fill="#2563EB" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card p-5"
          >
            <ChartHeader
              title="Rental Yield Analysis"
              subtitle="Annual rental yield (%) across major markets"
              icon={Wallet}
            />
            <div className="h-72 mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={yieldData}>
                  <defs>
                    <linearGradient id="yieldGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10B981" stopOpacity={0.6} />
                      <stop offset="100%" stopColor="#10B981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-navy-200 dark:stroke-white/10" />
                  <XAxis dataKey="city" tick={{ fontSize: 10 }} stroke="currentColor" className="text-navy-500" />
                  <YAxis tick={{ fontSize: 12 }} stroke="currentColor" className="text-navy-500" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(15,23,42,0.95)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 12,
                      color: "white",
                      fontSize: 12,
                    }}
                    formatter={(v: number) => `${v}%`}
                  />
                  <Area
                    type="monotone"
                    dataKey="yield"
                    stroke="#10B981"
                    strokeWidth={2.5}
                    fill="url(#yieldGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-[1fr_1fr] gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card p-5"
          >
            <ChartHeader
              title="Market Demand Radar"
              subtitle="Multi-dimensional view of top 6 markets"
              icon={Activity}
            />
            <div className="h-72 mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={demandRadar}>
                  <PolarGrid className="stroke-navy-200 dark:stroke-white/10" />
                  <PolarAngleAxis dataKey="city" tick={{ fontSize: 11 }} />
                  <PolarRadiusAxis tick={{ fontSize: 10 }} />
                  <Radar name="Demand" dataKey="Demand" stroke="#2563EB" fill="#2563EB" fillOpacity={0.4} />
                  <Radar name="Yield x20" dataKey="Yield" stroke="#10B981" fill="#10B981" fillOpacity={0.3} />
                  <Radar name="YoY x5" dataKey="YoY" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.3} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Top investment cities table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card p-5"
          >
            <ChartHeader
              title="Top Investment Cities"
              subtitle="Ranked by composite InfyAI score"
              icon={Target}
            />
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-[11px] uppercase tracking-wider text-navy-500 border-b border-navy-100 dark:border-white/10">
                    <th className="pb-2.5 pl-1">#</th>
                    <th className="pb-2.5">City</th>
                    <th className="pb-2.5 text-right">YoY</th>
                    <th className="pb-2.5 text-right">Yield</th>
                    <th className="pb-2.5 text-right">Score</th>
                  </tr>
                </thead>
                <tbody>
                  {topCities.map((c, i) => (
                    <tr
                      key={c.name}
                      className="border-b border-navy-50 dark:border-white/5"
                    >
                      <td className="py-2.5 pl-1 font-bold text-brand-600">
                        {i + 1}
                      </td>
                      <td className="py-2.5 font-semibold">
                        {c.name}
                        <div className="text-[11px] text-navy-500 font-normal">
                          {c.state}
                        </div>
                      </td>
                      <td className="py-2.5 text-right text-accent-600 font-semibold">
                        {c.yoyAppreciation}%
                      </td>
                      <td className="py-2.5 text-right text-navy-700 dark:text-navy-200">
                        {c.rentalYield}%
                      </td>
                      <td className="py-2.5 text-right">
                        <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 dark:bg-brand-900/30 px-2 py-0.5 text-xs font-bold text-brand-700 dark:text-brand-300">
                          {c.score}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>

        {/* Locality price comparison */}
        <div className="card p-5">
          <ChartHeader
            title="Avg Price per Sq Ft (Selected Cities)"
            subtitle="Snapshot of current market rates"
            icon={IndianRupee}
          />
          <div className="h-72 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={selectedCities.map((c) => {
                  const city = CITIES.find((x) => x.name === c)!;
                  return { city: c, price: city.avgPricePerSqFt };
                })}
              >
                <CartesianGrid strokeDasharray="3 3" className="stroke-navy-200 dark:stroke-white/10" />
                <XAxis dataKey="city" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(15,23,42,0.95)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 12,
                    color: "white",
                    fontSize: 12,
                  }}
                  formatter={(v: number) => `₹${v.toLocaleString("en-IN")}/sqft`}
                />
                <Bar dataKey="price" radius={[8, 8, 0, 0]}>
                  {selectedCities.map((_, i) => (
                    <Bar key={i} dataKey="price" fill={COLORS[i % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </div>
  );
}

function KPI({
  icon: Icon,
  label,
  value,
  suffix,
  decimals,
  color,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: number;
  suffix?: string;
  decimals?: number;
  color: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="card p-5 hover:shadow-premium hover:-translate-y-1"
    >
      <div className={`mb-3 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${color} text-white shadow-glow`}>
        <Icon className="h-5 w-5" />
      </div>
      <div className="text-xs uppercase tracking-wider text-navy-500">{label}</div>
      <div className="mt-1 font-display text-2xl md:text-3xl font-bold text-navy-900 dark:text-white">
        <AnimatedCounter value={value} suffix={suffix} decimals={decimals} />
      </div>
    </motion.div>
  );
}

function ChartHeader({
  icon: Icon,
  title,
  subtitle,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-900/30 shrink-0">
        <Icon className="h-4.5 w-4.5" />
      </span>
      <div>
        <h3 className="font-display font-bold text-base">{title}</h3>
        <p className="text-xs text-navy-500 dark:text-navy-400">{subtitle}</p>
      </div>
    </div>
  );
}

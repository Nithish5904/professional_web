"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  Building2,
  Users,
  MapPin,
  BarChart3,
  Brain,
  Wallet,
  Search,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  TrendingUp,
  TrendingDown,
  IndianRupee,
  Eye,
  MoreHorizontal,
  Plus,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { PROPERTIES } from "@/lib/data/properties";
import { CITIES } from "@/lib/data/cities";
import { formatINR, formatNumberCompact } from "@/lib/utils";
import { AnimatedCounter } from "../ui/animated-counter";

type Section =
  | "overview"
  | "properties"
  | "users"
  | "cities"
  | "analytics"
  | "ai-reports"
  | "revenue";

const NAV: { key: Section; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: "overview", label: "Overview", icon: LayoutDashboard },
  { key: "properties", label: "Properties", icon: Building2 },
  { key: "users", label: "Users", icon: Users },
  { key: "cities", label: "Cities", icon: MapPin },
  { key: "analytics", label: "Analytics", icon: BarChart3 },
  { key: "ai-reports", label: "AI Reports", icon: Brain },
  { key: "revenue", label: "Revenue", icon: Wallet },
];

export function AdminPanel() {
  const [section, setSection] = useState<Section>("overview");

  return (
    <div className="bg-navy-50 dark:bg-navy-950 min-h-screen">
      <div className="container py-6 md:py-10">
        <div className="grid lg:grid-cols-[240px_1fr] gap-5">
          {/* Sidebar */}
          <aside className="space-y-3 lg:sticky lg:top-24 self-start">
            <div className="card p-4">
              <div className="flex items-center gap-2 mb-1">
                <ShieldCheck className="h-5 w-5 text-accent-600" />
                <span className="font-display font-bold">Admin</span>
              </div>
              <p className="text-xs text-navy-500">Internal control panel</p>
            </div>
            <nav className="card p-2">
              {NAV.map((n) => {
                const active = section === n.key;
                return (
                  <button
                    key={n.key}
                    type="button"
                    onClick={() => setSection(n.key)}
                    className={`w-full flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-semibold text-left transition ${
                      active
                        ? "bg-brand-gradient text-white shadow-glow"
                        : "text-navy-700 dark:text-navy-200 hover:bg-navy-100 dark:hover:bg-navy-800"
                    }`}
                  >
                    <n.icon className="h-4 w-4" />
                    {n.label}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Main */}
          <main className="space-y-6">
            {section === "overview" && <OverviewSection />}
            {section === "properties" && <PropertiesSection />}
            {section === "users" && <UsersSection />}
            {section === "cities" && <CitiesSection />}
            {section === "analytics" && <AnalyticsSection />}
            {section === "ai-reports" && <AIReportsSection />}
            {section === "revenue" && <RevenueSection />}
          </main>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Overview ---------------- */

function OverviewSection() {
  const KPIs = [
    { label: "Total Revenue", value: 482000000, prefix: "₹", color: "from-brand-500 to-brand-700", icon: IndianRupee, delta: 12.4 },
    { label: "Total Properties", value: 48000, color: "from-accent-500 to-accent-700", icon: Building2, delta: 8.2 },
    { label: "Active Users", value: 248000, color: "from-amber-500 to-amber-700", icon: Users, delta: 14.7 },
    { label: "AI Valuations", value: 96400, color: "from-purple-500 to-purple-700", icon: Brain, delta: 22.5 },
  ];

  const revenueData = Array.from({ length: 12 }, (_, i) => ({
    month: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i],
    revenue: 28 + Math.round(Math.sin(i / 2) * 8 + i * 1.5),
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="heading text-2xl md:text-3xl">Dashboard Overview</h1>
        <p className="text-sm text-navy-500">Welcome back, Admin. Here&apos;s what&apos;s happening today.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {KPIs.map((k) => (
          <div key={k.label} className="card p-5">
            <div className={`mb-3 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${k.color} text-white shadow-glow`}>
              <k.icon className="h-5 w-5" />
            </div>
            <div className="text-xs uppercase tracking-wider text-navy-500">{k.label}</div>
            <div className="mt-1 font-display text-2xl md:text-3xl font-bold">
              {k.prefix}
              {k.value > 100000 ? (
                <AnimatedCounter value={k.value / 100000} decimals={1} suffix=" L" />
              ) : (
                <AnimatedCounter value={k.value} />
              )}
            </div>
            <div className={`mt-1 text-xs font-semibold inline-flex items-center gap-1 ${k.delta >= 0 ? "text-accent-600" : "text-red-500"}`}>
              {k.delta >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
              {k.delta}% vs last month
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <div className="card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="font-display font-bold">Revenue Trend</h3>
              <p className="text-xs text-navy-500">Monthly revenue (₹ Cr) — last 12 months</p>
            </div>
            <span className="chip text-accent-700 bg-accent-50 border-accent-200 dark:bg-accent-900/20 dark:text-accent-300">
              +12.4%
            </span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563EB" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-navy-200 dark:stroke-white/10" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(15,23,42,0.95)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 12,
                    color: "white",
                    fontSize: 12,
                  }}
                  formatter={(v: number) => `₹${v} Cr`}
                />
                <Area type="monotone" dataKey="revenue" stroke="#2563EB" strokeWidth={2.5} fill="url(#rev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-5">
          <h3 className="font-display font-bold mb-1">Recent Activity</h3>
          <p className="text-xs text-navy-500 mb-4">Latest events on the platform</p>
          <ul className="space-y-3">
            {[
              { t: "New property approved", d: "Prestige Lakeside Heights", icon: CheckCircle2, color: "accent" },
              { t: "Pending RERA review", d: "Casagrand Royce — OMR", icon: AlertCircle, color: "amber" },
              { t: "User upgraded to Pro", d: "Arjun Sharma", icon: Users, color: "brand" },
              { t: "Revenue milestone", d: "₹5 Cr crossed in May", icon: TrendingUp, color: "accent" },
            ].map((a, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span
                  className={`grid h-8 w-8 place-items-center rounded-lg shrink-0 ${
                    a.color === "accent"
                      ? "bg-accent-100 text-accent-700 dark:bg-accent-900/30 dark:text-accent-300"
                      : a.color === "amber"
                      ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300"
                      : "bg-brand-100 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300"
                  }`}
                >
                  <a.icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-semibold">{a.t}</div>
                  <div className="text-xs text-navy-500 truncate">{a.d}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Properties ---------------- */

function PropertiesSection() {
  const [q, setQ] = useState("");
  const filtered = PROPERTIES.filter((p) =>
    `${p.name} ${p.builder} ${p.city}`.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="space-y-5">
      <Header
        title="Property Management"
        subtitle={`Managing ${PROPERTIES.length} active listings across ${CITIES.length} cities`}
      >
        <button className="btn-primary">
          <Plus className="h-4 w-4" /> Add Property
        </button>
      </Header>

      <div className="card p-3 flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name, builder or city…"
            className="input pl-9"
          />
        </div>
        <select className="input sm:w-44">
          <option>All Cities</option>
          {CITIES.map((c) => (
            <option key={c.name}>{c.name}</option>
          ))}
        </select>
        <select className="input sm:w-40">
          <option>All Status</option>
          <option>Active</option>
          <option>Pending</option>
          <option>Inactive</option>
        </select>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-navy-50 dark:bg-navy-800/50 text-[11px] uppercase tracking-wider text-navy-500">
              <tr>
                <th className="px-4 py-3 text-left">Property</th>
                <th className="px-4 py-3 text-left">Builder</th>
                <th className="px-4 py-3 text-left">City</th>
                <th className="px-4 py-3 text-right">Price</th>
                <th className="px-4 py-3 text-center">RERA</th>
                <th className="px-4 py-3 text-center">Status</th>
                <th className="px-4 py-3 text-right">AI Score</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {filtered.slice(0, 12).map((p) => (
                <tr key={p.id} className="border-t border-navy-100 dark:border-white/5 hover:bg-navy-50/50 dark:hover:bg-navy-800/30">
                  <td className="px-4 py-3.5 font-semibold text-navy-900 dark:text-white max-w-[220px] truncate">
                    {p.name}
                  </td>
                  <td className="px-4 py-3.5 text-navy-600 dark:text-navy-300">{p.builder}</td>
                  <td className="px-4 py-3.5 text-navy-600 dark:text-navy-300">{p.city}</td>
                  <td className="px-4 py-3.5 text-right font-semibold">{formatINR(p.price)}</td>
                  <td className="px-4 py-3.5 text-center">
                    {p.reraApproved ? (
                      <CheckCircle2 className="inline h-4 w-4 text-accent-600" />
                    ) : (
                      <AlertCircle className="inline h-4 w-4 text-amber-500" />
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    <span className="inline-flex items-center gap-1 rounded-full bg-accent-100 dark:bg-accent-900/30 text-accent-700 dark:text-accent-300 px-2 py-0.5 text-xs font-bold">
                      Active
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 px-2 py-0.5 text-xs font-bold">
                      {p.investmentScore}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <button className="btn-ghost p-2"><Eye className="h-4 w-4" /></button>
                    <button className="btn-ghost p-2"><MoreHorizontal className="h-4 w-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Users ---------------- */

const MOCK_USERS = [
  { id: "U-1011", name: "Arjun Sharma", email: "arjun@example.com", phone: "+91 98xxx 11023", plan: "Pro", joined: "Jan 2025", status: "Active" as const },
  { id: "U-1010", name: "Priya Reddy", email: "priya@example.com", phone: "+91 99xxx 88210", plan: "Free", joined: "Feb 2025", status: "Active" as const },
  { id: "U-1009", name: "Rohit Mehta", email: "rohit@example.com", phone: "+91 97xxx 56301", plan: "Pro", joined: "Feb 2025", status: "Active" as const },
  { id: "U-1008", name: "Anjali Iyer", email: "anjali@example.com", phone: "+91 96xxx 33408", plan: "Enterprise", joined: "Dec 2024", status: "Active" as const },
  { id: "U-1007", name: "Vikram Patel", email: "vikram@example.com", phone: "+91 95xxx 22117", plan: "Free", joined: "Nov 2024", status: "Suspended" as const },
  { id: "U-1006", name: "Neha Kapoor", email: "neha@example.com", phone: "+91 94xxx 55810", plan: "Pro", joined: "Oct 2024", status: "Active" as const },
];

function UsersSection() {
  return (
    <div className="space-y-5">
      <Header title="User Management" subtitle="Monitor, support and manage user accounts">
        <button className="btn-primary">
          <Plus className="h-4 w-4" /> Invite Admin
        </button>
      </Header>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <SmallStat label="Total Users" value="248,420" delta={14.7} />
        <SmallStat label="New (30d)" value="12,840" delta={8.1} />
        <SmallStat label="Pro Subscribers" value="18,260" delta={22.4} />
        <SmallStat label="Churn Rate" value="2.1%" delta={-0.3} />
      </div>

      <div className="card overflow-hidden">
        <div className="p-3 flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-400" />
            <input className="input pl-9" placeholder="Search users…" />
          </div>
          <select className="input sm:w-40">
            <option>All Plans</option>
            <option>Free</option>
            <option>Pro</option>
            <option>Enterprise</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-navy-50 dark:bg-navy-800/50 text-[11px] uppercase tracking-wider text-navy-500">
              <tr>
                <th className="px-4 py-3 text-left">User</th>
                <th className="px-4 py-3 text-left">Email</th>
                <th className="px-4 py-3 text-left">Phone</th>
                <th className="px-4 py-3 text-left">Plan</th>
                <th className="px-4 py-3 text-left">Joined</th>
                <th className="px-4 py-3 text-center">Status</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {MOCK_USERS.map((u) => (
                <tr key={u.id} className="border-t border-navy-100 dark:border-white/5">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="grid h-8 w-8 place-items-center rounded-full bg-brand-gradient text-white text-xs font-bold">
                        {u.name.split(" ").map((s) => s[0]).join("")}
                      </div>
                      <div>
                        <div className="font-semibold">{u.name}</div>
                        <div className="text-[11px] text-navy-500">{u.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-navy-600 dark:text-navy-300">{u.email}</td>
                  <td className="px-4 py-3.5 text-navy-600 dark:text-navy-300">{u.phone}</td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        u.plan === "Pro"
                          ? "bg-brand-100 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300"
                          : u.plan === "Enterprise"
                          ? "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300"
                          : "bg-navy-100 text-navy-700 dark:bg-navy-800 dark:text-navy-300"
                      }`}
                    >
                      {u.plan}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-navy-500">{u.joined}</td>
                  <td className="px-4 py-3.5 text-center">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        u.status === "Active"
                          ? "bg-accent-100 text-accent-700 dark:bg-accent-900/30 dark:text-accent-300"
                          : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300"
                      }`}
                    >
                      {u.status}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <button className="btn-ghost p-2"><MoreHorizontal className="h-4 w-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Cities ---------------- */

function CitiesSection() {
  return (
    <div className="space-y-5">
      <Header title="City Management" subtitle="Configure coverage and pricing baselines per city">
        <button className="btn-primary">
          <Plus className="h-4 w-4" /> Add City
        </button>
      </Header>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CITIES.map((c) => (
          <div key={c.name} className="card p-5 hover:shadow-premium hover:-translate-y-0.5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="font-display font-bold">{c.name}</h3>
                <p className="text-xs text-navy-500">{c.state}</p>
              </div>
              <span className="chip text-accent-700 border-accent-200 bg-accent-50 dark:bg-accent-900/20 dark:text-accent-300">
                Active
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <Metric k="Properties" v={formatNumberCompact(c.totalProperties)} />
              <Metric k="₹/sqft" v={formatNumberCompact(c.avgPricePerSqFt)} />
              <Metric k="YoY" v={`${c.yoyAppreciation}%`} accent />
              <Metric k="Demand" v={`${c.demandIndex}/100`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Analytics ---------------- */

function AnalyticsSection() {
  const trafficData = Array.from({ length: 7 }, (_, i) => ({
    day: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i],
    visits: 14000 + Math.round(Math.random() * 8000),
    leads: 800 + Math.round(Math.random() * 600),
  }));

  const channelData = [
    { name: "Organic", value: 45, color: "#2563EB" },
    { name: "Paid Ads", value: 22, color: "#10B981" },
    { name: "Social", value: 18, color: "#F59E0B" },
    { name: "Direct", value: 10, color: "#8B5CF6" },
    { name: "Referral", value: 5, color: "#EF4444" },
  ];

  return (
    <div className="space-y-5">
      <Header title="Analytics" subtitle="Traffic, leads and conversion insights" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <SmallStat label="Page Views (7d)" value="142.8K" delta={9.2} />
        <SmallStat label="Unique Visitors" value="48.2K" delta={11.1} />
        <SmallStat label="Leads Generated" value="3,840" delta={18.6} />
        <SmallStat label="Conversion Rate" value="7.96%" delta={1.4} />
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <div className="card p-5 lg:col-span-2">
          <h3 className="font-display font-bold mb-3">Visits vs Leads (last 7 days)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trafficData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-navy-200 dark:stroke-white/10" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(15,23,42,0.95)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 12,
                    color: "white",
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="visits" fill="#2563EB" radius={[6, 6, 0, 0]} />
                <Bar dataKey="leads" fill="#10B981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-5">
          <h3 className="font-display font-bold mb-3">Acquisition Channels</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={channelData} dataKey="value" innerRadius={45} outerRadius={75} paddingAngle={3}>
                  {channelData.map((c) => (
                    <Cell key={c.name} fill={c.color} />
                  ))}
                </Pie>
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
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="space-y-2 mt-2">
            {channelData.map((c) => (
              <li key={c.name} className="flex items-center justify-between text-sm">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: c.color }} />
                  {c.name}
                </span>
                <span className="font-semibold">{c.value}%</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ---------------- AI Reports ---------------- */

function AIReportsSection() {
  const accuracyData = Array.from({ length: 10 }, (_, i) => ({
    week: `W${i + 1}`,
    accuracy: 88 + Math.round(Math.sin(i / 2) * 4 + i * 0.4),
  }));

  return (
    <div className="space-y-5">
      <Header title="AI Reports" subtitle="Performance and usage of InfyAI engine" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <SmallStat label="Valuations Run" value="96,420" delta={22.5} />
        <SmallStat label="Avg Accuracy" value="92.4%" delta={1.8} />
        <SmallStat label="Recommendations" value="412K" delta={31.2} />
        <SmallStat label="Avg Latency" value="184 ms" delta={-12.0} />
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <div className="card p-5">
          <h3 className="font-display font-bold mb-3">Model Accuracy (last 10 weeks)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={accuracyData}>
                <defs>
                  <linearGradient id="acc" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10B981" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-navy-200 dark:stroke-white/10" />
                <XAxis dataKey="week" tick={{ fontSize: 12 }} />
                <YAxis domain={[80, 100]} tick={{ fontSize: 12 }} />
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
                <Area type="monotone" dataKey="accuracy" stroke="#10B981" strokeWidth={2.5} fill="url(#acc)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-5">
          <h3 className="font-display font-bold mb-3">Top AI Insights Generated</h3>
          <ul className="space-y-3">
            {[
              { t: "Hyderabad — Gachibowli", d: "Predicted +14.2% YoY appreciation", v: 96 },
              { t: "Bangalore — Whitefield", d: "Demand surge identified, +18%", v: 92 },
              { t: "Noida — Sector 150", d: "New high-yield opportunity zone", v: 88 },
              { t: "Pune — Hinjewadi", d: "Stable rental yield, low risk", v: 84 },
              { t: "Mumbai — Worli", d: "Premium segment outperforming", v: 90 },
            ].map((r, i) => (
              <li key={i} className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-semibold text-sm truncate">{r.t}</div>
                  <div className="text-xs text-navy-500 truncate">{r.d}</div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <div className="h-1.5 w-20 rounded-full bg-navy-100 dark:bg-navy-800 overflow-hidden">
                    <div
                      className="h-full bg-brand-gradient"
                      style={{ width: `${r.v}%` }}
                    />
                  </div>
                  <span className="text-xs font-bold text-brand-600 w-8 text-right">{r.v}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Revenue ---------------- */

function RevenueSection() {
  const revData = Array.from({ length: 12 }, (_, i) => ({
    month: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i],
    subs: 12 + i * 0.8 + Math.random() * 3,
    listings: 8 + Math.sin(i / 2) * 3 + i * 0.3,
    ads: 4 + Math.random() * 2,
  }));

  return (
    <div className="space-y-5">
      <Header title="Revenue Dashboard" subtitle="Monetization across subscriptions, listings and ads" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <SmallStat label="MRR" value="₹4.82 Cr" delta={12.4} />
        <SmallStat label="ARPU" value="₹1,940" delta={3.2} />
        <SmallStat label="LTV" value="₹38,400" delta={6.8} />
        <SmallStat label="Gross Margin" value="78.2%" delta={1.4} />
      </div>

      <div className="card p-5">
        <h3 className="font-display font-bold mb-3">Revenue Composition (₹ Cr)</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revData} stackOffset="sign">
              <CartesianGrid strokeDasharray="3 3" className="stroke-navy-200 dark:stroke-white/10" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(15,23,42,0.95)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 12,
                  color: "white",
                  fontSize: 12,
                }}
                formatter={(v: number) => `₹${v.toFixed(1)} Cr`}
              />
              <Bar dataKey="subs" stackId="a" fill="#2563EB" />
              <Bar dataKey="listings" stackId="a" fill="#10B981" />
              <Bar dataKey="ads" stackId="a" fill="#F59E0B" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-3 flex flex-wrap gap-3 text-xs">
          <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-brand-600" /> Subscriptions</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-accent-500" /> Listings</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-amber-500" /> Ads</span>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Helpers ---------------- */

function Header({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
      <div>
        <h1 className="heading text-2xl md:text-3xl">{title}</h1>
        <p className="text-sm text-navy-500">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}

function SmallStat({
  label,
  value,
  delta,
}: {
  label: string;
  value: string;
  delta: number;
}) {
  return (
    <div className="card p-4">
      <div className="text-xs uppercase tracking-wider text-navy-500">{label}</div>
      <div className="mt-1 font-display text-xl font-bold">{value}</div>
      <div className={`mt-0.5 text-[11px] font-semibold inline-flex items-center gap-0.5 ${delta >= 0 ? "text-accent-600" : "text-red-500"}`}>
        {delta >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
        {Math.abs(delta)}%
      </div>
    </div>
  );
}

function Metric({ k, v, accent }: { k: string; v: string; accent?: boolean }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider text-navy-500">{k}</div>
      <div className={`text-sm font-bold ${accent ? "text-accent-600" : ""}`}>{v}</div>
    </div>
  );
}

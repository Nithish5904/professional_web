"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Heart,
  Eye,
  Bell,
  Sparkles,
  CreditCard,
  User,
  Settings,
  LogOut,
  Home,
  TrendingUp,
  CalendarCheck,
  CheckCircle2,
  Clock,
  XCircle,
} from "lucide-react";
import { PROPERTIES } from "@/lib/data/properties";
import { PropertyCard } from "../property/property-card";
import { formatINR } from "@/lib/utils";

const TABS = [
  { key: "saved", label: "Saved", icon: Heart },
  { key: "viewed", label: "Recently Viewed", icon: Eye },
  { key: "alerts", label: "Alerts", icon: Bell },
  { key: "recs", label: "AI Recommendations", icon: Sparkles },
  { key: "loans", label: "Loan Applications", icon: CreditCard },
] as const;

type TabKey = (typeof TABS)[number]["key"];

const ALERTS = [
  {
    id: 1,
    title: "Price drop on Prestige Lakeside Heights",
    desc: "Now 4.5% below your saved price.",
    time: "2 hours ago",
    icon: TrendingUp,
    color: "accent",
  },
  {
    id: 2,
    title: "New listing matches your search",
    desc: "3BHK apartments in Hyderabad under ₹2 Cr.",
    time: "Yesterday",
    icon: Home,
    color: "brand",
  },
  {
    id: 3,
    title: "Site visit scheduled",
    desc: "Aparna Sarovar Zenith — Saturday 11:00 AM.",
    time: "2 days ago",
    icon: CalendarCheck,
    color: "amber",
  },
];

const LOANS = [
  {
    id: "L-2024-0023",
    bank: "HDFC Bank",
    amount: 12500000,
    rate: 8.45,
    tenure: 20,
    status: "Approved" as const,
    appliedOn: "12 Mar 2025",
  },
  {
    id: "L-2024-0019",
    bank: "SBI",
    amount: 9500000,
    rate: 8.65,
    tenure: 25,
    status: "Under Review" as const,
    appliedOn: "20 Feb 2025",
  },
  {
    id: "L-2023-1188",
    bank: "ICICI Bank",
    amount: 7800000,
    rate: 8.85,
    tenure: 15,
    status: "Rejected" as const,
    appliedOn: "5 Dec 2024",
  },
];

export function UserDashboard() {
  const [tab, setTab] = useState<TabKey>("saved");

  const saved = PROPERTIES.slice(0, 4);
  const viewed = PROPERTIES.slice(4, 10);
  const recs = PROPERTIES.filter((p) => p.investmentScore >= 80).slice(0, 6);

  return (
    <div className="container py-6 md:py-10">
      <div className="grid lg:grid-cols-[260px_1fr] gap-6">
        {/* Sidebar */}
        <aside className="space-y-4">
          <div className="card p-5">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-full bg-brand-gradient text-white font-bold text-lg">
                AS
              </div>
              <div className="min-w-0">
                <div className="font-display font-bold truncate">Arjun Sharma</div>
                <div className="text-[11px] text-navy-500 truncate">arjun@example.com</div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div>
                <div className="font-display text-lg font-bold">{saved.length}</div>
                <div className="text-[10px] uppercase tracking-wider text-navy-500">Saved</div>
              </div>
              <div>
                <div className="font-display text-lg font-bold">{viewed.length}</div>
                <div className="text-[10px] uppercase tracking-wider text-navy-500">Viewed</div>
              </div>
              <div>
                <div className="font-display text-lg font-bold text-accent-600">3</div>
                <div className="text-[10px] uppercase tracking-wider text-navy-500">Alerts</div>
              </div>
            </div>
          </div>

          <nav className="card p-2 lg:sticky lg:top-24 self-start">
            {TABS.map((t) => {
              const active = tab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTab(t.key)}
                  className={`w-full flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-semibold text-left transition ${
                    active
                      ? "bg-brand-gradient text-white shadow-glow"
                      : "text-navy-700 hover:bg-navy-100 dark:text-navy-200 dark:hover:bg-navy-800"
                  }`}
                >
                  <t.icon className="h-4 w-4" />
                  {t.label}
                </button>
              );
            })}
            <div className="my-2 border-t border-navy-100 dark:border-white/5" />
            <Link
              href="/dashboard/profile"
              className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-semibold text-navy-700 dark:text-navy-200 hover:bg-navy-100 dark:hover:bg-navy-800"
            >
              <User className="h-4 w-4" /> Profile
            </Link>
            <Link
              href="/dashboard/settings"
              className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-semibold text-navy-700 dark:text-navy-200 hover:bg-navy-100 dark:hover:bg-navy-800"
            >
              <Settings className="h-4 w-4" /> Settings
            </Link>
            <Link
              href="/auth/login"
              className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
            >
              <LogOut className="h-4 w-4" /> Logout
            </Link>
          </nav>
        </aside>

        {/* Main */}
        <div className="space-y-6">
          <div>
            <h1 className="heading text-3xl">
              Welcome back, <span className="gradient-text">Arjun</span>
            </h1>
            <p className="mt-1 text-navy-600 dark:text-navy-400">
              Here&apos;s what&apos;s happening with your property search.
            </p>
          </div>

          {tab === "saved" && (
            <Section title="Saved Properties" count={saved.length}>
              <Grid items={saved} />
            </Section>
          )}

          {tab === "viewed" && (
            <Section title="Recently Viewed" count={viewed.length}>
              <Grid items={viewed} />
            </Section>
          )}

          {tab === "alerts" && (
            <Section title="Property Alerts" count={ALERTS.length}>
              <div className="space-y-3">
                {ALERTS.map((a) => (
                  <div
                    key={a.id}
                    className="card p-4 flex items-start gap-3 hover:shadow-premium hover:-translate-y-0.5"
                  >
                    <span
                      className={`grid h-10 w-10 place-items-center rounded-xl shrink-0 ${
                        a.color === "accent"
                          ? "bg-accent-100 text-accent-700 dark:bg-accent-900/30 dark:text-accent-300"
                          : a.color === "brand"
                          ? "bg-brand-100 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300"
                          : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300"
                      }`}
                    >
                      <a.icon className="h-4.5 w-4.5" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="font-display font-bold">{a.title}</div>
                      <p className="text-sm text-navy-600 dark:text-navy-400">
                        {a.desc}
                      </p>
                    </div>
                    <div className="text-xs text-navy-500 whitespace-nowrap shrink-0">
                      {a.time}
                    </div>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {tab === "recs" && (
            <Section
              title="AI-Powered Recommendations"
              subtitle="High investment score properties matching your preferences"
              count={recs.length}
            >
              <Grid items={recs} />
            </Section>
          )}

          {tab === "loans" && (
            <Section title="Loan Applications" count={LOANS.length}>
              <div className="card overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-navy-50 dark:bg-navy-800/50">
                    <tr className="text-left text-[11px] uppercase tracking-wider text-navy-500">
                      <th className="px-4 py-3">Application ID</th>
                      <th className="px-4 py-3">Bank</th>
                      <th className="px-4 py-3 text-right">Amount</th>
                      <th className="px-4 py-3 text-right">Rate</th>
                      <th className="px-4 py-3 text-right">Tenure</th>
                      <th className="px-4 py-3">Applied</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {LOANS.map((l) => (
                      <tr
                        key={l.id}
                        className="border-t border-navy-100 dark:border-white/5"
                      >
                        <td className="px-4 py-3.5 font-mono text-xs">{l.id}</td>
                        <td className="px-4 py-3.5 font-semibold">{l.bank}</td>
                        <td className="px-4 py-3.5 text-right font-semibold">
                          {formatINR(l.amount)}
                        </td>
                        <td className="px-4 py-3.5 text-right">{l.rate}%</td>
                        <td className="px-4 py-3.5 text-right">{l.tenure}y</td>
                        <td className="px-4 py-3.5 text-navy-500">{l.appliedOn}</td>
                        <td className="px-4 py-3.5">
                          <StatusBadge status={l.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="text-center mt-5">
                <Link href="/properties" className="btn-primary inline-flex">
                  Apply for New Loan
                </Link>
              </div>
            </Section>
          )}
        </div>
      </div>
    </div>
  );
}

function Section({
  title,
  subtitle,
  count,
  children,
}: {
  title: string;
  subtitle?: string;
  count?: number;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between flex-wrap gap-2">
        <div>
          <h2 className="font-display text-2xl font-bold">{title}</h2>
          {subtitle && <p className="text-sm text-navy-500 mt-0.5">{subtitle}</p>}
        </div>
        {count !== undefined && (
          <span className="chip">{count} items</span>
        )}
      </div>
      {children}
    </section>
  );
}

function Grid({ items }: { items: typeof PROPERTIES }) {
  if (items.length === 0) {
    return (
      <div className="card p-12 text-center">
        <p className="text-navy-500">Nothing here yet.</p>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
      {items.map((p, i) => (
        <PropertyCard key={p.id} property={p} index={i} />
      ))}
    </div>
  );
}

function StatusBadge({ status }: { status: "Approved" | "Under Review" | "Rejected" }) {
  const map = {
    Approved: {
      icon: CheckCircle2,
      class: "bg-accent-100 text-accent-700 dark:bg-accent-900/30 dark:text-accent-300",
    },
    "Under Review": {
      icon: Clock,
      class: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
    },
    Rejected: {
      icon: XCircle,
      class: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
    },
  } as const;
  const m = map[status];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${m.class}`}
    >
      <m.icon className="h-3 w-3" /> {status}
    </span>
  );
}

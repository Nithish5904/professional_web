"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Building2, Sparkles } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/ai-valuation", label: "AI Valuation" },
  { href: "/investment", label: "Investment" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/admin", label: "Admin" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all",
        scrolled
          ? "glass-strong shadow-soft"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <div className="container flex h-16 md:h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-brand-gradient text-white shadow-glow">
            <Building2 className="h-5 w-5" />
            <Sparkles className="absolute -top-1 -right-1 h-3.5 w-3.5 text-accent-400" />
          </span>
          <span className="font-display text-lg md:text-xl font-bold tracking-tight">
            <span className="text-navy-900 dark:text-white">Infy</span>
            <span className="gradient-text">Nest</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-sm font-medium transition relative",
                  active
                    ? "text-brand-600 dark:text-brand-400"
                    : "text-navy-600 dark:text-navy-300 hover:text-navy-900 dark:hover:text-white"
                )}
              >
                {link.label}
                {active && (
                  <span className="absolute bottom-1 left-3.5 right-3.5 h-0.5 rounded-full bg-brand-gradient" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/auth/login"
            className="hidden sm:inline-flex btn-ghost text-sm"
          >
            Login
          </Link>
          <Link href="/auth/signup" className="hidden sm:inline-flex btn-primary text-sm py-2.5 px-4">
            Get Started
          </Link>
          <button
            type="button"
            className="lg:hidden btn-ghost p-2"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden glass-strong border-t border-navy-200/50 dark:border-white/10 animate-fade-in-up">
          <nav className="container py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-lg px-3 py-2.5 text-sm font-medium",
                    active
                      ? "bg-brand-50 text-brand-600 dark:bg-brand-900/30 dark:text-brand-300"
                      : "text-navy-700 dark:text-navy-200"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Link href="/auth/login" className="btn-secondary">
                Login
              </Link>
              <Link href="/auth/signup" className="btn-primary">
                Get Started
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

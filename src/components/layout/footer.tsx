import Link from "next/link";
import {
  Building2,
  Sparkles,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const FOOTER_SECTIONS = [
  {
    title: "Company",
    links: [
      { href: "/about", label: "About Us" },
      { href: "/careers", label: "Careers" },
      { href: "/blog", label: "Blog" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Discover",
    links: [
      { href: "/properties?intent=buy", label: "Buy Property" },
      { href: "/properties?intent=rent", label: "Rent Property" },
      { href: "/properties?intent=sell", label: "Sell Property" },
      { href: "/investment", label: "Invest" },
    ],
  },
  {
    title: "Cities",
    links: [
      { href: "/properties?city=Hyderabad", label: "Hyderabad" },
      { href: "/properties?city=Bangalore", label: "Bangalore" },
      { href: "/properties?city=Mumbai", label: "Mumbai" },
      { href: "/properties?city=Pune", label: "Pune" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms & Conditions" },
      { href: "/disclaimer", label: "Disclaimer" },
      { href: "/rera", label: "RERA" },
    ],
  },
];

const SOCIALS = [
  { href: "#", icon: Facebook, label: "Facebook" },
  { href: "#", icon: Twitter, label: "Twitter" },
  { href: "#", icon: Instagram, label: "Instagram" },
  { href: "#", icon: Linkedin, label: "LinkedIn" },
  { href: "#", icon: Youtube, label: "Youtube" },
];

export function Footer() {
  return (
    <footer className="relative mt-12 border-t border-navy-100 bg-navy-50 dark:border-white/5 dark:bg-navy-950">
      <div className="container py-14 md:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-brand-gradient text-white shadow-glow">
                <Building2 className="h-5 w-5" />
                <Sparkles className="absolute -top-1 -right-1 h-3.5 w-3.5 text-accent-400" />
              </span>
              <span className="font-display text-xl font-bold">
                <span className="text-navy-900 dark:text-white">Infy</span>
                <span className="gradient-text">Nest</span>
              </span>
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-navy-600 dark:text-navy-400">
              India&apos;s premier AI-powered real estate platform. Discover, value
              and invest in RERA-approved properties across 20+ cities with
              data-driven confidence.
            </p>
            <div className="space-y-2.5 text-sm text-navy-600 dark:text-navy-400">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-brand-600" />
                HITEC City, Hyderabad, Telangana 500081
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-brand-600" />
                +91 1800-123-INFY
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-brand-600" />
                hello@infynest.in
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {FOOTER_SECTIONS.map((section) => (
              <div key={section.title}>
                <h4 className="mb-4 font-display text-sm font-bold uppercase tracking-wider text-navy-900 dark:text-white">
                  {section.title}
                </h4>
                <ul className="space-y-2.5">
                  {section.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-sm text-navy-600 transition hover:text-brand-600 dark:text-navy-400 dark:hover:text-brand-400"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-navy-200 pt-8 sm:flex-row sm:items-center sm:justify-between dark:border-white/5">
          <p className="text-xs text-navy-500 dark:text-navy-400">
            © {new Date().getFullYear()} InfyNest Real Estate Private Limited.
            All rights reserved. RERA Reg. TS/02/00/RE/2024/000123.
          </p>
          <div className="flex items-center gap-2">
            {SOCIALS.map(({ href, icon: Icon, label }) => (
              <Link
                key={label}
                href={href}
                aria-label={label}
                className="grid h-9 w-9 place-items-center rounded-lg border border-navy-200 bg-white text-navy-600 transition hover:border-brand-600 hover:text-brand-600 dark:border-white/10 dark:bg-navy-900 dark:text-navy-300"
              >
                <Icon className="h-4 w-4" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

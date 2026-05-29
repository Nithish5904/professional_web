import Link from "next/link";
import { Building2, Sparkles, ShieldCheck } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[calc(100vh-5rem)] grid lg:grid-cols-2">
      {/* Visual side */}
      <div className="hidden lg:flex relative overflow-hidden">
        <div className="absolute inset-0 bg-navy-gradient" />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy-900/70 via-navy-900/60 to-brand-900/60" />
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-accent-500/30 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-brand-500/30 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between p-10 lg:p-14 text-white">
          <Link href="/" className="flex items-center gap-2.5 w-fit">
            <span className="relative grid h-11 w-11 place-items-center rounded-xl bg-brand-gradient text-white shadow-glow">
              <Building2 className="h-5 w-5" />
              <Sparkles className="absolute -top-1 -right-1 h-3.5 w-3.5 text-accent-400" />
            </span>
            <span className="font-display text-2xl font-bold">
              <span>Infy</span>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-400 to-white">
                Nest
              </span>
            </span>
          </Link>

          <div className="space-y-5 max-w-lg">
            <h2 className="font-display text-3xl xl:text-4xl font-bold leading-tight">
              India&apos;s most intelligent real estate platform
            </h2>
            <p className="text-white/85">
              Discover RERA-verified homes, predict appreciation with AI, and
              invest with confidence across 20+ cities.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur border border-white/20 px-3 py-1.5 text-xs font-medium">
                <ShieldCheck className="h-3.5 w-3.5 text-accent-400" /> 100% RERA Verified
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur border border-white/20 px-3 py-1.5 text-xs font-medium">
                <Sparkles className="h-3.5 w-3.5 text-accent-400" /> AI-powered insights
              </span>
            </div>
          </div>

          <div className="text-xs text-white/60">
            © {new Date().getFullYear()} InfyNest Real Estate · RERA TS/02/00/RE/2024/000123
          </div>
        </div>
      </div>

      {/* Form side */}
      <div className="flex items-center justify-center py-10 px-5 sm:px-10 lg:px-14">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}

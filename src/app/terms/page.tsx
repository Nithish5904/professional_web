import { PageShell } from "@/components/marketing/page-shell";

export const metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <PageShell eyebrow="Legal" title="Terms & Conditions" subtitle="Last updated: May 2026">
      <article className="space-y-4 text-navy-700 dark:text-navy-200 text-sm leading-relaxed">
        <p>By accessing or using InfyNest Real Estate, you agree to these Terms & Conditions and our Privacy Policy.</p>
        <h3 className="font-display font-bold text-lg mt-6">Listings</h3>
        <p>All property listings are sourced from verified developers and individual sellers. We use reasonable efforts to verify RERA registrations but make no guarantees.</p>
        <h3 className="font-display font-bold text-lg mt-6">AI Estimates</h3>
        <p>InfyAI valuations and forecasts are indicative only, based on statistical models, and should not be construed as professional financial advice.</p>
        <h3 className="font-display font-bold text-lg mt-6">Limitation of Liability</h3>
        <p>InfyNest is a marketplace and is not a party to any transaction between buyers, sellers or tenants.</p>
      </article>
    </PageShell>
  );
}

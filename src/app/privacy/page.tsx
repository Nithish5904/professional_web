import { PageShell } from "@/components/marketing/page-shell";

export const metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <PageShell eyebrow="Legal" title="Privacy Policy" subtitle="Last updated: May 2026">
      <article className="prose prose-navy dark:prose-invert max-w-none space-y-4 text-navy-700 dark:text-navy-200 text-sm leading-relaxed">
        <p>InfyNest Real Estate Private Limited (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) is committed to protecting your privacy. This policy explains what data we collect, how we use it and your rights.</p>
        <h3 className="font-display font-bold text-lg mt-6">Information we collect</h3>
        <p>Account information (name, email, mobile), property preferences, search history and payment information when you transact.</p>
        <h3 className="font-display font-bold text-lg mt-6">How we use your information</h3>
        <p>To deliver personalized property recommendations, communicate with agents on your behalf, process payments and improve our AI models.</p>
        <h3 className="font-display font-bold text-lg mt-6">Your rights</h3>
        <p>You can access, correct or delete your data at any time. Email us at privacy@infynest.in.</p>
      </article>
    </PageShell>
  );
}

import { PageShell } from "@/components/marketing/page-shell";

export const metadata = { title: "About InfyNest" };

export default function AboutPage() {
  return (
    <PageShell
      eyebrow="About Us"
      title={<>Building India&apos;s most <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-400 to-white">trusted</span> real estate platform</>}
      subtitle="InfyNest combines deep domain expertise with proprietary AI to help every Indian make data-driven property decisions."
    >
      <div className="grid md:grid-cols-3 gap-5">
        {[
          { title: "Our Mission", body: "Make property buying transparent, intelligent and accessible for every Indian." },
          { title: "Our Vision", body: "Become the most trusted AI-first real estate platform across India and South Asia." },
          { title: "Our Values", body: "Integrity, RERA-first compliance, builder accountability and customer obsession." },
        ].map((c) => (
          <div key={c.title} className="card p-6">
            <h3 className="font-display font-bold text-lg">{c.title}</h3>
            <p className="mt-2 text-sm text-navy-600 dark:text-navy-300 leading-relaxed">{c.body}</p>
          </div>
        ))}
      </div>
    </PageShell>
  );
}

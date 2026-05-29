import { PageShell } from "@/components/marketing/page-shell";
import Image from "next/image";

export const metadata = { title: "InfyNest Blog" };

const POSTS = [
  {
    title: "Top 10 Cities to Invest in Indian Real Estate (2026)",
    excerpt: "From Hyderabad to Indore — the data-driven shortlist for the year ahead.",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=900&auto=format&fit=crop",
    tag: "Investment",
    date: "May 24, 2026",
  },
  {
    title: "How AI is Reshaping Property Valuation in India",
    excerpt: "Inside InfyAI: the engine that values 96K+ properties every month.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900&auto=format&fit=crop",
    tag: "AI",
    date: "May 12, 2026",
  },
  {
    title: "RERA Explained: A Buyer's 5-Point Checklist",
    excerpt: "Don't sign before you tick these off. A field-tested guide.",
    image: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=900&auto=format&fit=crop",
    tag: "Legal",
    date: "Apr 30, 2026",
  },
];

export default function BlogPage() {
  return (
    <PageShell
      eyebrow="InfyNest Blog"
      title={<>Insights for the <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-400 to-white">Indian buyer</span></>}
      subtitle="Market analysis, AI deep-dives, RERA tips and city spotlights — every week."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {POSTS.map((p) => (
          <article key={p.title} className="card overflow-hidden hover:shadow-premium hover:-translate-y-1">
            <div className="relative aspect-[16/10]">
              <Image src={p.image} alt={p.title} fill sizes="33vw" className="object-cover" />
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 text-xs text-navy-500 mb-2">
                <span className="chip text-brand-700 bg-brand-50 border-brand-200 dark:bg-brand-900/20 dark:text-brand-300">{p.tag}</span>
                <span>{p.date}</span>
              </div>
              <h3 className="font-display font-bold text-lg leading-snug">{p.title}</h3>
              <p className="mt-2 text-sm text-navy-600 dark:text-navy-300">{p.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  );
}

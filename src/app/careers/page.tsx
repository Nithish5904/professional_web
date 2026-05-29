import { PageShell } from "@/components/marketing/page-shell";

export const metadata = { title: "Careers at InfyNest" };

const ROLES = [
  { title: "Senior Backend Engineer", location: "Hyderabad / Remote", type: "Full-time" },
  { title: "Product Designer", location: "Bangalore", type: "Full-time" },
  { title: "Data Scientist (Real Estate AI)", location: "Hyderabad", type: "Full-time" },
  { title: "City Operations Manager", location: "Pune", type: "Full-time" },
  { title: "Content Marketing Manager", location: "Remote", type: "Full-time" },
];

export default function CareersPage() {
  return (
    <PageShell
      eyebrow="Careers"
      title={<>Build the future of <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-400 to-white">Indian real estate</span></>}
      subtitle="Join a fast-moving, AI-first team transforming how India buys and rents homes."
    >
      <div className="grid gap-3">
        {ROLES.map((r) => (
          <div key={r.title} className="card p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 hover:shadow-premium hover:-translate-y-0.5">
            <div>
              <h3 className="font-display font-bold">{r.title}</h3>
              <p className="text-sm text-navy-500">{r.location} · {r.type}</p>
            </div>
            <button className="btn-primary text-sm py-2 px-4">Apply Now</button>
          </div>
        ))}
      </div>
    </PageShell>
  );
}

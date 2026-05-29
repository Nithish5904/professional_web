"use client";

import { PageShell } from "@/components/marketing/page-shell";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <PageShell
      eyebrow="Get in touch"
      title={<>Talk to a <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-400 to-white">property expert</span></>}
      subtitle="Our team responds in under 30 minutes during business hours."
    >
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card p-6 space-y-4">
          <h3 className="font-display font-bold text-lg">Send us a message</h3>
          <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-3">
              <input className="input" placeholder="Your name" required />
              <input className="input" placeholder="Phone" required type="tel" />
            </div>
            <input className="input" placeholder="Email" type="email" required />
            <textarea className="input min-h-[120px]" placeholder="How can we help?" />
            <button type="submit" className="btn-primary w-full">Send Message</button>
          </form>
        </div>
        <div className="space-y-4">
          <Card icon={MapPin} title="Office" body="InfyNest Tower, HITEC City, Hyderabad 500081" />
          <Card icon={Phone} title="Phone" body="+91 1800-123-INFY (Toll-free, 9 AM – 9 PM IST)" />
          <Card icon={Mail} title="Email" body="hello@infynest.in" />
        </div>
      </div>
    </PageShell>
  );
}

function Card({ icon: Icon, title, body }: { icon: React.ComponentType<{ className?: string }>; title: string; body: string }) {
  return (
    <div className="card p-5 flex items-start gap-3">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-900/30">
        <Icon className="h-4.5 w-4.5" />
      </span>
      <div>
        <h4 className="font-display font-bold">{title}</h4>
        <p className="text-sm text-navy-600 dark:text-navy-300">{body}</p>
      </div>
    </div>
  );
}

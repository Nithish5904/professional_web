"use client";

import { useState } from "react";
import { X, CheckCircle2 } from "lucide-react";

export function ContactModal({
  open,
  onClose,
  type,
  propertyName,
}: {
  open: boolean;
  onClose: () => void;
  type: "agent" | "visit";
  propertyName: string;
}) {
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const title =
    type === "agent" ? "Contact Agent" : "Schedule a Site Visit";
  const sub =
    type === "agent"
      ? "Our property expert will reach out within 30 minutes."
      : "Pick a time that works for you, we'll arrange a guided tour.";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-navy-900/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md card p-6 animate-fade-in-up">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 btn-ghost p-2"
          aria-label="Close"
        >
          <X className="h-4.5 w-4.5" />
        </button>

        {submitted ? (
          <div className="text-center py-6">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent-100 text-accent-600 mb-4">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h3 className="font-display text-xl font-bold">Request Received!</h3>
            <p className="mt-1.5 text-sm text-navy-600 dark:text-navy-400">
              We&apos;ll get back to you about <strong>{propertyName}</strong> shortly.
            </p>
            <button onClick={onClose} className="btn-primary mt-5 w-full">
              Done
            </button>
          </div>
        ) : (
          <>
            <h3 className="font-display text-xl font-bold">{title}</h3>
            <p className="mt-1 text-sm text-navy-600 dark:text-navy-400">{sub}</p>
            <p className="mt-1 text-xs text-brand-600">{propertyName}</p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="mt-5 space-y-3"
            >
              <div>
                <label className="label">Full Name</label>
                <input required className="input" placeholder="Your name" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">Mobile</label>
                  <input
                    required
                    type="tel"
                    pattern="[0-9]{10}"
                    className="input"
                    placeholder="10 digit"
                  />
                </div>
                <div>
                  <label className="label">Email</label>
                  <input required type="email" className="input" placeholder="email@…" />
                </div>
              </div>
              {type === "visit" && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="label">Date</label>
                    <input required type="date" className="input" />
                  </div>
                  <div>
                    <label className="label">Time</label>
                    <select className="input">
                      <option>10:00 AM</option>
                      <option>12:00 PM</option>
                      <option>2:00 PM</option>
                      <option>4:00 PM</option>
                      <option>6:00 PM</option>
                    </select>
                  </div>
                </div>
              )}
              <div>
                <label className="label">Message</label>
                <textarea className="input min-h-[80px]" placeholder="I'm interested in…" />
              </div>
              <button type="submit" className="btn-primary w-full">
                {type === "agent" ? "Send Enquiry" : "Schedule Visit"}
              </button>
              <p className="text-[11px] text-navy-500 text-center">
                By submitting, you agree to our Terms & Privacy Policy.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

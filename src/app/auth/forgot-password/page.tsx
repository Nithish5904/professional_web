"use client";

import Link from "next/link";
import { useState } from "react";
import { Mail, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="space-y-6">
      <Link
        href="/auth/login"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-600 dark:text-navy-300 hover:text-brand-600"
      >
        <ArrowLeft className="h-4 w-4" /> Back to login
      </Link>

      {sent ? (
        <div className="text-center py-8">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent-100 text-accent-600 mb-4">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h1 className="heading text-2xl">Check your email</h1>
          <p className="mt-1.5 text-sm text-navy-600 dark:text-navy-400">
            We&apos;ve sent a password reset link. It expires in 30 minutes.
          </p>
          <Link href="/auth/login" className="btn-primary mt-6 inline-flex">
            Back to Login
          </Link>
        </div>
      ) : (
        <>
          <div>
            <h1 className="heading text-3xl">
              Forgot <span className="gradient-text">password</span>?
            </h1>
            <p className="mt-1.5 text-sm text-navy-600 dark:text-navy-400">
              Enter your email and we&apos;ll send a reset link.
            </p>
          </div>

          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <div>
              <label className="label">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-400" />
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="input pl-9"
                />
              </div>
            </div>
            <button type="submit" className="btn-primary w-full">
              Send Reset Link
            </button>
          </form>
        </>
      )}
    </div>
  );
}

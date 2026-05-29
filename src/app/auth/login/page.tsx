"use client";

import Link from "next/link";
import { useState } from "react";
import { Mail, Phone, Lock, Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const [mode, setMode] = useState<"email" | "otp">("email");
  const [showPwd, setShowPwd] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="heading text-3xl">
          Welcome <span className="gradient-text">back</span>
        </h1>
        <p className="mt-1.5 text-sm text-navy-600 dark:text-navy-400">
          Login to access your saved properties and AI recommendations.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-navy-100 dark:bg-navy-800">
        <button
          type="button"
          onClick={() => setMode("email")}
          className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
            mode === "email"
              ? "bg-white text-brand-700 shadow-soft dark:bg-navy-900 dark:text-brand-300"
              : "text-navy-600 dark:text-navy-300"
          }`}
        >
          <Mail className="inline h-4 w-4 mr-1.5" />
          Email
        </button>
        <button
          type="button"
          onClick={() => setMode("otp")}
          className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
            mode === "otp"
              ? "bg-white text-brand-700 shadow-soft dark:bg-navy-900 dark:text-brand-300"
              : "text-navy-600 dark:text-navy-300"
          }`}
        >
          <Phone className="inline h-4 w-4 mr-1.5" />
          Mobile OTP
        </button>
      </div>

      {mode === "email" ? (
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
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
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="label !mb-0">Password</label>
              <Link
                href="/auth/forgot-password"
                className="text-xs font-semibold text-brand-600 hover:text-brand-700"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-400" />
              <input
                type={showPwd ? "text" : "password"}
                required
                placeholder="••••••••"
                className="input pl-9 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPwd((v) => !v)}
                className="absolute right-2 top-1/2 -translate-y-1/2 grid h-7 w-7 place-items-center text-navy-500 hover:text-navy-900"
                aria-label="Toggle password"
              >
                {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm text-navy-700 dark:text-navy-300">
            <input type="checkbox" className="h-4 w-4 accent-brand-600" /> Remember me
            for 30 days
          </label>
          <button type="submit" className="btn-primary w-full">
            Login to InfyNest
          </button>
        </form>
      ) : (
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="label">Mobile Number</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-navy-700 dark:text-navy-200">
                +91
              </span>
              <input
                type="tel"
                required
                pattern="[0-9]{10}"
                placeholder="10-digit mobile"
                className="input pl-12"
              />
            </div>
          </div>
          {otpSent && (
            <div>
              <label className="label">Enter OTP</label>
              <div className="grid grid-cols-6 gap-2">
                {Array.from({ length: 6 }).map((_, i) => (
                  <input
                    key={i}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    className="input text-center font-bold text-lg"
                  />
                ))}
              </div>
              <p className="mt-2 text-xs text-navy-500">
                Didn&apos;t receive? <button type="button" className="text-brand-600 font-semibold">Resend in 30s</button>
              </p>
            </div>
          )}
          <button
            type="submit"
            onClick={() => setOtpSent(true)}
            className="btn-primary w-full"
          >
            {otpSent ? "Verify & Login" : "Send OTP"}
          </button>
        </form>
      )}

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-navy-200 dark:border-white/10" />
        </div>
        <div className="relative flex justify-center text-xs uppercase tracking-wider">
          <span className="bg-white dark:bg-navy-950 px-3 text-navy-500">
            or continue with
          </span>
        </div>
      </div>

      <button
        type="button"
        className="btn-secondary w-full"
      >
        <GoogleIcon /> Continue with Google
      </button>

      <p className="text-center text-sm text-navy-600 dark:text-navy-400">
        New to InfyNest?{" "}
        <Link href="/auth/signup" className="font-semibold text-brand-600 hover:text-brand-700">
          Create an account
        </Link>
      </p>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}

"use client";

import { useMemo, useState } from "react";
import { computeEMI, formatINR, formatINRFull } from "@/lib/utils";
import { Calculator, IndianRupee } from "lucide-react";

export function EMICalculator({ propertyPrice }: { propertyPrice: number }) {
  const [loan, setLoan] = useState(Math.round(propertyPrice * 0.8));
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);

  const emi = useMemo(() => computeEMI(loan, rate, years), [loan, rate, years]);
  const totalPayment = emi * years * 12;
  const totalInterest = totalPayment - loan;

  const monthlyIncome = Math.round((emi / 0.5) / 1000) * 1000; // 50% FOIR

  return (
    <div className="card p-6">
      <div className="flex items-center gap-2.5 mb-5">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-900/30">
          <Calculator className="h-4.5 w-4.5" />
        </span>
        <div>
          <h3 className="font-display font-bold text-lg">EMI Calculator</h3>
          <p className="text-xs text-navy-500 dark:text-navy-400">
            Estimate your monthly home loan payment
          </p>
        </div>
      </div>

      <div className="space-y-5">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="label !mb-0">Loan Amount</label>
            <span className="text-sm font-bold text-brand-600">
              {formatINR(loan)}
            </span>
          </div>
          <input
            type="range"
            min={500000}
            max={Math.max(propertyPrice, 1_00_00_000)}
            step={100000}
            value={loan}
            onChange={(e) => setLoan(Number(e.target.value))}
            className="w-full accent-brand-600"
          />
          <div className="flex justify-between text-[11px] text-navy-500 mt-1">
            <span>₹5 L</span>
            <span>{formatINR(propertyPrice)}</span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="label !mb-0">Interest Rate</label>
            <span className="text-sm font-bold text-brand-600">{rate}% p.a.</span>
          </div>
          <input
            type="range"
            min={6}
            max={12}
            step={0.05}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="w-full accent-brand-600"
          />
          <div className="flex justify-between text-[11px] text-navy-500 mt-1">
            <span>6%</span>
            <span>12%</span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="label !mb-0">Tenure</label>
            <span className="text-sm font-bold text-brand-600">{years} years</span>
          </div>
          <input
            type="range"
            min={5}
            max={30}
            step={1}
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className="w-full accent-brand-600"
          />
          <div className="flex justify-between text-[11px] text-navy-500 mt-1">
            <span>5y</span>
            <span>30y</span>
          </div>
        </div>

        <div className="rounded-xl bg-gradient-to-br from-brand-50 to-accent-50 dark:from-brand-900/30 dark:to-accent-900/20 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-navy-600 dark:text-navy-300">
              Monthly EMI
            </span>
            <span className="font-display text-2xl font-bold text-navy-900 dark:text-white">
              <IndianRupee className="inline h-5 w-5" />
              {emi.toLocaleString("en-IN")}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-navy-200 dark:border-white/10">
            <div>
              <div className="text-[11px] uppercase tracking-wider text-navy-500">
                Total Interest
              </div>
              <div className="text-sm font-semibold">{formatINR(totalInterest)}</div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-navy-500">
                Total Payment
              </div>
              <div className="text-sm font-semibold">{formatINR(totalPayment)}</div>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-accent-200 bg-accent-50/60 dark:border-accent-900/40 dark:bg-accent-900/10 p-4">
          <div className="text-xs font-semibold text-accent-700 dark:text-accent-400 uppercase tracking-wider">
            Loan Eligibility
          </div>
          <div className="mt-1.5 text-sm text-navy-700 dark:text-navy-300">
            Required monthly income (50% FOIR):{" "}
            <strong className="text-navy-900 dark:text-white">
              {formatINRFull(monthlyIncome)}
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
}

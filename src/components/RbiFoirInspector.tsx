import React from 'react';
import { ShieldCheck, AlertTriangle } from 'lucide-react';
import type { JlgMember, RbiFoirAssessment } from '../engine/types';
import { formatInr } from '../engine/jlgEngine';

interface RbiFoirInspectorProps {
  member: JlgMember;
  annualIncomeInr: number;
  externalEmiInr: number;
  onIncomeChange: (val: number) => void;
  onExternalEmiChange: (val: number) => void;
  assessment: RbiFoirAssessment;
}

export const RbiFoirInspector: React.FC<RbiFoirInspectorProps> = ({
  member,
  annualIncomeInr,
  externalEmiInr,
  onIncomeChange,
  onExternalEmiChange,
  assessment,
}) => {
  return (
    <section className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-[#888888]">
          RBI 50% FOIR Compliance — {member.name}
        </h2>
        <span className="font-mono text-[11px] text-neutral-500 dark:text-[#888888]">
          Master Dir. 2022
        </span>
      </div>

      <div
        className={`rounded-md border p-3.5 flex items-start gap-2.5 text-xs ${
          assessment.isRbiCompliant
            ? 'border-emerald-500/35 bg-emerald-500/[0.06] text-emerald-700 dark:text-emerald-300'
            : 'border-rose-500/35 bg-rose-500/[0.06] text-rose-700 dark:text-rose-300'
        }`}
      >
        {assessment.isRbiCompliant ? (
          <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5" />
        ) : (
          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
        )}
        <div>
          <div className="font-semibold">
            {assessment.isRbiCompliant
              ? 'RBI Microfinance Eligible (FOIR ≤ 50% & Income ≤ ₹3L)'
              : 'RBI Eligibility Breach — Top-Up Blocked'}
          </div>
          <div className="mt-0.5 font-mono text-[11px] opacity-85">
            FOIR: {assessment.foirPct}% · Headroom: {formatInr(assessment.maxAdditionalMonthlyEmiInr)}/mo
          </div>
        </div>
      </div>

      <div className="space-y-3.5">
        <div className="rounded-md border border-black/[0.06] dark:border-white/[0.06] bg-white dark:bg-black p-3">
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-neutral-600 dark:text-[#888888]">
              Annual Household Income
            </span>
            <span className="font-mono tabular-nums font-semibold text-neutral-900 dark:text-white">
              {formatInr(annualIncomeInr)}/yr
            </span>
          </div>
          <input
            type="range"
            min={120000}
            max={360000}
            step={6000}
            value={annualIncomeInr}
            onChange={(e) => onIncomeChange(Number(e.target.value))}
            aria-label="Annual household income"
            className="w-full h-1.5 rounded-lg bg-neutral-200 dark:bg-neutral-800 appearance-none cursor-pointer accent-[#0070F3]"
          />
          <div className="mt-1 flex justify-between text-[10px] font-mono text-neutral-400">
            <span>₹1.2L</span>
            <span>RBI Cap: ₹3.0L</span>
            <span>₹3.6L</span>
          </div>
        </div>

        <div className="rounded-md border border-black/[0.06] dark:border-white/[0.06] bg-white dark:bg-black p-3">
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-neutral-600 dark:text-[#888888]">
              Other MFI / SHG Monthly EMIs
            </span>
            <span className="font-mono tabular-nums font-semibold text-neutral-900 dark:text-white">
              {formatInr(externalEmiInr)}/mo
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={12000}
            step={200}
            value={externalEmiInr}
            onChange={(e) => onExternalEmiChange(Number(e.target.value))}
            aria-label="External MFI monthly EMI"
            className="w-full h-1.5 rounded-lg bg-neutral-200 dark:bg-neutral-800 appearance-none cursor-pointer accent-[#0070F3]"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="rounded-md border border-black/[0.06] dark:border-white/[0.06] bg-white dark:bg-black p-2.5">
          <div className="text-[10px] font-mono text-neutral-500 dark:text-[#888888]">
            Monthly Income
          </div>
          <div className="mt-1 text-xs font-mono font-semibold text-neutral-900 dark:text-white tabular-nums">
            {formatInr(assessment.monthlyHouseholdIncomeInr)}
          </div>
        </div>
        <div className="rounded-md border border-black/[0.06] dark:border-white/[0.06] bg-white dark:bg-black p-2.5">
          <div className="text-[10px] font-mono text-neutral-500 dark:text-[#888888]">
            Total Debt EMI
          </div>
          <div className="mt-1 text-xs font-mono font-semibold text-neutral-900 dark:text-white tabular-nums">
            {formatInr(assessment.totalMonthlyDebtOutflowInr)}
          </div>
        </div>
        <div className="rounded-md border border-black/[0.06] dark:border-white/[0.06] bg-white dark:bg-black p-2.5">
          <div className="text-[10px] font-mono text-neutral-500 dark:text-[#888888]">
            FOIR Ratio
          </div>
          <div
            className={`mt-1 text-xs font-mono font-semibold tabular-nums ${
              assessment.foirEligible ? 'text-emerald-500' : 'text-rose-500'
            }`}
          >
            {assessment.foirPct}%
          </div>
        </div>
      </div>
    </section>
  );
};

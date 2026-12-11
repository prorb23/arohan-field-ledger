import React from 'react';
import type { CenterCollectionSummary } from '../engine/types';
import { formatInr } from '../engine/jlgEngine';

interface CenterKpiStripProps {
  summary: CenterCollectionSummary;
}

export const CenterKpiStrip: React.FC<CenterKpiStripProps> = ({ summary }) => {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <div className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-4 hover:border-black/20 dark:hover:border-white/20 transition-colors">
        <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-[#888888]">
          Center Collection Rate
        </div>
        <div className="mt-1.5 text-2xl font-semibold font-mono tabular-nums text-emerald-600 dark:text-emerald-400">
          {summary.collectionRatePct}%
        </div>
        <div className="mt-1 text-xs text-neutral-500 dark:text-[#888888] tabular-nums">
          {formatInr(summary.collectedInr)} / {formatInr(summary.totalDueInr)} due
        </div>
      </div>

      <div className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-4 hover:border-black/20 dark:hover:border-white/20 transition-colors">
        <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-[#888888]">
          Digital UPI Adoption
        </div>
        <div className="mt-1.5 text-2xl font-semibold font-mono tabular-nums text-[#0070F3]">
          {summary.upiSharePct}%
        </div>
        <div className="mt-1 text-xs text-neutral-500 dark:text-[#888888] tabular-nums">
          UPI: {formatInr(summary.upiCollectedInr)} · Cash: {formatInr(summary.cashCollectedInr)}
        </div>
      </div>

      <div className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-4 hover:border-black/20 dark:hover:border-white/20 transition-colors">
        <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-[#888888]">
          Pending / Uncollected
        </div>
        <div className="mt-1.5 text-2xl font-semibold font-mono tabular-nums text-neutral-900 dark:text-white">
          {formatInr(summary.pendingInr)}
        </div>
        <div className="mt-1 text-xs text-neutral-500 dark:text-[#888888]">
          Mark collected below in real time
        </div>
      </div>

      <div
        className={`rounded-lg border p-4 transition-colors ${
          summary.par0Count > 0
            ? 'border-amber-500/40 bg-amber-500/[0.06] text-amber-700 dark:text-amber-300'
            : 'border-emerald-500/35 bg-emerald-500/[0.05] text-emerald-700 dark:text-emerald-300'
        }`}
      >
        <div className="text-[11px] font-mono uppercase tracking-wider opacity-80">
          PAR-0 (Deferred)
        </div>
        <div className="mt-1.5 text-2xl font-semibold font-mono tabular-nums">
          {summary.par0Count} member(s)
        </div>
        <div className="mt-1 text-xs opacity-85">
          {summary.par0Count === 0
            ? '100% on-time center repayment'
            : 'JLG peer guarantee follow-up'}
        </div>
      </div>
    </section>
  );
};

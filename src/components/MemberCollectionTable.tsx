import React from 'react';
import type { JlgMember, PaymentStatus } from '../engine/types';
import { formatInr } from '../engine/jlgEngine';

interface MemberCollectionTableProps {
  members: JlgMember[];
  statusOverrides: Record<string, PaymentStatus>;
  selectedMemberId: string;
  onSelectMember: (id: string) => void;
  onUpdateStatus: (memberId: string, status: PaymentStatus) => void;
}

export const MemberCollectionTable: React.FC<MemberCollectionTableProps> = ({
  members,
  statusOverrides,
  selectedMemberId,
  onSelectMember,
  onUpdateStatus,
}) => {
  return (
    <section className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-5 space-y-3.5">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-[#888888]">
          JLG Center Repayment Sheet
        </h2>
        <span className="text-[11px] font-mono text-neutral-500 dark:text-[#888888]">
          Click member to inspect RBI FOIR
        </span>
      </div>

      <div className="space-y-2.5">
        {members.map((m) => {
          const status = statusOverrides[m.id] ?? m.initialStatus;
          const isSelected = m.id === selectedMemberId;

          return (
            <div
              key={m.id}
              onClick={() => onSelectMember(m.id)}
              className={`cursor-pointer rounded-md border p-3.5 transition-colors flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 ${
                isSelected
                  ? 'border-[#0070F3]/50 bg-[#0070F3]/[0.06]'
                  : 'border-black/[0.06] dark:border-white/[0.06] bg-white dark:bg-black hover:border-black/20 dark:hover:border-white/20'
              }`}
            >
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white">
                    {m.name}
                  </span>
                  <span className="rounded border border-black/[0.08] dark:border-white/[0.1] px-1.5 py-0.5 text-[10px] font-mono text-neutral-500 dark:text-[#888888]">
                    Cycle {m.loanCycle} · {m.trade}
                  </span>
                </div>
                <div className="mt-1 font-mono text-[11px] text-neutral-500 dark:text-[#888888] tabular-nums">
                  Due: <strong className="text-neutral-900 dark:text-white">{formatInr(m.dueInstallmentInr)}</strong> · O/S{' '}
                  {formatInr(m.principalOutstandingInr)}
                </div>
              </div>

              <div
                className="flex items-center gap-1.5 shrink-0"
                onClick={(e) => e.stopPropagation()}
              >
                {(
                  [
                    { val: 'collected_upi', label: 'UPI' },
                    { val: 'collected_cash', label: 'Cash' },
                    { val: 'deferred', label: 'Defer' },
                  ] as const
                ).map((opt) => {
                  const active = status === opt.val;
                  return (
                    <button
                      key={opt.val}
                      type="button"
                      onClick={() => onUpdateStatus(m.id, opt.val)}
                      className={`rounded px-2.5 py-1 text-[11px] font-mono font-medium border transition-colors ${
                        active
                          ? opt.val === 'deferred'
                            ? 'border-amber-500/50 bg-amber-500/20 text-amber-700 dark:text-amber-300'
                            : 'border-emerald-500/50 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                          : 'border-black/[0.08] dark:border-white/[0.1] bg-neutral-50 dark:bg-[#111111] text-neutral-600 dark:text-[#888888] hover:text-black dark:hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

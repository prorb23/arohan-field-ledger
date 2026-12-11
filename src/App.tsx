import { useEffect, useMemo, useState } from 'react';
import { JLG_CENTERS } from './data/jlgCenters';
import { evaluateCenterCollection, evaluateRbiFoir } from './engine/jlgEngine';
import type { CenterId, PaymentStatus } from './engine/types';
import { FieldLedgerHeader } from './components/FieldLedgerHeader';
import { CenterKpiStrip } from './components/CenterKpiStrip';
import { MemberCollectionTable } from './components/MemberCollectionTable';
import { RbiFoirInspector } from './components/RbiFoirInspector';

export function App() {
  const [isDark, setIsDark] = useState<boolean>(true);
  const [selectedCenterId, setSelectedCenterId] = useState<CenterId>(
    JLG_CENTERS[0].id
  );
  const [statusOverrides, setStatusOverrides] = useState<
    Record<string, PaymentStatus>
  >({});

  const center = useMemo(
    () =>
      JLG_CENTERS.find((c) => c.id === selectedCenterId) ?? JLG_CENTERS[0],
    [selectedCenterId]
  );

  const [selectedMemberId, setSelectedMemberId] = useState<string>(
    center.members[0].id
  );
  const [incomeByMember, setIncomeByMember] = useState<Record<string, number>>(
    {}
  );
  const [extEmiByMember, setExtEmiByMember] = useState<Record<string, number>>(
    {}
  );

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [isDark]);

  const activeMember = useMemo(
    () =>
      center.members.find((m) => m.id === selectedMemberId) ?? center.members[0],
    [center, selectedMemberId]
  );

  const handleSelectCenter = (id: CenterId) => {
    setSelectedCenterId(id);
    const next = JLG_CENTERS.find((c) => c.id === id) ?? JLG_CENTERS[0];
    setSelectedMemberId(next.members[0].id);
  };

  const summary = useMemo(
    () => evaluateCenterCollection(center, statusOverrides),
    [center, statusOverrides]
  );

  const annualIncomeInr =
    incomeByMember[activeMember.id] ?? activeMember.annualHouseholdIncomeInr;
  const externalEmiInr =
    extEmiByMember[activeMember.id] ?? activeMember.externalMfiMonthlyEmiInr;

  const foirAssessment = useMemo(
    () => evaluateRbiFoir(activeMember, annualIncomeInr, externalEmiInr),
    [activeMember, annualIncomeInr, externalEmiInr]
  );

  return (
    <div className="min-h-screen bg-white text-neutral-900 dark:bg-black dark:text-[#EDEDED] flex flex-col transition-colors duration-150">
      <FieldLedgerHeader
        centers={JLG_CENTERS}
        selectedCenterId={center.id}
        onSelectCenter={handleSelectCenter}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
      />

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5 flex-1">
        <div className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <div className="text-[11px] font-mono text-neutral-500 dark:text-[#888888]">
              {center.centerCode} · {center.branchName} · {center.fieldOfficer}
            </div>
            <h1 className="mt-0.5 text-base sm:text-lg font-semibold tracking-tight text-neutral-900 dark:text-white">
              {center.title}
            </h1>
          </div>
        </div>

        <CenterKpiStrip summary={summary} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7">
            <MemberCollectionTable
              members={center.members}
              statusOverrides={statusOverrides}
              selectedMemberId={activeMember.id}
              onSelectMember={setSelectedMemberId}
              onUpdateStatus={(memberId, status) =>
                setStatusOverrides((prev) => ({ ...prev, [memberId]: status }))
              }
            />
          </div>
          <div className="lg:col-span-5">
            <RbiFoirInspector
              member={activeMember}
              annualIncomeInr={annualIncomeInr}
              externalEmiInr={externalEmiInr}
              onIncomeChange={(val) =>
                setIncomeByMember((prev) => ({
                  ...prev,
                  [activeMember.id]: val,
                }))
              }
              onExternalEmiChange={(val) =>
                setExtEmiByMember((prev) => ({
                  ...prev,
                  [activeMember.id]: val,
                }))
              }
              assessment={foirAssessment}
            />
          </div>
        </div>
      </main>

      <footer className="border-t border-black/[0.08] dark:border-white/[0.08] py-4 text-center text-xs text-neutral-500 dark:text-[#666666]">
        Arohan FieldLedger · JLG Microfinance &amp; RBI FOIR Compliance Studio built for{' '}
        <a
          href="https://www.arohan.in"
          target="_blank"
          rel="noreferrer"
          className="text-neutral-900 dark:text-[#EDEDED] hover:underline"
        >
          Arohan Financial
        </a>
      </footer>
    </div>
  );
}

export default App;

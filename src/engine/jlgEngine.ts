import type {
  CenterCollectionSummary,
  JlgCenter,
  JlgMember,
  PaymentStatus,
  RbiFoirAssessment,
} from './types';

const RBI_MAX_ANNUAL_INCOME_INR = 300000;
const RBI_MAX_FOIR_PCT = 50;

/**
 * Evaluates live JLG center collection rate, UPI digital adoption %,
 * and PAR-0 (Portfolio-at-Risk) count.
 */
export function evaluateCenterCollection(
  center: JlgCenter,
  statusOverrides: Record<string, PaymentStatus>
): CenterCollectionSummary {
  let totalDueInr = 0;
  let collectedInr = 0;
  let upiCollectedInr = 0;
  let cashCollectedInr = 0;
  let par0Count = 0;

  for (const m of center.members) {
    const status = statusOverrides[m.id] ?? m.initialStatus;
    totalDueInr += m.dueInstallmentInr;

    if (status === 'collected_upi') {
      collectedInr += m.dueInstallmentInr;
      upiCollectedInr += m.dueInstallmentInr;
    } else if (status === 'collected_cash') {
      collectedInr += m.dueInstallmentInr;
      cashCollectedInr += m.dueInstallmentInr;
    } else if (status === 'deferred') {
      par0Count += 1;
    }
  }

  const pendingInr = Math.max(0, totalDueInr - collectedInr);
  const collectionRatePct =
    totalDueInr > 0 ? Math.round((collectedInr / totalDueInr) * 100) : 100;
  const upiSharePct =
    collectedInr > 0 ? Math.round((upiCollectedInr / collectedInr) * 100) : 0;

  return {
    totalDueInr,
    collectedInr,
    upiCollectedInr,
    cashCollectedInr,
    pendingInr,
    collectionRatePct,
    upiSharePct,
    par0Count,
  };
}

/**
 * Checks RBI Master Direction (Microfinance Loans) 2022 eligibility:
 * 1. Annual household income <= ₹3,00,000
 * 2. Total monthly debt obligations <= 50% of monthly household income
 */
export function evaluateRbiFoir(
  member: JlgMember,
  annualHouseholdIncomeInr: number,
  externalMfiMonthlyEmiInr: number
): RbiFoirAssessment {
  const monthlyHouseholdIncomeInr = Math.round(annualHouseholdIncomeInr / 12);
  // Bi-weekly installment * 2 = approximate monthly Arohan EMI
  const arohanMonthlyEmiInr = member.dueInstallmentInr * 2;
  const totalMonthlyDebtOutflowInr =
    arohanMonthlyEmiInr + externalMfiMonthlyEmiInr;

  const foirPct =
    monthlyHouseholdIncomeInr > 0
      ? Math.round((totalMonthlyDebtOutflowInr / monthlyHouseholdIncomeInr) * 100)
      : 100;

  const incomeEligible = annualHouseholdIncomeInr <= RBI_MAX_ANNUAL_INCOME_INR;
  const foirEligible = foirPct <= RBI_MAX_FOIR_PCT;
  const isRbiCompliant = incomeEligible && foirEligible;

  const maxAllowedDebt = Math.floor(monthlyHouseholdIncomeInr * 0.5);
  const maxAdditionalMonthlyEmiInr = Math.max(
    0,
    maxAllowedDebt - totalMonthlyDebtOutflowInr
  );

  return {
    monthlyHouseholdIncomeInr,
    arohanMonthlyEmiInr,
    totalMonthlyDebtOutflowInr,
    foirPct,
    incomeEligible,
    foirEligible,
    isRbiCompliant,
    maxAdditionalMonthlyEmiInr,
  };
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

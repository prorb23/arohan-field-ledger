export type CenterId = 'howrah-tailoring' | 'nadia-dairy' | 'burdwan-agri';

export type PaymentStatus = 'collected_upi' | 'collected_cash' | 'pending' | 'deferred';

export interface JlgMember {
  id: string;
  name: string;
  trade: string;
  loanCycle: number;
  principalOutstandingInr: number;
  dueInstallmentInr: number;
  initialStatus: PaymentStatus;
  annualHouseholdIncomeInr: number;
  externalMfiMonthlyEmiInr: number;
}

export interface JlgCenter {
  id: CenterId;
  centerCode: string;
  shortLabel: string;
  title: string;
  branchName: string;
  fieldOfficer: string;
  members: JlgMember[];
}

export interface CenterCollectionSummary {
  totalDueInr: number;
  collectedInr: number;
  upiCollectedInr: number;
  cashCollectedInr: number;
  pendingInr: number;
  collectionRatePct: number;
  upiSharePct: number;
  par0Count: number;
}

export interface RbiFoirAssessment {
  monthlyHouseholdIncomeInr: number;
  arohanMonthlyEmiInr: number;
  totalMonthlyDebtOutflowInr: number;
  foirPct: number;
  incomeEligible: boolean;
  foirEligible: boolean;
  isRbiCompliant: boolean;
  maxAdditionalMonthlyEmiInr: number;
}

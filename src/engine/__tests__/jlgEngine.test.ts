import { describe, expect, it } from 'vitest';
import { JLG_CENTERS } from '../../data/jlgCenters';
import {
  evaluateCenterCollection,
  evaluateRbiFoir,
  formatInr,
} from '../jlgEngine';

describe('jlgEngine', () => {
  const howrah = JLG_CENTERS[0];

  it('computes collection rate, UPI share, and PAR-0 accurately', () => {
    const base = evaluateCenterCollection(howrah, {});
    expect(base.par0Count).toBe(1);
    expect(base.collectionRatePct).toBeLessThan(100);

    const allPaid = evaluateCenterCollection(howrah, {
      m3: 'collected_upi',
      m5: 'collected_upi',
    });
    expect(allPaid.collectionRatePct).toBe(100);
    expect(allPaid.par0Count).toBe(0);
    expect(allPaid.upiSharePct).toBeGreaterThan(70);
  });

  it('enforces RBI <= ₹3L income cap and <= 50% FOIR limit', () => {
    const member = howrah.members[0];
    const compliant = evaluateRbiFoir(member, 240000, 2000);
    expect(compliant.isRbiCompliant).toBe(true);
    expect(compliant.foirPct).toBeLessThanOrEqual(50);

    const highDebt = evaluateRbiFoir(member, 180000, 7000);
    expect(highDebt.foirEligible).toBe(false);
    expect(highDebt.isRbiCompliant).toBe(false);

    const highIncome = evaluateRbiFoir(member, 340000, 1000);
    expect(highIncome.incomeEligible).toBe(false);
    expect(highIncome.isRbiCompliant).toBe(false);
  });

  it('formats INR cleanly', () => {
    expect(formatInr(228000)).toBe('₹2,28,000');
  });
});

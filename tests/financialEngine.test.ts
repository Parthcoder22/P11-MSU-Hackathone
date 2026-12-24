// =============================================================================
// Gramin Udyam Sahayak – Financial Engine Unit Tests
// Run: npx tsx tests/financialEngine.test.ts
// Uses ONLY Node's built-in node:assert/strict (zero external dependencies)
// =============================================================================

import assert from 'node:assert/strict';
import {
  BUSINESS_CATEGORIES,
  SCHEME_RULES,
  calculateFinancialPlan,
  calculateRequiredMargin,
  calculateViabilityMetrics,
  generateRepaymentSchedule,
} from '../src/utils/financialEngine.ts';

let passed = 0;

function test(name: string, fn: () => void): void {
  fn();
  passed += 1;
  console.log(`  PASS  ${name}`);
}

console.log('\nRunning Gramin Udyam Sahayak financialEngine unit tests...\n');

// ── 1. Micro Finance Boundary (Margin ₹14,000) ──────────────────────────────
test('Micro Finance boundary caps loan at ₹1,25,000 with ₹1,000 equity shortfall', () => {
  const plan = calculateFinancialPlan(14000, 'Dairy & Livestock');

  assert.equal(plan.userContribution, 14000);
  assert.equal(plan.totalProjectSize, 140000);
  assert.equal(plan.rawLoanAmount, 126000);
  assert.equal(plan.maxLoanEligibility, 125000);
  assert.equal(plan.effectiveContribution, 15000);
  assert.equal(plan.equityShortfall, 1000);
  assert.equal(plan.schemeCode, 'MICRO_FINANCE');
  assert.equal(plan.interestRate, 6.5);
  assert.equal(plan.tenureMonths, 36);
  assert.equal(plan.gracePeriodMonths, 3);
  assert.equal(plan.totalQuarters, 12);
  assert.equal(plan.graceQuarters, 1);
  assert.equal(plan.repaymentQuarters, 11);
  assert.equal(plan.schemeExceeded, false);
});

// ── 2. Small Micro Finance Unit (Margin ₹5,000) ─────────────────────────────
test('Small Micro Finance unit gives ₹50,000 project, ₹45,000 loan, zero shortfall', () => {
  const plan = calculateFinancialPlan(5000, 'Tailoring & Garments');

  assert.equal(plan.userContribution, 5000);
  assert.equal(plan.totalProjectSize, 50000);
  assert.equal(plan.maxLoanEligibility, 45000);
  assert.equal(plan.effectiveContribution, 5000);
  assert.equal(plan.equityShortfall, 0);
  assert.equal(plan.schemeCode, 'MICRO_FINANCE');
  assert.equal(plan.interestRate, 6.5);
  assert.equal(plan.tenureMonths, 36);
  assert.equal(plan.gracePeriodMonths, 3);
  assert.equal(plan.totalQuarters, 12);
  assert.equal(plan.schemeExceeded, false);
});

// ── 3. P11 Term Loan Exact Example (Margin ₹1,00,000) ───────────────────────
test('P11 Term Loan example gives ₹10,00,000 project, ₹9,00,000 loan, 28 quarters', () => {
  const plan = calculateFinancialPlan(100000, 'Agro-Processing');

  assert.equal(plan.userContribution, 100000);
  assert.equal(plan.totalProjectSize, 1000000);
  assert.equal(plan.maxLoanEligibility, 900000);
  assert.equal(plan.effectiveContribution, 100000);
  assert.equal(plan.equityShortfall, 0);
  assert.equal(plan.schemeCode, 'TERM_LOAN');
  assert.equal(plan.interestRate, 8.0);
  assert.equal(plan.tenureMonths, 84);
  assert.equal(plan.gracePeriodMonths, 6);
  assert.equal(plan.totalQuarters, 28);
  assert.equal(plan.graceQuarters, 2);
  assert.equal(plan.repaymentQuarters, 26);
  assert.equal(plan.schemeExceeded, false);
});

// ── 4. Upper Boundary Exceeding ₹50L (Margin ₹6,00,000) ─────────────────────
test('Upper boundary exceeding ₹50L caps loan at ₹45,00,000 and flags schemeExceeded', () => {
  const plan = calculateFinancialPlan(600000, 'Grocery & Retail');

  assert.equal(plan.userContribution, 600000);
  assert.equal(plan.totalProjectSize, 6000000);
  assert.equal(plan.maxLoanEligibility, 4500000);
  assert.equal(plan.schemeExceeded, true);
  assert.equal(plan.effectiveContribution, 1500000);
  assert.equal(plan.equityShortfall, 900000);
  assert.equal(plan.schemeCode, 'TERM_LOAN');
  assert.equal(plan.interestRate, SCHEME_RULES.TERM_LOAN.interestRate);
  assert.equal(plan.tenureMonths, SCHEME_RULES.TERM_LOAN.tenureMonths);
});

// ── 5. Reverse Calculator ───────────────────────────────────────────────────
test('calculateRequiredMargin matches exact P11 tiers and caps', () => {
  assert.equal(calculateRequiredMargin(140000), 15000);
  assert.equal(calculateRequiredMargin(1000000), 100000);
  assert.equal(calculateRequiredMargin(6000000), 1500000);
  assert.equal(calculateRequiredMargin(0), 0);
  assert.equal(calculateRequiredMargin(-50000), 0);
});

// ── 6. Amortization Schedule Integrity ──────────────────────────────────────
test('Amortization schedule closes balance to 0 with valid moratorium and aligned EMI', () => {
  const testMargins = [5000, 14000, 100000, 600000];

  for (const margin of testMargins) {
    const plan = calculateFinancialPlan(margin, 'Dairy & Livestock');
    const schedule = plan.repaymentSchedule;

    assert.equal(schedule.length, plan.totalQuarters, `schedule length for margin ${margin}`);

    const moratoriumRows = schedule.filter((entry) => entry.type === 'MORATORIUM');
    const repaymentRows = schedule.filter((entry) => entry.type === 'REPAYMENT');

    assert.equal(moratoriumRows.length, plan.graceQuarters, `moratorium count for margin ${margin}`);
    assert.equal(repaymentRows.length, plan.repaymentQuarters, `repayment count for margin ${margin}`);

    for (const row of moratoriumRows) {
      assert.equal(row.principalPaid, 0, `moratorium principalPaid must be 0 (margin ${margin}, q${row.quarter})`);
      assert.equal(row.totalPayment, row.interestPaid, `moratorium totalPayment equals interest (margin ${margin})`);
      assert.equal(row.balance, plan.maxLoanEligibility, `moratorium balance stays at principal (margin ${margin})`);
    }

    const lastRow = schedule[schedule.length - 1];
    assert.equal(lastRow.balance, 0, `final balance must be 0 for margin ${margin}`);

    const totalPrincipalPaid = schedule.reduce((sum, row) => sum + row.principalPaid, 0);
    const totalInterestPaid = schedule.reduce((sum, row) => sum + row.interestPaid, 0);

    assert.equal(totalPrincipalPaid, plan.maxLoanEligibility, `total principal paid for margin ${margin}`);
    assert.equal(totalInterestPaid, plan.totalInterestPayable, `total interest paid for margin ${margin}`);
    assert.equal(
      plan.totalRepaymentAmount,
      plan.maxLoanEligibility + plan.totalInterestPayable,
      `total repayment equals principal + interest for margin ${margin}`
    );
    assert.ok(
      Math.abs(plan.estimatedEMI * 3 - plan.quarterlyInstallment) <= 3,
      `EMI*3 should align with quarterlyInstallment within ₹3 for margin ${margin}`
    );
  }

  const zeroResult = generateRepaymentSchedule(0, 8.0, 84, 6);
  assert.equal(zeroResult.schedule.length, 0);
  assert.equal(zeroResult.quarterlyInstallment, 0);
  assert.equal(zeroResult.totalInterest, 0);
});

// ── 7. Itemized CapEx/OpEx Allocation Across All 8 Categories ───────────────
test('CapEx/OpEx allocation sums to 100% and matches totalProjectSize (±₹5) for all 8 categories', () => {
  assert.equal(BUSINESS_CATEGORIES.length, 8);

  const testMargins = [14000, 100000];
  for (const category of BUSINESS_CATEGORIES) {
    for (const margin of testMargins) {
      const plan = calculateFinancialPlan(margin, category);

      const percentSum = plan.allocationBreakdown.reduce((sum, item) => sum + item.percent, 0);
      assert.equal(percentSum, 100, `allocation percent sum for ${category} (margin ${margin})`);
      assert.equal(
        plan.capexPercent + plan.opexPercent,
        100,
        `capexPercent + opexPercent for ${category}`
      );
      assert.equal(
        plan.capexAmount + plan.opexAmount,
        plan.totalProjectSize,
        `capexAmount + opexAmount for ${category} (margin ${margin})`
      );

      const totalAllocated = plan.allocationBreakdown.reduce((sum, item) => sum + item.amount, 0);
      assert.ok(
        Math.abs(totalAllocated - plan.totalProjectSize) <= 5,
        `allocated total (${totalAllocated}) must match project (${plan.totalProjectSize}) within ±₹5 for ${category}`
      );

      const capexAllocated = plan.allocationBreakdown
        .filter((item) => item.category === 'CAPEX')
        .reduce((sum, item) => sum + item.amount, 0);
      const opexAllocated = plan.allocationBreakdown
        .filter((item) => item.category === 'OPEX')
        .reduce((sum, item) => sum + item.amount, 0);

      assert.ok(
        Math.abs(capexAllocated - plan.capexAmount) <= 5,
        `CAPEX items sum matches capexAmount within ±₹5 for ${category}`
      );
      assert.ok(
        Math.abs(opexAllocated - plan.opexAmount) <= 5,
        `OPEX items sum matches opexAmount within ±₹5 for ${category}`
      );
    }
  }
});

// ── 8. Viability & Stress Testing Monotonicity + Rating Thresholds ──────────
test('calculateViabilityMetrics obeys revenue/cost monotonicity and DSCR thresholds', () => {
  const plan = calculateFinancialPlan(100000, 'Dairy & Livestock');

  const expectedRating = (dscr: number): 'STRONG' | 'MODERATE' | 'WEAK' =>
    dscr >= 1.5 ? 'STRONG' : dscr >= 1.0 ? 'MODERATE' : 'WEAK';

  // Revenue stress monotonicity (fixed cost multiplier = 1.0)
  const revMultipliers = [0.6, 0.8, 1.0, 1.2, 1.4];
  let prevRevMetrics = calculateViabilityMetrics(
    plan.totalProjectSize,
    'Dairy & Livestock',
    plan.estimatedEMI,
    plan.totalInterestPayable,
    revMultipliers[0],
    1.0
  );
  assert.equal(prevRevMetrics.viabilityRating, expectedRating(prevRevMetrics.dscr));

  for (let i = 1; i < revMultipliers.length; i++) {
    const current = calculateViabilityMetrics(
      plan.totalProjectSize,
      'Dairy & Livestock',
      plan.estimatedEMI,
      plan.totalInterestPayable,
      revMultipliers[i],
      1.0
    );
    assert.ok(
      current.netMonthlySurplus >= prevRevMetrics.netMonthlySurplus,
      `higher revenue multiplier ${revMultipliers[i]} must not lower netMonthlySurplus`
    );
    assert.ok(
      current.dscr >= prevRevMetrics.dscr,
      `higher revenue multiplier ${revMultipliers[i]} must not lower dscr`
    );
    assert.equal(current.viabilityRating, expectedRating(current.dscr));
    prevRevMetrics = current;
  }

  // Cost stress monotonicity (fixed revenue multiplier = 1.0)
  const costMultipliers = [0.7, 0.9, 1.0, 1.2, 1.5];
  let prevCostMetrics = calculateViabilityMetrics(
    plan.totalProjectSize,
    'Dairy & Livestock',
    plan.estimatedEMI,
    plan.totalInterestPayable,
    1.0,
    costMultipliers[0]
  );
  assert.equal(prevCostMetrics.viabilityRating, expectedRating(prevCostMetrics.dscr));

  for (let i = 1; i < costMultipliers.length; i++) {
    const current = calculateViabilityMetrics(
      plan.totalProjectSize,
      'Dairy & Livestock',
      plan.estimatedEMI,
      plan.totalInterestPayable,
      1.0,
      costMultipliers[i]
    );
    assert.ok(
      current.netMonthlySurplus <= prevCostMetrics.netMonthlySurplus,
      `higher cost multiplier ${costMultipliers[i]} must not raise netMonthlySurplus`
    );
    assert.equal(current.viabilityRating, expectedRating(current.dscr));
    prevCostMetrics = current;
  }

  // Confirm all three DSCR threshold bands: STRONG (>=1.5), MODERATE (>=1.0), WEAK (<1.0)
  const strong = calculateViabilityMetrics(plan.totalProjectSize, 'Dairy & Livestock', plan.estimatedEMI, plan.totalInterestPayable, 1.2, 0.8);
  assert.ok(strong.dscr >= 1.5);
  assert.equal(strong.viabilityRating, 'STRONG');

  const moderate = calculateViabilityMetrics(plan.totalProjectSize, 'Dairy & Livestock', plan.estimatedEMI, plan.totalInterestPayable, 0.85, 1.0);
  assert.ok(moderate.dscr >= 1.0 && moderate.dscr < 1.5);
  assert.equal(moderate.viabilityRating, 'MODERATE');

  const weak = calculateViabilityMetrics(plan.totalProjectSize, 'Dairy & Livestock', plan.estimatedEMI, plan.totalInterestPayable, 0.6, 1.2);
  assert.ok(weak.dscr < 1.0);
  assert.equal(weak.viabilityRating, 'WEAK');

  // Negative surplus produces breakEvenMonths === 999
  assert.equal(weak.netMonthlySurplus < 0, true);
  assert.equal(weak.breakEvenMonths, 999);
});

console.log(`\nSummary: ${passed} passed, 0 failed.\n`);

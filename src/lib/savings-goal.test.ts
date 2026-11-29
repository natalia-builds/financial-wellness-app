import { describe, expect, it } from 'vitest';
import {
  approxYears,
  compareAmounts,
  comparisonAmounts,
  MAX_MONTHS,
  monthReached,
  monthsToGoal,
} from './savings-goal';

// A separate way to get the answer: add the monthly amount to a balance in whole
// cents, one month at a time, until the goal is met. It shares no formula with the code.
function monthsByAddingUp(goal: number, saved: number, monthly: number): number {
  let balanceCents = Math.round(saved * 100);
  let months = 0;
  while (balanceCents < Math.round(goal * 100)) {
    balanceCents += Math.round(monthly * 100);
    months += 1;
  }
  return months;
}

describe('monthsToGoal', () => {
  it('gives an exact number of months when the amounts divide evenly', () => {
    // $500 goal, $0 saved, $50 a month: 500 ÷ 50 = 10.
    expect(monthsToGoal(500, 0, 50)).toEqual({ status: 'months', months: 10 });
  });

  it('rounds up when there is a remainder, never down', () => {
    // $500 goal, $0 saved, $60 a month: 500 ÷ 60 = 8.33, and 8 months is only $480, so 9.
    expect(monthsToGoal(500, 0, 60)).toEqual({ status: 'months', months: 9 });
    // $100 goal, $99 saved, $1 a month is exactly one month. A single cent short is two.
    expect(monthsToGoal(100, 99, 1)).toEqual({ status: 'months', months: 1 });
    expect(monthsToGoal(100, 99.01, 0.01)).toEqual({ status: 'months', months: 99 });
    expect(monthsToGoal(100, 99, 0.99)).toEqual({ status: 'months', months: 2 });
  });

  it('takes the amount already saved off the goal first', () => {
    // Hand calculation: $500 − $120 = $380 left. $45 × 8 = $360 is short, $45 × 9 = $405 is enough, so 9.
    expect(monthsToGoal(500, 120, 45)).toEqual({ status: 'months', months: 9 });
    // Hand calculation: $2,000 − $350 = $1,650 left. $75 × 22 = $1,650 exactly, so 22.
    expect(monthsToGoal(2000, 350, 75)).toEqual({ status: 'months', months: 22 });
  });

  it('agrees with adding the money up month by month', () => {
    const cases: [number, number, number][] = [
      [500, 0, 50],
      [500, 0, 60],
      [500, 120, 45],
      [2000, 350, 75],
      [100, 0, 7],
      [1234.56, 78.9, 33.33],
      [10000, 2500, 125],
      [300, 299.99, 0.01],
    ];
    for (const [goal, saved, monthly] of cases) {
      expect(monthsToGoal(goal, saved, monthly)).toEqual({
        status: 'months',
        months: monthsByAddingUp(goal, saved, monthly),
      });
    }
  });

  it('is not thrown off by floating-point division', () => {
    // 1.1 ÷ 0.1 is 11.000000000000002 in plain floating-point math, which would round up to 12.
    expect(monthsToGoal(1.1, 0, 0.1)).toEqual({ status: 'months', months: 11 });
    expect(monthsToGoal(0.3, 0, 0.1)).toEqual({ status: 'months', months: 3 });
    expect(monthsToGoal(0.7, 0, 0.1)).toEqual({ status: 'months', months: 7 });
  });

  it('says the goal is reached when the amount saved equals the goal', () => {
    expect(monthsToGoal(500, 500, 50)).toEqual({ status: 'reached' });
  });

  it('says the goal is reached when more than the goal is saved, even with nothing going in', () => {
    expect(monthsToGoal(500, 800, 50)).toEqual({ status: 'reached' });
    expect(monthsToGoal(500, 800, 0)).toEqual({ status: 'reached' });
  });

  it('gives a clear answer, never Infinity or NaN, for $0 a month', () => {
    expect(monthsToGoal(500, 0, 0)).toEqual({ status: 'no-deposit' });
    expect(monthsToGoal(500, 499.99, 0)).toEqual({ status: 'no-deposit' });
  });

  it('reports 50 years exactly as a number and anything longer as too long', () => {
    // $600 at $1 a month is exactly 600 months.
    expect(monthsToGoal(600, 0, 1)).toEqual({ status: 'months', months: MAX_MONTHS });
    // $601 needs 601 months, and $600.01 needs a part month, which rounds up to 601.
    expect(monthsToGoal(601, 0, 1)).toEqual({ status: 'too-long' });
    expect(monthsToGoal(600.01, 0, 1)).toEqual({ status: 'too-long' });
  });

  it('never returns a broken number for extreme amounts', () => {
    expect(monthsToGoal(1e300, 0, 0.01)).toEqual({ status: 'too-long' });
    expect(monthsToGoal(Number.MAX_VALUE, 0, 0.01)).toEqual({ status: 'too-long' });
  });

  it('never rounds a positive amount away to nothing', () => {
    expect(monthsToGoal(0.001, 0, 1)).toEqual({ status: 'months', months: 1 });
    // $0.004 a month is not rounded up to a cent: $5 at that pace takes 1,250 months, not the 500 a cent would give.
    expect(monthsToGoal(5, 0, 0.004)).toEqual({ status: 'too-long' });
    expect(monthsToGoal(0.01, 0, 0.004)).toEqual({ status: 'months', months: 3 });
  });

  it('refuses amounts it cannot work with', () => {
    expect(() => monthsToGoal(0, 0, 50)).toThrow(RangeError);
    expect(() => monthsToGoal(-100, 0, 50)).toThrow(RangeError);
    expect(() => monthsToGoal(500, -1, 50)).toThrow(RangeError);
    expect(() => monthsToGoal(500, 0, -50)).toThrow(RangeError);
    expect(() => monthsToGoal(Number.NaN, 0, 50)).toThrow(RangeError);
    expect(() => monthsToGoal(500, Number.NaN, 50)).toThrow(RangeError);
    expect(() => monthsToGoal(500, 0, Number.POSITIVE_INFINITY)).toThrow(RangeError);
  });
});

describe('monthReached', () => {
  // The start date is passed in, so these tests never depend on today's date.
  it('adds the months to the start month', () => {
    expect(monthReached(new Date(2026, 10, 29), 3)).toEqual(new Date(2027, 1, 1)); // November 2026 + 3 = February 2027
    expect(monthReached(new Date(2026, 10, 29), 10)).toEqual(new Date(2027, 8, 1)); // + 10 = September 2027
  });

  it('crosses into a new year', () => {
    const reached = monthReached(new Date(2026, 11, 15), 1); // December 2026 + 1
    expect([reached.getFullYear(), reached.getMonth()]).toEqual([2027, 0]);
  });

  it('crosses several years', () => {
    const reached = monthReached(new Date(2026, 10, 1), 30); // November 2026 + 30 months
    expect([reached.getFullYear(), reached.getMonth()]).toEqual([2029, 4]); // May 2029
  });

  it('is not thrown off by a start on the 31st', () => {
    // Adding a month to January 31 by date would land in March. Months are added to the month only.
    const reached = monthReached(new Date(2027, 0, 31), 1);
    expect([reached.getFullYear(), reached.getMonth()]).toEqual([2027, 1]); // February 2027
  });
});

describe('approxYears', () => {
  it('is null under 24 months', () => {
    expect(approxYears(1)).toBeNull();
    expect(approxYears(23)).toBeNull();
  });

  it('rounds to the nearest half year from 24 months up', () => {
    expect(approxYears(24)).toBe(2);
    expect(approxYears(30)).toBe(2.5);
    expect(approxYears(25)).toBe(2); // 2.08
    expect(approxYears(28)).toBe(2.5); // 2.33
    expect(approxYears(600)).toBe(50);
  });
});

describe('comparisonAmounts', () => {
  it('gives half, the person\'s amount, one and a half times, and double, in order', () => {
    // $50: half is $25, one and a half is $75, double is $100.
    expect(comparisonAmounts(50)).toEqual([25, 50, 75, 100]);
  });

  it('rounds the extra rows to the nearest $5 and keeps the person\'s own amount exactly', () => {
    // $12.34: half 6.17 → 5, one and a half 18.51 → 20, double 24.68 → 25.
    expect(comparisonAmounts(12.34)).toEqual([5, 12.34, 20, 25]);
    // $37: half 18.5 → 20, one and a half 55.5 → 55, double 74 → 75.
    expect(comparisonAmounts(37)).toEqual([20, 37, 55, 75]);
  });

  it('never goes below $5 for an extra row', () => {
    // $4: half is 2, one and a half is 6 → 5, double is 8 → 10.
    expect(comparisonAmounts(4)).toEqual([4, 5, 10]);
  });

  it('drops repeats, including a row that matches the person\'s own amount', () => {
    // $5: half 2.5 → 5 (same as theirs), one and a half 7.5 → 10, double 10.
    expect(comparisonAmounts(5)).toEqual([5, 10]);
    // $10: half 5, one and a half 15, double 20.
    expect(comparisonAmounts(10)).toEqual([5, 10, 15, 20]);
  });

  it('has nothing to scale from at $0', () => {
    expect(comparisonAmounts(0)).toEqual([0]);
  });

  it('refuses a negative or broken amount', () => {
    expect(() => comparisonAmounts(-5)).toThrow(RangeError);
    expect(() => comparisonAmounts(Number.NaN)).toThrow(RangeError);
  });
});

describe('compareAmounts', () => {
  const start = new Date(2026, 10, 29); // November 2026

  it('works out each row and marks only the person\'s own', () => {
    const rows = compareAmounts(500, 0, 50, start);
    expect(rows.map((row) => [row.monthly, row.isYours])).toEqual([
      [25, false],
      [50, true],
      [75, false],
      [100, false],
    ]);
    // Hand calculation: 500 ÷ 25 = 20, 500 ÷ 50 = 10, 500 ÷ 75 = 6.67 → 7, 500 ÷ 100 = 5.
    expect(rows.map((row) => row.result)).toEqual([
      { status: 'months', months: 20 },
      { status: 'months', months: 10 },
      { status: 'months', months: 7 },
      { status: 'months', months: 5 },
    ]);
    // November 2026 + 10 months = September 2027, and + 5 = April 2027.
    expect(rows[1].reachedIn).toEqual(new Date(2027, 8, 1));
    expect(rows[3].reachedIn).toEqual(new Date(2027, 3, 1));
  });

  it('shows too long for a row beyond 50 years and has no month for it', () => {
    // Rows are $5 (half of $6, rounded up to the $5 minimum), $6, and $10 (one and a half and double both round to 10).
    // $5,000 at $5 or $6 a month takes 1,000 or 834 months, which is too long. At $10 it takes 500.
    const rows = compareAmounts(5000, 0, 6, start);
    const longRow = rows.find((row) => row.monthly === 5)!;
    expect(longRow.result).toEqual({ status: 'too-long' });
    expect(longRow.reachedIn).toBeNull();
    const shortRow = rows.find((row) => row.monthly === 10)!;
    expect(shortRow.result).toEqual({ status: 'months', months: 500 });
  });

  it('has a single row with no month for $0 a month', () => {
    const rows = compareAmounts(500, 0, 0, start);
    expect(rows).toEqual([{ monthly: 0, isYours: true, result: { status: 'no-deposit' }, reachedIn: null }]);
  });
});

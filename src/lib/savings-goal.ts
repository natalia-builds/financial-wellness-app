// Savings goal math: how many months a goal takes at a steady monthly amount.
// It uses the person's own numbers, leaves interest out on purpose (so the
// answer can never look better than it is), and always rounds months up.
// Pure functions only. The page and the tests pass in everything they need,
// including the start date, so nothing here depends on today's date.

// Longer than this (50 years) is reported as "more than 50 years", not a number.
export const MAX_MONTHS = 600;

// From this many months up, the result also shows approximate years.
export const YEARS_FROM_MONTHS = 24;

// Extra comparison amounts are rounded to the nearest multiple of this, and are never below it.
export const ROUNDING_STEP = 5;

export type GoalResult =
  | { status: 'reached' } // Already saved at least the goal. Zero months.
  | { status: 'no-deposit' } // Nothing going in each month, so the goal can't be reached.
  | { status: 'too-long' } // More than MAX_MONTHS.
  | { status: 'months'; months: number };

function assertAmount(value: number, name: string, mustBePositive: boolean) {
  if (!Number.isFinite(value) || value < 0 || (mustBePositive && value === 0)) {
    throw new RangeError(`${name} must be ${mustBePositive ? 'greater than zero' : 'zero or more'}.`);
  }
}

// Whole cents, so a division like 1.1 ÷ 0.1 can't come out as 11.000000000000002 and round up to 12.
const toCents = (dollars: number) => Math.round(dollars * 100);

// Months to reach the goal: ceil((goal − saved) ÷ monthly), always rounded up.
export function monthsToGoal(goal: number, saved: number, monthly: number): GoalResult {
  assertAmount(goal, 'The goal', true);
  assertAmount(saved, 'The amount already saved', false);
  assertAmount(monthly, 'The monthly amount', false);

  // A positive amount is never rounded away to nothing.
  const goalCents = Math.max(1, toCents(goal));
  const savedCents = toCents(saved);
  if (savedCents >= goalCents) return { status: 'reached' };
  if (monthly === 0) return { status: 'no-deposit' };

  // Under half a cent a month, the exact amount is used instead of rounding it up to a cent,
  // which would make the goal look closer than it is.
  const monthlyCents = toCents(monthly) >= 1 ? toCents(monthly) : monthly * 100;
  const months = Math.ceil((goalCents - savedCents) / monthlyCents);
  // Not finite means the amounts were so extreme the division overflowed.
  if (!Number.isFinite(months) || months > MAX_MONTHS) return { status: 'too-long' };
  return { status: 'months', months };
}

// The first day of the month that is `months` months after the start month.
// Only the month and year are meant to be shown, never a day.
export function monthReached(start: Date, months: number): Date {
  return new Date(start.getFullYear(), start.getMonth() + months, 1);
}

// Approximate years, to the nearest half year, from 24 months up. Under that, null.
export function approxYears(months: number): number | null {
  if (months < YEARS_FROM_MONTHS) return null;
  return Math.round((months / 12) * 2) / 2;
}

// Monthly amounts to compare: half the person's amount, their own amount exactly
// as typed, one and a half times, and double. The extra rows are rounded to the
// nearest $5 (at least $5), repeats are dropped, and the list is smallest first.
// With $0 a month there is nothing to scale from, so only $0 comes back.
export function comparisonAmounts(monthly: number): number[] {
  assertAmount(monthly, 'The monthly amount', false);
  if (monthly === 0) return [0];

  const rounded = (multiple: number) =>
    Math.max(ROUNDING_STEP, Math.round((monthly * multiple) / ROUNDING_STEP) * ROUNDING_STEP);
  const extras = [rounded(0.5), rounded(1.5), rounded(2)].filter((amount) => amount !== monthly);
  return [...new Set([monthly, ...extras])].sort((a, b) => a - b);
}

export interface ComparisonRow {
  monthly: number;
  isYours: boolean; // The person's own amount.
  result: GoalResult;
  // The month the goal is reached. null unless the result is a number of months.
  reachedIn: Date | null;
}

export function compareAmounts(goal: number, saved: number, monthly: number, start: Date): ComparisonRow[] {
  return comparisonAmounts(monthly).map((amount) => {
    const result = monthsToGoal(goal, saved, amount);
    return {
      monthly: amount,
      isYours: amount === monthly,
      result,
      reachedIn: result.status === 'months' ? monthReached(start, result.months) : null,
    };
  });
}

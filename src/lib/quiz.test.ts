import { describe, expect, it } from 'vitest';
import { AREA_TOOL, CUTOFFS, QUESTIONS, quizResult } from './quiz';
import type { QuizAnswers, UrgentAnswer } from './quiz';
import { TOOLS } from './tools';

type Scored = NonNullable<QuizAnswers['scored']>;

// Every question answered with its best choice: 6 × 4 = 24 of 24 points.
const TOP: Scored = {
  'in-and-out': 'less-goes-out',
  'bills-on-time': 'all',
  'surprise-expense': 'cash-or-savings',
  'savings-cover': '6-months-or-more',
  debt: 'no-debt',
  'long-term-goal': 'regularly',
};

const BOTTOM: Scored = {
  'in-and-out': 'more-goes-out',
  'bills-on-time': 'few-or-none',
  'surprise-expense': 'could-not-cover',
  'savings-cover': 'none',
  debt: 'more-than-can-handle',
  'long-term-goal': 'not-now',
};

const SKIPPED: Scored = {
  'in-and-out': 'prefer-not',
  'bills-on-time': 'prefer-not',
  'surprise-expense': 'prefer-not',
  'savings-cover': 'prefer-not',
  debt: 'prefer-not',
  'long-term-goal': 'prefer-not',
};

describe('the points table', () => {
  it('matches the table in docs/decisions/home-page-quiz.md', () => {
    const table = Object.entries(QUESTIONS).map(([id, { area, points }]) => [id, area, Object.values(points)]);
    expect(table).toEqual([
      ['in-and-out', 'spend', [4, 2, 0]],
      ['bills-on-time', 'spend', [4, 3, 1, 0]],
      ['surprise-expense', 'save', [4, 3, 1, 0]],
      ['savings-cover', 'save', [0, 1, 2, 3, 4]],
      ['debt', 'borrow', [4, 3, 1, 0]],
      ['long-term-goal', 'plan', [4, 2, 0]],
    ]);
  });

  it('only sends people to tools that exist', () => {
    const keys = TOOLS.map((tool) => tool.key);
    for (const key of Object.values(AREA_TOOL)) expect(keys).toContain(key);
  });
});

describe('score and starting group', () => {
  it('scores all top answers 100, planning ahead, with no 2-1-1', () => {
    // 24 of 24. No area is below 100%, so there is no weakest area: the planning-ahead tool leads.
    expect(quizResult({ scored: TOP })).toEqual({
      score: 100,
      startingGroup: 'planning-ahead',
      firstTool: 'savings-goal',
      help: 'none',
    });
  });

  it('scores all bottom answers 0, the basics, with 2-1-1 beside', () => {
    // 0 of 24. Every area is at 0%, so Spend (budget) wins the tie.
    expect(quizResult({ scored: BOTTOM })).toEqual({
      score: 0,
      startingGroup: 'basics',
      firstTool: 'budget',
      help: 'beside',
    });
  });

  it('works through the example from planning', () => {
    // Points: 2 + 3 + 0 + 2 + 1 + 2 = 10, of 6 × 4 = 24. 10 ÷ 24 = 0.41666…, about 41.7.
    // Spend (2 + 3) ÷ 8 = 62.5%, Save (0 + 2) ÷ 8 = 25%, Borrow 1 ÷ 4 = 25%, Plan 2 ÷ 4 = 50%.
    // Save and Borrow tie, Save comes first, so the savings goal tool leads.
    const result = quizResult({
      urgent: ['none'],
      scored: {
        'in-and-out': 'about-the-same',
        'bills-on-time': 'most',
        'surprise-expense': 'could-not-cover',
        'savings-cover': '1-to-2-months',
        debt: 'hard-to-keep-up',
        'long-term-goal': 'now-and-then',
      },
    });
    expect(result.score).toBeCloseTo(41.7, 1);
    expect(result).toMatchObject({ startingGroup: 'building-habits', firstTool: 'savings-goal', help: 'beside' });
  });

  it('keeps the cutoffs at 40 and 80', () => {
    expect(CUTOFFS).toEqual({ buildingHabits: 40, planningAhead: 80 });
  });

  it('puts exactly 40 in building habits, with no 2-1-1', () => {
    // 2 + 1 + 1 + 2 + 2 = 8, of 5 × 4 = 20. 8 ÷ 20 = 40%.
    const result = quizResult({
      scored: {
        'in-and-out': 'about-the-same',
        'bills-on-time': 'some',
        'surprise-expense': 'borrow-or-card-balance',
        'savings-cover': '1-to-2-months',
        'long-term-goal': 'now-and-then',
      },
    });
    expect(result).toMatchObject({ score: 40, startingGroup: 'building-habits', help: 'none' });
  });

  it('puts the nearest score under 40 in the basics, with 2-1-1 beside', () => {
    // 2 + 1 + 1 + 2 + 1 + 2 = 9, of 24. 9 ÷ 24 = 37.5%. Neither warning answer is chosen.
    const result = quizResult({
      scored: {
        'in-and-out': 'about-the-same',
        'bills-on-time': 'some',
        'surprise-expense': 'borrow-or-card-balance',
        'savings-cover': '1-to-2-months',
        debt: 'hard-to-keep-up',
        'long-term-goal': 'now-and-then',
      },
    });
    expect(result).toMatchObject({ score: 37.5, startingGroup: 'basics', help: 'beside' });
  });

  it('puts exactly 80 in planning ahead', () => {
    // 4 + 3 + 3 + 2 + 4 = 16, of 5 × 4 = 20. 16 ÷ 20 = 80%.
    const result = quizResult({
      scored: {
        'in-and-out': 'less-goes-out',
        'bills-on-time': 'most',
        'surprise-expense': 'card-paid-next-month',
        'savings-cover': '1-to-2-months',
        'long-term-goal': 'regularly',
      },
    });
    expect(result).toMatchObject({ score: 80, startingGroup: 'planning-ahead' });
  });

  it('keeps the nearest score under 80 in building habits', () => {
    // 4 + 3 + 3 + 2 + 3 + 4 = 19, of 24. 19 ÷ 24 = 79.17%.
    const result = quizResult({
      scored: { ...TOP, 'bills-on-time': 'most', 'surprise-expense': 'card-paid-next-month', 'savings-cover': '1-to-2-months', debt: 'manageable' },
    });
    expect(result.score).toBeCloseTo(79.17, 2);
    expect(result.startingGroup).toBe('building-habits');
  });
});

describe('skipped questions', () => {
  // 2 + 3 + 1 = 6, of 3 × 4 = 12, so 50. A fourth answer adds 2: 8 of 16, still 50.
  const three: Scored = { 'in-and-out': 'about-the-same', 'bills-on-time': 'most', debt: 'hard-to-keep-up' };

  it('suggests nothing with 3 answers', () => {
    expect(quizResult({ scored: three })).toEqual({ score: 50, startingGroup: null, firstTool: null, help: 'none' });
  });

  it('suggests a start with 4 answers', () => {
    // Spend 5 ÷ 8 = 62.5%, Borrow 1 ÷ 4 = 25%, Plan 2 ÷ 4 = 50%. Save has no answers.
    expect(quizResult({ scored: { ...three, 'long-term-goal': 'now-and-then' } })).toEqual({
      score: 50,
      startingGroup: 'building-habits',
      firstTool: 'debt',
      help: 'none',
    });
  });

  it('counts "Prefer not to say" the same as a question left out', () => {
    expect(quizResult({ scored: { ...SKIPPED, ...three } })).toEqual(quizResult({ scored: three }));
  });

  it('gives no score or suggestion when everything is skipped', () => {
    const nothing = { score: null, startingGroup: null, firstTool: null, help: 'none' };
    expect(quizResult({})).toEqual(nothing);
    expect(quizResult({ urgent: ['prefer-not'], scored: SKIPPED })).toEqual(nothing);
  });

  it('still shows 2-1-1 beside for a low score from fewer than 4 answers', () => {
    // 1 of 4 = 25.
    expect(quizResult({ scored: { 'bills-on-time': 'some' } })).toEqual({
      score: 25,
      startingGroup: null,
      firstTool: null,
      help: 'beside',
    });
  });
});

describe('first tool', () => {
  it('leads with the budget when Spend is lowest', () => {
    // Spend (0 + 4) ÷ 8 = 50%. Every other area is 100%.
    expect(quizResult({ scored: { ...TOP, 'in-and-out': 'more-goes-out' } }).firstTool).toBe('budget');
  });

  it('leads with the savings goal tool when Save is lowest', () => {
    // Save (4 + 0) ÷ 8 = 50%.
    expect(quizResult({ scored: { ...TOP, 'savings-cover': 'none' } }).firstTool).toBe('savings-goal');
  });

  it('leads with the debt tool when Borrow is lowest', () => {
    // Borrow 1 ÷ 4 = 25%.
    expect(quizResult({ scored: { ...TOP, debt: 'hard-to-keep-up' } }).firstTool).toBe('debt');
  });

  it('leads with the savings goal tool when Plan is lowest', () => {
    // Plan 0 ÷ 4 = 0%.
    expect(quizResult({ scored: { ...TOP, 'long-term-goal': 'not-now' } }).firstTool).toBe('savings-goal');
  });

  it('compares shares of possible points, not raw points', () => {
    // Spend (4 + 0) = 4 of 8 = 50%.
    // Borrow 3 of 4 = 75%. Borrow has fewer raw points (3 < 4), but Spend has the lower share.
    expect(quizResult({ scored: { ...TOP, 'bills-on-time': 'few-or-none', debt: 'manageable' } }).firstTool).toBe('budget');
  });

  it('leaves out an area with no answers', () => {
    // Spend skipped, so it can't count as 0%. Borrow 3 ÷ 4 = 75% is the only area under 100%.
    const scored: Scored = { ...TOP, 'in-and-out': 'prefer-not', 'bills-on-time': 'prefer-not', debt: 'manageable' };
    expect(quizResult({ scored }).firstTool).toBe('debt');
  });

  it('leads with the planning-ahead tool when every answer gets full points, even with some skipped', () => {
    // 4 answers, each 4 of 4: 16 of 16 = 100. Plan skipped, Spend, Save and Borrow at 100%.
    const scored: Scored = { ...TOP, 'savings-cover': 'prefer-not', 'long-term-goal': 'prefer-not' };
    expect(quizResult({ scored })).toEqual({ score: 100, startingGroup: 'planning-ahead', firstTool: 'savings-goal', help: 'none' });
  });

  it('still follows the weakest area when one is just below full points', () => {
    // Spend (4 + 3) ÷ 8 = 87.5%, every other area 100%: the budget leads, not the planning-ahead tool.
    expect(quizResult({ scored: { ...TOP, 'bills-on-time': 'most' } }).firstTool).toBe('budget');
  });

  it('breaks a tie in the order Spend, Save, Borrow, Plan', () => {
    // Spend (0 + 4) ÷ 8 = 50% and Save (4 + 0) ÷ 8 = 50%: Spend wins.
    expect(quizResult({ scored: { ...TOP, 'in-and-out': 'more-goes-out', 'savings-cover': 'none' } }).firstTool).toBe('budget');
    // Borrow 0% and Plan 0%: Borrow wins.
    expect(quizResult({ scored: { ...TOP, debt: 'more-than-can-handle', 'long-term-goal': 'not-now' } }).firstTool).toBe('debt');
  });
});

describe('2-1-1', () => {
  const needs: UrgentAnswer[] = ['housing', 'food', 'utilities'];

  it.each(needs)('comes first for "%s" alone, even with a high score', (need) => {
    expect(quizResult({ urgent: [need], scored: TOP })).toMatchObject({ score: 100, help: 'first' });
  });

  it('comes first for every combination of urgent choices that includes a need', () => {
    const choices: UrgentAnswer[] = ['housing', 'food', 'utilities', 'none', 'prefer-not'];
    let withNeed = 0;
    // Each number from 0 to 31 picks a different set of the five choices.
    for (let mask = 0; mask < 2 ** choices.length; mask++) {
      const urgent = choices.filter((_, i) => mask & (1 << i));
      const hasNeed = urgent.some((answer) => needs.includes(answer));
      if (hasNeed) withNeed++;
      for (const scored of [TOP, BOTTOM, SKIPPED]) {
        const withoutNeed = scored === BOTTOM ? 'beside' : 'none';
        expect(quizResult({ urgent, scored }).help, urgent.join(' + ')).toBe(hasNeed ? 'first' : withoutNeed);
      }
    }
    // 32 sets in all, less the 4 made only of "none" and "prefer not to say".
    expect(withNeed).toBe(28);
  });

  it('goes beside the tools for "more goes out" alone, with a high score', () => {
    // 20 of 24 = 83.3.
    const result = quizResult({ scored: { ...TOP, 'in-and-out': 'more-goes-out' } });
    expect(result.score).toBeCloseTo(83.33, 2);
    expect(result.help).toBe('beside');
  });

  it('goes beside the tools for "couldn\'t cover it" alone, with a high score', () => {
    // 20 of 24 = 83.3.
    const result = quizResult({ scored: { ...TOP, 'surprise-expense': 'could-not-cover' } });
    expect(result.score).toBeCloseTo(83.33, 2);
    expect(result.help).toBe('beside');
  });

  it('applies a warning answer even when it is the only answer', () => {
    expect(quizResult({ scored: { 'in-and-out': 'more-goes-out' } }).help).toBe('beside');
    expect(quizResult({ scored: { 'surprise-expense': 'could-not-cover' } }).help).toBe('beside');
  });
});

describe('unknown answers', () => {
  it('throws instead of quietly ignoring them', () => {
    expect(() => quizResult({ scored: { debt: 'lots' as 'no-debt' } })).toThrow(RangeError);
    expect(() => quizResult({ scored: { debt: 'toString' as 'no-debt' } })).toThrow(RangeError);
    expect(() => quizResult({ urgent: ['houseing' as 'housing'] })).toThrow(RangeError);
  });
});

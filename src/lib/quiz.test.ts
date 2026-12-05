import { describe, expect, it } from 'vitest';
import { AREA_SECOND_TOOL, AREA_TOOL, BASICS_TOOL, CUTOFFS, GROUP_TOOLS, QUESTIONS, quizResult, quizView, URGENT_NEEDS } from './quiz';
import type { QuizAnswers, UrgentAnswer } from './quiz';
import { text } from '../text/en';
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
    const used = [BASICS_TOOL, ...Object.values(AREA_TOOL), ...Object.values(AREA_SECOND_TOOL), ...Object.values(GROUP_TOOLS).flat()];
    for (const key of used) expect(keys).toContain(key);
  });
});

describe('score and starting group', () => {
  it('scores all top answers 100, planning ahead, with no 2-1-1', () => {
    // 24 of 24. No area is below 100%, so there is no weakest area: the planning-ahead tool leads.
    expect(quizResult({ scored: TOP })).toEqual({
      score: 100,
      startingGroup: 'planning-ahead',
      firstTool: 'savings-goal',
      secondTool: null,
      help: 'none',
    });
  });

  it('scores all bottom answers 0, the basics, with 2-1-1 beside', () => {
    // 0 of 24, so the basics, which lead with the budget.
    expect(quizResult({ scored: BOTTOM })).toEqual({
      score: 0,
      startingGroup: 'basics',
      firstTool: 'budget',
      secondTool: null,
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
    expect(quizResult({ scored: three })).toEqual({ score: 50, startingGroup: null, firstTool: null, secondTool: null, help: 'none' });
  });

  it('suggests a start with 4 answers', () => {
    // Spend 5 ÷ 8 = 62.5%, Borrow 1 ÷ 4 = 25%, Plan 2 ÷ 4 = 50%. Save has no answers.
    expect(quizResult({ scored: { ...three, 'long-term-goal': 'now-and-then' } })).toEqual({
      score: 50,
      startingGroup: 'building-habits',
      firstTool: 'debt',
      secondTool: 'credit',
      help: 'none',
    });
  });

  it('counts "Prefer not to say" the same as a question left out', () => {
    expect(quizResult({ scored: { ...SKIPPED, ...three } })).toEqual(quizResult({ scored: three }));
  });

  it('gives no score or suggestion when everything is skipped', () => {
    const nothing = { score: null, startingGroup: null, firstTool: null, secondTool: null, help: 'none' };
    expect(quizResult({})).toEqual(nothing);
    expect(quizResult({ urgent: ['prefer-not'], scored: SKIPPED })).toEqual(nothing);
  });

  it('still shows 2-1-1 beside for a low score from fewer than 4 answers', () => {
    // 1 of 4 = 25.
    expect(quizResult({ scored: { 'bills-on-time': 'some' } })).toEqual({
      score: 25,
      startingGroup: null,
      firstTool: null,
      secondTool: null,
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
    expect(quizResult({ scored })).toEqual({ score: 100, startingGroup: 'planning-ahead', firstTool: 'savings-goal', secondTool: null, help: 'none' });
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

// The same five cases as Issue #90's "Done when", checked as what the page shows.
describe('what the page shows', () => {
  const everyTool = ['credit', 'budget', 'debt', 'savings-goal'];

  it('shows the savings goal tool alone for all top answers, with no 2-1-1', () => {
    expect(quizView({ scored: TOP })).toEqual({ help: 'none', first: 'savings-goal', others: [] });
  });

  it('shows the budget, then debt, for all bottom answers, with 2-1-1 beside', () => {
    // The basics are the budget, then debt.
    expect(quizView({ scored: BOTTOM })).toEqual({ help: 'beside', first: 'budget', others: ['debt'] });
  });

  it('puts 2-1-1 first for an urgent need, with the tools still listed', () => {
    expect(quizView({ urgent: ['food'], scored: TOP })).toEqual({ help: 'first', first: 'savings-goal', others: [] });
  });

  it('shows the $400 example: savings goal, then debt, with 2-1-1 beside', () => {
    // Save is first, its second tool is debt, and building habits adds nothing new.
    const scored: Scored = {
      'in-and-out': 'about-the-same',
      'bills-on-time': 'most',
      'surprise-expense': 'could-not-cover',
      'savings-cover': '1-to-2-months',
      debt: 'hard-to-keep-up',
      'long-term-goal': 'now-and-then',
    };
    expect(quizView({ urgent: ['none'], scored })).toEqual({ help: 'beside', first: 'savings-goal', others: ['debt'] });
  });

  it('lists every tool with fewer than 4 answers, keeping the 2-1-1 level', () => {
    expect(quizView({})).toEqual({ help: 'none', first: null, others: everyTool });
    expect(quizView({ scored: { 'surprise-expense': 'could-not-cover' } })).toEqual({ help: 'beside', first: null, others: everyTool });
    expect(quizView({ urgent: ['housing'] })).toEqual({ help: 'first', first: null, others: everyTool });
  });

  it('adds the credit score tool after debt when Borrow is weakest', () => {
    // Borrow 3 of 4. 23 of 24 is planning ahead.
    expect(quizView({ scored: { ...TOP, debt: 'manageable' } })).toEqual({ help: 'none', first: 'debt', others: ['credit', 'savings-goal'] });
  });

  it('adds debt after the savings goal tool when Save is weakest', () => {
    expect(quizView({ scored: { ...TOP, 'savings-cover': 'none' } })).toEqual({ help: 'none', first: 'savings-goal', others: ['debt'] });
  });

  it('adds no second tool when Plan is weakest', () => {
    expect(quizView({ scored: { ...TOP, 'long-term-goal': 'not-now' } })).toEqual({ help: 'none', first: 'savings-goal', others: [] });
  });

  it('falls back to 2-1-1 first and every tool when an answer is unknown', () => {
    const fallback = { help: 'first', first: null, others: everyTool };
    expect(quizView({ scored: { ...TOP, debt: 'lots' as 'no-debt' } })).toEqual(fallback);
    // A real urgent need beside a mistake still gets help first.
    expect(quizView({ urgent: ['food', 'houseing' as 'housing'] })).toEqual(fallback);
  });

  it('never carries a score or a group', () => {
    for (const scored of [TOP, BOTTOM, SKIPPED]) {
      expect(Object.keys(quizView({ scored })).sort()).toEqual(['first', 'help', 'others']);
    }
  });
});

// Below 40 the weakest area doesn't decide (Issue #96).
describe('the basics group', () => {
  // The three worked examples in the Consequences of docs/decisions/home-page-quiz.md.
  // The record gives the second and third as a description and a score, so the answers
  // here are one set that matches both.
  const examples: { name: string; answers: QuizAnswers; score: number; help: 'first' | 'beside' }[] = [
    {
      name: "every answer at its lowest except bills \"some\", with an urgent food need",
      answers: { urgent: ['food'], scored: { ...BOTTOM, 'bills-on-time': 'some' } },
      score: 4, // 1 of 24.
      help: 'first',
    },
    {
      name: 'no debt, no savings, short each month',
      answers: {
        scored: { ...BOTTOM, 'bills-on-time': 'most', debt: 'no-debt' },
      },
      score: 29, // 3 + 4 = 7 of 24.
      help: 'beside',
    },
    {
      name: 'debt as the main problem',
      answers: {
        scored: {
          'in-and-out': 'about-the-same',
          'bills-on-time': 'some',
          'surprise-expense': 'borrow-or-card-balance',
          'savings-cover': 'under-1-month',
          debt: 'more-than-can-handle',
          'long-term-goal': 'not-now',
        },
      },
      score: 21, // 2 + 1 + 1 + 1 + 0 + 0 = 5 of 24.
      help: 'beside',
    },
  ];

  it.each(examples)('shows the budget, then debt or savings: $name', ({ answers, score, help }) => {
    expect(Math.round(quizResult(answers).score!)).toBe(score);
    expect(quizView(answers)).toEqual({ help, first: 'budget', others: ['debt'] });
  });

  it('shows exactly the budget, then debt or savings, for every set of answers below 40', () => {
    // Every way to answer the six questions, including "Prefer not to say".
    let sets: Record<string, string>[] = [{}];
    for (const [id, { points }] of Object.entries(QUESTIONS)) {
      sets = sets.flatMap((set) => [...Object.keys(points), 'prefer-not'].map((answer) => ({ ...set, [id]: answer })));
    }
    expect(sets).toHaveLength(4 * 5 * 5 * 6 * 5 * 4);

    let below = 0;
    const wrong: string[] = [];
    for (const set of sets) {
      // The score is worked out here separately, to choose which sets to check.
      const given = Object.entries(QUESTIONS).flatMap(([id, { points }]) =>
        set[id] === 'prefer-not' ? [] : [(points as Record<string, number>)[set[id]]],
      );
      if (given.length < 4 || given.reduce((sum, n) => sum + n, 0) / (given.length * 4) >= 0.4) continue;
      below++;
      for (const urgent of [['none'], ['food']] as UrgentAnswer[][]) {
        const view = quizView({ urgent, scored: set as Scored });
        const help = urgent[0] === 'food' ? 'first' : 'beside';
        if (view.help !== help || view.first !== 'budget' || view.others.join() !== 'debt') {
          wrong.push(`${JSON.stringify(set)} gave ${JSON.stringify(view)}`);
        }
      }
    }
    expect(below).toBeGreaterThan(0);
    expect(wrong.slice(0, 3)).toEqual([]);
  });
});

describe('quiz wording', () => {
  it('has wording for every question and every answer, and no others', () => {
    for (const [id, { points }] of Object.entries(QUESTIONS)) {
      const wording = text.quiz.questions[id as keyof typeof QUESTIONS];
      expect(Object.keys(wording.answers)).toEqual(Object.keys(points));
    }
    expect(Object.keys(text.quiz.questions)).toEqual(Object.keys(QUESTIONS));
    expect(Object.keys(text.quiz.urgent.answers)).toEqual([...URGENT_NEEDS, 'none']);
  });

  it('never mentions a tier, score, or level', () => {
    expect(JSON.stringify(text.quiz)).not.toMatch(/\b(tiers?|scores?|scored|levels?)\b/i);
  });
});

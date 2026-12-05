// Home page quiz: scoring and routing. The questions, points, cutoffs, and
// routing rules come from docs/decisions/home-page-quiz.md. Change them there first.
// The result is only used to choose what to show. The page never shows a score or a level.
// Pure functions only, and nothing here is saved or sent. Wording belongs in src/text/en.ts.

import { groupTools } from './tools';
import type { Tool } from './tools';

type ToolKey = Tool['key'];

// In tie order: when two areas are equally low, the one listed first wins.
// The weakest area decides the first tool in building habits and planning ahead only.
export const AREAS = ['spend', 'save', 'borrow', 'plan'] as const;

export type Area = (typeof AREAS)[number];

export const AREA_TOOL: Record<Area, ToolKey> = {
  spend: 'budget',
  save: 'savings-goal',
  borrow: 'debt',
  plan: 'savings-goal',
};

// The second tool the record names for an area, shown right after the first.
export const AREA_SECOND_TOOL: Partial<Record<Area, ToolKey>> = {
  save: 'debt',
  borrow: 'credit',
};

// The basics group always leads with this tool, whatever the weakest area is.
export const BASICS_TOOL: ToolKey = 'budget';

// When no answered area is below full points, there is no weakest area to point at.
// The score is then 100, so the person is in planning ahead, and this tool leads.
// Change it when a retirement tool exists.
export const PLANNING_AHEAD_TOOL: ToolKey = 'savings-goal';

// "Prefer not to say". Every question accepts it. It earns no points and is left out of the score.
export const PREFER_NOT = 'prefer-not';

// Part 1, not scored. Any of these is an urgent need.
export const URGENT_NEEDS = ['housing', 'food', 'utilities'] as const;

export type UrgentNeed = (typeof URGENT_NEEDS)[number];

export type UrgentAnswer = UrgentNeed | 'none' | typeof PREFER_NOT;

// Part 2: the six scored questions, with the points for each answer.
export const QUESTIONS = {
  'in-and-out': {
    area: 'spend',
    points: { 'less-goes-out': 4, 'about-the-same': 2, 'more-goes-out': 0 },
  },
  'bills-on-time': {
    area: 'spend',
    points: { all: 4, most: 3, some: 1, 'few-or-none': 0 },
  },
  'surprise-expense': {
    area: 'save',
    points: { 'cash-or-savings': 4, 'card-paid-next-month': 3, 'borrow-or-card-balance': 1, 'could-not-cover': 0 },
  },
  'savings-cover': {
    area: 'save',
    points: { none: 0, 'under-1-month': 1, '1-to-2-months': 2, '3-to-5-months': 3, '6-months-or-more': 4 },
  },
  debt: {
    area: 'borrow',
    points: { 'no-debt': 4, manageable: 3, 'hard-to-keep-up': 1, 'more-than-can-handle': 0 },
  },
  'long-term-goal': {
    area: 'plan',
    points: { regularly: 4, 'now-and-then': 2, 'not-now': 0 },
  },
} as const satisfies Record<string, { area: Area; points: Record<string, number> }>;

export type QuestionId = keyof typeof QUESTIONS;

export type AnswerId<Q extends QuestionId> = keyof (typeof QUESTIONS)[Q]['points'] | typeof PREFER_NOT;

// The most points any one question can give.
export const MAX_POINTS = 4;

// With fewer scored answers than this, no starting group or first tool is suggested.
export const MIN_SCORED_ANSWERS = 4;

// Scores below `buildingHabits` start with the basics, and from `planningAhead` up with
// planning ahead. A score below `buildingHabits` also shows 2-1-1.
// Untested with these questions, so review both once there is feedback.
export const CUTOFFS = { buildingHabits: 40, planningAhead: 80 } as const;

export interface QuizAnswers {
  urgent?: readonly UrgentAnswer[];
  // A question left out counts the same as "Prefer not to say".
  scored?: { [Q in QuestionId]?: AnswerId<Q> };
}

export type StartingGroup = 'basics' | 'building-habits' | 'planning-ahead';

// The tools in each starting group. These are the quiz's own groups, not the tools page's.
// Add the retirement tool to planning ahead when it exists.
export const GROUP_TOOLS: Record<StartingGroup, readonly ToolKey[]> = {
  basics: ['budget', 'debt'],
  'building-habits': ['debt', 'savings-goal'],
  'planning-ahead': ['savings-goal'],
};

// Where 2-1-1 goes in the results: above everything, alongside the tools, or not shown.
export type HelpLevel = 'first' | 'beside' | 'none';

export interface QuizResult {
  score: number | null; // 0 to 100, not rounded. null when nothing was scored.
  startingGroup: StartingGroup | null; // null means "show all tools".
  firstTool: ToolKey | null; // null means "show all tools".
  secondTool: ToolKey | null; // null in the basics, and when the record names no second tool.
  help: HelpLevel;
}

// The points for one answer, or null when the question was skipped. An unknown id
// throws, so a typing mistake can't quietly lower or hide a result.
function pointsFor(question: QuestionId, answer: string | undefined): number | null {
  if (answer === undefined || answer === PREFER_NOT) return null;
  const points: Record<string, number> = QUESTIONS[question].points;
  if (!Object.hasOwn(points, answer)) {
    throw new RangeError(`Unknown answer "${answer}" for question "${question}".`);
  }
  return points[answer];
}

function hasUrgentNeed(answers: readonly UrgentAnswer[]): boolean {
  const known: readonly string[] = [...URGENT_NEEDS, 'none', PREFER_NOT];
  for (const answer of answers) {
    if (!known.includes(answer)) throw new RangeError(`Unknown urgent answer "${answer}".`);
  }
  // A chosen need counts even if "none of these" was ticked as well.
  return answers.some((answer) => (URGENT_NEEDS as readonly string[]).includes(answer));
}

function groupFor(score: number): StartingGroup {
  if (score < CUTOFFS.buildingHabits) return 'basics';
  if (score < CUTOFFS.planningAhead) return 'building-habits';
  return 'planning-ahead';
}

export function quizResult({ urgent = [], scored = {} }: QuizAnswers): QuizResult {
  let earned = 0;
  let answered = 0;
  const areas: Record<Area, { earned: number; possible: number }> = {
    spend: { earned: 0, possible: 0 },
    save: { earned: 0, possible: 0 },
    borrow: { earned: 0, possible: 0 },
    plan: { earned: 0, possible: 0 },
  };

  for (const question of Object.keys(QUESTIONS) as QuestionId[]) {
    const points = pointsFor(question, scored[question]);
    if (points === null) continue;
    const area = areas[QUESTIONS[question].area];
    area.earned += points;
    area.possible += MAX_POINTS;
    earned += points;
    answered += 1;
  }

  // Multiplying before dividing keeps a score of exactly 40 or 80 exact.
  const score = answered === 0 ? null : (earned * 100) / (answered * MAX_POINTS);
  const enough = score !== null && answered >= MIN_SCORED_ANSWERS;

  // The lowest area is the one with the lowest share of its possible points, because
  // areas have different numbers of questions. Areas with no answers are left out.
  // A tie goes to the earlier area in the order Spend, Save, Borrow, Plan: AREAS is in
  // that order, and a later area replaces the lowest only if its share is strictly lower.
  let lowest: Area | null = null;
  let lowestShare = Infinity;
  for (const area of AREAS) {
    const { earned: got, possible } = areas[area];
    if (possible === 0) continue;
    if (got / possible < lowestShare) {
      lowest = area;
      lowestShare = got / possible;
    }
  }

  // The 2-1-1 rules apply however few questions were answered.
  const warning =
    (score !== null && score < CUTOFFS.buildingHabits) ||
    scored['in-and-out'] === 'more-goes-out' ||
    scored['surprise-expense'] === 'could-not-cover';

  const startingGroup = enough ? groupFor(score) : null;
  let firstTool: ToolKey | null = null;
  let secondTool: ToolKey | null = null;
  if (startingGroup === 'basics') {
    // The weakest area doesn't decide here. quizView adds the group's other tool, debt or savings.
    firstTool = BASICS_TOOL;
  } else if (startingGroup !== null && lowest !== null) {
    // At full points there is no weakest area to point at, and so no second tool.
    firstTool = lowestShare < 1 ? AREA_TOOL[lowest] : PLANNING_AHEAD_TOOL;
    secondTool = lowestShare < 1 ? (AREA_SECOND_TOOL[lowest] ?? null) : null;
  }

  return {
    score,
    startingGroup,
    firstTool,
    secondTool,
    help: hasUrgentNeed(urgent) ? 'first' : warning ? 'beside' : 'none',
  };
}

// What the page shows. It holds no score and no group, so neither can reach the page.
export type QuizView =
  // Too few answers to suggest a start, or something went wrong: list every tool.
  | { help: HelpLevel; first: null; others: ToolKey[] }
  // A suggestion: the first tool, then any others, with no tool listed twice.
  | { help: HelpLevel; first: ToolKey; others: ToolKey[] };

function allTools(): ToolKey[] {
  return groupTools().flatMap((group) => group.tools.map((tool) => tool.key));
}

export function quizView(answers: QuizAnswers): QuizView {
  let result: QuizResult;
  try {
    result = quizResult(answers);
  } catch {
    // A mistake in the page must never hide help from someone with an urgent need,
    // so 2-1-1 goes first, above every tool.
    return { help: 'first', first: null, others: allTools() };
  }

  const { startingGroup, firstTool, secondTool, help } = result;
  if (startingGroup === null || firstTool === null) return { help, first: null, others: allTools() };

  const others = [...(secondTool ? [secondTool] : []), ...GROUP_TOOLS[startingGroup]];
  return { help, first: firstTool, others: [...new Set(others)].filter((key) => key !== firstTool) };
}

// All user-facing wording lives here so it can be reviewed, and later
// translated, without touching the code.
//
// Wording is written inside single quotes, so an apostrophe needs a backslash
// before it: 'you don\'t'. Without one, the text ends early and the site
// won't build. Visitors never see the backslash.

export const text = {
  site: {
    name: 'Financial Wellness',
    titleSeparator: ' – ',
    home: 'Home',
    breadcrumbLabel: 'Breadcrumb',
    skipLink: 'Skip to main content',
    footer: 'Free and open source. This site is for education only and is not financial advice.',
    counting: 'Visits are counted as totals, with no cookies. Nothing you type into a tool is sent.',
    sourceCode: 'See the source code',
  },
  home: {
    title: 'Financial Wellness',
    description: 'Free, plain-language tools for understanding money.',
    heading: 'Understand your money, one step at a time',
    intro: 'Free, plain-language tools with no ads and no sign-up.',
    // The 2-1-1 line under the intro. The link and the words after it are the budget tool's, in budgetTool.help.
    helpLead: 'Need help with rent, food or bills today?',
    helpBeforeLink: 'Dial 2-1-1 or visit ',
    toolsHeading: 'Know what you\'re looking for?',
    allToolsLink: 'See all tools',
  },
  // The home page quiz. The questions and answers come from docs/decisions/home-page-quiz.md,
  // and each answer is named by its id in src/lib/quiz.ts.
  quiz: {
    heading: 'Not sure where to start?',
    // Counts the urgent needs question and the six scored ones.
    intro: 'Answer seven short questions for a rough idea of where you might start. It\'s a guide, not a measurement. Skip any you like. Your answers never leave this page.',
    startButton: 'Start the questions',
    // The same button's label while the quiz is open, because pressing it then closes the quiz.
    hideButton: 'Hide the questions',
    needsJavaScript: 'This quiz needs JavaScript. Please turn it on in your browser, or pick a tool below.',
    preferNot: 'Prefer not to say',
    urgent: {
      question: 'Is any of these happening now?',
      hint: 'Tick any that apply. Choosing "None of these" or "Prefer not to say" clears the other boxes.',
      answers: {
        housing: 'Worry about losing housing in the next month',
        food: 'Running out of food, or worry about it, without money to get more',
        utilities: 'A gas, electric, or water shutoff, or a shutoff notice',
        none: 'None of these',
      },
    },
    questions: {
      'in-and-out': {
        question: 'In a usual month, how does what comes in compare with what goes out?',
        answers: {
          'less-goes-out': 'Less goes out',
          'about-the-same': 'About the same',
          'more-goes-out': 'More goes out',
        },
      },
      'bills-on-time': {
        question: 'How often are bills paid on time?',
        answers: { all: 'All', most: 'Most', some: 'Some', 'few-or-none': 'Few or none' },
      },
      'surprise-expense': {
        question: 'If a $400 expense came up tomorrow, how would you cover it?',
        answers: {
          'cash-or-savings': 'Cash or savings',
          'card-paid-next-month': 'A credit card paid off next month',
          'borrow-or-card-balance': 'Borrowing or a card balance',
          'could-not-cover': 'Couldn\'t cover it',
        },
      },
      'savings-cover': {
        question: 'About how long could savings cover your usual costs?',
        answers: {
          none: 'None',
          'under-1-month': 'Under a month',
          '1-to-2-months': '1–2 months',
          '3-to-5-months': '3–5 months',
          '6-months-or-more': '6 months or more',
        },
      },
      debt: {
        question: 'How does your debt feel right now?',
        answers: {
          'no-debt': 'No debt',
          manageable: 'Manageable',
          'hard-to-keep-up': 'Hard to keep up with',
          'more-than-can-handle': 'More than I can handle',
        },
      },
      'long-term-goal': {
        question: 'Are you putting money toward a longer-term goal, such as retirement or a home?',
        answers: { regularly: 'Regularly', 'now-and-then': 'Now and then', 'not-now': 'Not right now' },
      },
    },
    button: 'See where you might start',
    resultsHeading: 'Where you might start',
    // 2-1-1 wording. The link itself is the budget tool's, in budgetTool.help.
    helpFirst: 'If you need help now with housing, food, or utilities, you can dial 2-1-1 or visit ',
    helpBeside: 'If money is tight right now, you can also find help by dialing 2-1-1 or visiting ',
    helpAfter: '. It works in most of the US.',
    firstHeading: 'A tool to try first',
    othersHeading: 'Other tools that may help',
    allHeading: 'All the tools',
    tooFew: 'There are not enough answers to suggest a starting place, so here are all the tools. Pick any that interests you.',
    allToolsLink: 'See all tools on the tools page',
  },
  // The two questions under each tool's results. Answers are counted as totals (see src/lib/count.ts).
  feedback: {
    heading: 'Tell us how it went',
    helpful: {
      question: 'Was this helpful?',
      yes: 'Yes',
      no: 'No',
    },
    goal: {
      question: 'Have you moved on to a new money goal since you started using this site?',
      hint: 'This question is optional. You can skip it.',
      yes: 'Yes',
      notYet: 'Not yet',
    },
    thanks: 'Thank you for letting us know.',
    note: 'Answers are counted as totals. There are no cookies, and the numbers you typed are never sent.',
    quizNote: 'Answers are counted as totals. There are no cookies, and your quiz answers are never sent.',
  },
  // Card wording for each tool in src/lib/tools.ts, found by the tool's key.
  toolList: {
    credit: {
      title: 'How your credit score affects what you pay',
      summary: 'See what the same car loan can cost at different credit scores.',
    },
    debt: {
      title: 'Paying down debt or building savings',
      summary: 'See what happens when extra money goes toward debt, savings, or both.',
    },
    budget: {
      title: 'Where your money goes each month',
      summary: 'See what comes in, what goes out, and what is left, using your own numbers.',
    },
    'savings-goal': {
      title: 'How long a savings goal could take',
      summary: 'See how many months a goal could take at different monthly amounts, using your own numbers.',
    },
  },
  toolsPage: {
    title: 'Tools',
    description: 'All of the free tools, listed from the basics to planning ahead.',
    crumb: 'Tools',
    intro:
      'Each tool lets you try your own numbers. Nothing you type is sent anywhere. Some tools let you choose to keep your numbers on your own device.',
    groups: {
      'getting-started': {
        name: 'Getting started',
        description: 'Understanding the basics.',
      },
      'building-habits': {
        name: 'Building habits',
        description: 'Everyday choices with your money.',
      },
      'planning-ahead': {
        name: 'Planning ahead',
        description: 'Longer-term goals.',
      },
    },
  },
  // The page shown for an address that doesn't exist (src/pages/404.astro).
  notFound: {
    title: 'Page not found',
    description: 'This page doesn\'t exist on the site.',
    heading: 'This page doesn\'t exist',
    body: 'The address may have a typo, or the link you followed may be out of date.',
    homeLink: 'Go to the home page',
    toolsLink: 'See all tools',
  },
  debtTool: {
    title: 'Paying down debt or building savings',
    description: 'See what happens when extra money goes toward debt, savings, or both.',
    lesson: {
      title: 'Lesson: how interest works on debt and on savings',
      paragraphs: [
        'Debt and savings both use interest, but it works in opposite directions. When you owe money, the lender charges you interest, which is a percentage of what you still owe. The longer a balance stays, the more that adds up. When you save, the bank pays you interest, a percentage of what you have saved.',
        'If you have extra money each month, you can put it toward debt, into savings, or some of each. Money paid toward debt lowers the balance that interest is charged on. Money put into savings builds a cushion and earns a little interest of its own. The two rates are often different sizes, which is why the rates you enter below matter.',
        'A cushion matters because life is unpredictable. A car repair or a medical bill can show up at any time. Without savings, that cost may land on a credit card and add to the debt, along with its interest. With some savings set aside, it may not. The tool below lets you see both paths with your own numbers.',
      ],
    },
    noRightAnswer: 'There is no single right answer. This tool shows what can happen, and the choice is yours.',
    formHeading: 'Try your numbers',
    privacy: 'Your numbers stay on your device. Nothing you type here is saved or sent anywhere.',
    examples: 'The starting numbers are examples. Replace them with your own.',
    debtGroup: 'Your debt',
    savingsGroup: 'Your savings',
    extraGroup: 'Extra money and surprises',
    debtLabel: 'What you owe ($)',
    debtRateLabel: 'Interest rate (%)',
    minimumLabel: 'Minimum monthly payment ($)',
    extraLabel: 'Extra you have each month ($)',
    extraHint: 'This is the money on top of your minimum payment.',
    savingsLabel: 'Savings you have now ($)',
    savingsRateLabel: 'Interest rate (%)',
    surpriseLabel: 'Surprise expense ($), optional',
    surpriseHint: (month: number) => `This could be a car repair or medical bill. It arrives in month ${month}.`,
    resultsHeading: 'What could happen',
    tableCaption: 'Three ways to use your extra money',
    tableCaptionMonths: (months: number) => `Three ways to use your extra money, with savings shown after ${months} months`,
    planColumn: 'Where the extra goes',
    debtFreeColumn: 'Debt paid off in',
    interestColumn: 'Interest you pay',
    savingsColumn: 'Savings',
    planNames: {
      debt: 'All to debt',
      split: 'Half and half',
      savings: 'All to savings',
    },
    monthCount: (months: number) => `${months} ${months === 1 ? 'month' : 'months'}`,
    notPaidOff: (months: number) => `Not in ${months} months`,
    empty: '—',
    needsJavaScript: 'This tool needs JavaScript. Please turn it on in your browser to see the results.',
    summary: (saved: string, months: number) =>
      months > 0
        ? `Putting all the extra toward debt pays about ${saved} less in interest than putting it all into savings, and the debt ends ${months} ${months === 1 ? 'month' : 'months'} sooner.`
        : `Putting all the extra toward debt pays about ${saved} less in interest than putting it all into savings.`,
    summaryClose: 'With these numbers, all three plans pay about the same interest.',
    summaryNoExtra: 'With no extra money each month, all three plans are the same.',
    summaryNotAllPaid: (owed: string, months: number) =>
      `With all the extra going into savings, the minimum payment alone doesn't pay off the debt. After ${months} months, about ${owed} would still be owed, and it would keep growing.`,
    summarySurprise: (surprise: string, month: number, onDebt: string, onSavings: string) =>
      `The ${surprise} surprise in month ${month} adds ${onDebt} to the debt with all the extra going toward debt, and ${onSavings} with it all going into savings.`,
    paymentTooLow: (interest: string) =>
      `The debt charges about ${interest} in interest each month. A total payment at or below that doesn't shrink the debt, so no plan can pay it off.`,
    fixFields: 'Please check the fields marked above.',
    invalidDebt: 'Please enter what you owe, as an amount greater than zero.',
    invalidMinimum: 'Please enter a payment greater than zero.',
    invalidAmount: 'Please enter an amount of zero or more.',
    invalidRate: 'Please enter a rate between 0 and 100.',
    aboutHeading: 'About these numbers',
    aboutTable:
      'The table only shows money. It can\'t show how it feels to have a cushion, or what else a surprise bill could lead to, such as late fees.',
    aboutLimits: 'This is an estimate, and it assumes:',
    assumptions: [
      'Your rates and payments stay the same.',
      'You don\'t borrow more, apart from any part of the surprise that savings can\'t cover.',
      'Once the debt is gone, all the money you were paying toward it goes into savings.',
      'The minimum payment doesn\'t change. On many credit cards it falls as the balance falls.',
    ],
    aboutRates:
      'The starting rates are national averages, so yours may be higher or lower. Some savings accounts pay more than the average.',
    sourceLabel: 'Source:',
    lastChecked: (date: string) => `Last checked ${date}.`,
  },
  budgetTool: {
    title: 'Where your money goes each month',
    description: 'See what comes in, what goes out, and what is left each month, using your own numbers.',
    lesson: {
      title: 'Lesson: a budget is a plan for your money',
      paragraphs: [
        'A budget is a plan for your money, not a judgment of it. It is a way to see where your money goes, so that you can decide what to do with it. Seeing the picture does not mean you did something wrong, and many costs are not up to you.',
        'Some costs stay the same every month, such as rent. Others change, such as groceries, power in winter, or a car repair. Costs that change are easier to plan for once you have looked at a few months and picked a typical amount.',
        'Pay that comes every week or every two weeks does not line up neatly with bills that come once a month. Some months have an extra payday, and some bills come only once a year. This tool turns everything into a monthly amount, so you don\'t have to do that math yourself.',
      ],
    },
    privacy:
      'Your numbers stay on your device. They are never sent anywhere, and they are only kept if you tick the box below.',
    save: {
      label: 'Remember my numbers on this device',
      warning: 'Don\'t use this on a shared or public computer.',
      restored: 'These are the numbers you saved on this device. Untick the box to erase them.',
      saved: 'Saved on this device',
      erased: 'Saved numbers erased',
      saveFailed: 'Your numbers could not be saved, so remembering has been turned off. The tool still works.',
      eraseFailed:
        'Your saved numbers could not be erased. You can clear this site\'s data in your browser settings.',
      unavailable:
        'Your browser is not letting this site keep anything, so remembering numbers is not available. The tool works the same without it.',
    },
    startsEmpty: 'The tool starts empty, because only you know your numbers. Leave a line blank if it does not apply to you.',
    formHeading: 'Try your numbers',
    incomeHeading: 'Money coming in',
    costsHeading: 'Money going out',
    ownCostsHeading: 'Your own costs',
    ownCostsIntro: 'If a cost is not in the list above, you can add up to three of your own.',
    amountLabel: 'Amount ($)',
    frequencyLabel: 'How often',
    frequencies: {
      week: 'Every week',
      'two-weeks': 'Every two weeks',
      'twice-a-month': 'Twice a month',
      month: 'Every month',
      year: 'Once a year',
    },
    // The line names are also used in the table, so each one is short.
    lines: {
      pay: { name: 'Pay from work', hint: 'What you take home after taxes and other deductions.' },
      'other-income': {
        name: 'Other money coming in',
        hint: 'For example, benefits, child support, or side work.',
      },
      housing: { name: 'Housing', hint: 'Rent or mortgage.' },
      utilities: { name: 'Utilities', hint: 'Power, water, and heat.' },
      food: { name: 'Food and groceries' },
      transportation: { name: 'Transportation' },
      debt: { name: 'Debt payments' },
      childcare: { name: 'Childcare' },
      health: { name: 'Health care' },
      phone: { name: 'Phone and internet' },
      savings: { name: 'Savings' },
      'everything-else': { name: 'Everything else' },
    },
    ownCostLegend: (position: number) => `Your own cost ${position}`,
    ownCostFallback: (position: number) => `your own cost ${position}`,
    ownCostNameLabel: 'Name of this cost',
    ownCostNameHint: 'For example, pet care.',
    addCost: 'Add a cost',
    removeCost: 'Remove',
    removeCostNamed: (name: string) => `Remove ${name}`,
    costAdded: 'Cost added',
    costRemoved: (name: string) => `${name} removed`,
    limitReached: 'Three is the most. Remove one to add another.',
    invalidAmount: 'Please enter an amount of zero or more, using numbers only.',
    resultsHeading: 'Your month',
    needsJavaScript: 'This tool needs JavaScript. Please turn it on in your browser to see the results.',
    emptyResults:
      'Add some amounts above. This area will then show how much comes in and goes out each month, what is left, and each line\'s share of your income.',
    summary: (moneyIn: string, moneyOut: string, left: string) =>
      `Each month, about ${moneyIn} comes in and about ${moneyOut} goes out. That leaves about ${left}.`,
    summaryEven: (moneyIn: string, moneyOut: string) =>
      `Each month, about ${moneyIn} comes in and about ${moneyOut} goes out. These are about the same, so nothing is left over.`,
    summaryShortfall: (shortfall: string, moneyIn: string, moneyOut: string) =>
      `Each month, about ${shortfall} more is going out than coming in. About ${moneyIn} comes in and about ${moneyOut} goes out.`,
    summaryNoIncome: (moneyOut: string) =>
      `About ${moneyOut} goes out each month. Add money coming in to see what is left, and each line's share of your income.`,
    help: {
      before: 'If paying bills is hard right now, you can find help by dialing 2-1-1 or visiting ',
      linkText: '211.org',
      linkUrl: 'https://211.org',
      after: '. It works in most of the US.',
    },
    problemFields: 'Lines marked above with a problem are left out until you fix them.',
    incomeTableCaption: 'Money coming in, as a monthly amount',
    costsTableCaption: 'Money going out, as a monthly amount',
    lineColumn: 'Line',
    monthlyColumn: 'Per month',
    shareColumn: 'Share of income',
    totalRow: 'Total',
    leftRow: 'Left over',
    leftRowShort: 'More going out than coming in',
    lessThanOnePercent: 'Less than 1%',
    noIncomeNote: 'Shares of income appear once you add money coming in.',
    aboutHeading: 'About these numbers',
    aboutIntro: 'This tool shows only your own numbers. It does not compare you with any rule or target, because every situation is different.',
    assumptions: [
      'Amounts paid every week or every two weeks are turned into a monthly average, using 52 weeks, or 26 two-week periods, in a year. Some months have an extra payday.',
      'Amounts paid once a year are divided by 12.',
      'Money is added up before it is rounded, so the totals are not thrown off by rounding.',
      'The tool does not take out taxes or fees. It uses the amounts you type.',
    ],
  },
  savingsGoalTool: {
    title: 'How long a savings goal could take',
    description: 'See how many months a savings goal could take at different monthly amounts, using your own numbers.',
    lesson: {
      title: 'Lesson: why a savings goal helps',
      paragraphs: [
        'Saving can feel vague until it has a goal. A goal turns "I should save" into something you can see coming: an amount, and a rough idea of how long it could take. Seeing that time in months can make it feel real, and a goal in sight is easier to keep going toward than one that feels endless.',
        'Small, regular amounts add up. A first goal can be a small one, and reaching it counts. Putting the same amount aside each month is simple to plan around, and it lets you see how much the time changes if the amount changes a little.',
        'A cushion is there to be used. If a real cost comes up and you dip into your savings, that is your savings doing their job, not you failing. The goal can simply move back a little.',
      ],
    },
    formHeading: 'Try your numbers',
    privacy: 'Your numbers stay on your device. Nothing you type here is saved or sent anywhere.',
    startsEmpty: 'The tool starts empty, because only you know your goal and what you could put aside.',
    goalLabel: 'Your savings goal ($)',
    savedLabel: 'Already saved toward it ($)',
    savedHint: 'Leave this blank if you are starting from nothing.',
    monthlyLabel: 'What you could save each month ($)',
    resultsHeading: 'How long it could take',
    needsJavaScript: 'This tool needs JavaScript. Please turn it on in your browser to see the results.',
    emptyResults:
      'Enter your goal and what you could save each month. This area will then show how many months it could take, and about when you would get there.',
    // Amounts and times in the sentences below are filled in by the page.
    summary: (monthly: string, goal: string, time: string, when: string) =>
      `At ${monthly} a month, you'd reach ${goal} in ${time}, around ${when}.`,
    // Shown under the large number of months. `years` is added from 24 months up.
    answerWhen: (when: string, years: string | null) => (years === null ? `around ${when}` : `${years}, around ${when}`),
    summaryReached: (saved: string, goal: string) =>
      `You've already reached this goal: you have ${saved} saved, and the goal is ${goal}.`,
    summaryNoDeposit: (goal: string) =>
      `Without putting money in each month, the goal of ${goal} can't be reached. Enter a monthly amount to see how long it could take.`,
    summaryTooLong: (monthly: string, goal: string) =>
      `At ${monthly} a month, it would take more than 50 years to reach ${goal}. The table shows how the time changes with other amounts.`,
    fixFields: 'Please check the marked fields.',
    invalidGoal: 'Please enter a goal greater than zero, using numbers only.',
    invalidSaved: 'Please enter an amount of zero or more, using numbers only, or leave it blank.',
    invalidMonthly: 'Please enter an amount of zero or more, using numbers only.',
    tableCaption: 'How long the goal could take at different monthly amounts',
    monthlyColumn: 'Saved each month',
    timeColumn: 'Time to reach the goal',
    reachedColumn: 'Month reached',
    yourAmount: '(your amount)',
    // Matches the 50-year limit (600 months) in src/lib/savings-goal.ts.
    tooLong: 'More than 50 years',
    empty: '—',
    monthCount: (months: number) => `${months} ${months === 1 ? 'month' : 'months'}`,
    // Years are approximate, to the nearest half year, so a half is written ½.
    yearsApprox: (years: number) =>
      `about ${Number.isInteger(years) ? years : `${Math.floor(years)}½`} years`,
    aboutHeading: 'About these numbers',
    aboutIntro: 'This is an estimate. It assumes:',
    assumptions: [
      'You put the same amount aside every month, and take nothing out.',
      'Interest is left out. At a typical savings rate it would shorten the time only slightly, so leaving it out keeps the result on the cautious side.',
      'Months are always rounded up, so the time shown is never shorter than it would really take.',
      'The month shown counts forward from the current month. It is a guide, not an exact day.',
    ],
    debtLink: {
      before: 'If you also carry debt, ',
      linkText: 'the debt and savings tool',
      linkUrl: '/debt-or-emergency-fund/',
      after: ' shows what happens when extra money goes toward debt, savings, or both.',
    },
  },
  creditTool: {
    title: 'How your credit score affects what you pay',
    description: 'See what the same car loan can cost at different credit scores.',
    lesson: {
      title: 'Lesson: what a credit score is, and why rates differ',
      paragraphs: [
        'When you borrow money, you pay extra for it. That extra is called interest. A credit score is a number that summarizes your borrowing history, such as whether past loans and cards were paid on time and how much of your available credit you use.',
        'A lender can\'t know ahead of time whether a loan will be repaid, so many lenders use credit scores to estimate that risk. A higher score usually points to lower risk, and lenders often offer lower rates to match. A lower score usually points to higher risk, and lenders often charge higher rates to make up for it. Every lender weighs scores in its own way, so rates can differ from place to place.',
        'A rate that looks only a little higher can add up. Interest is charged every month on what you still owe, so over the life of a loan a small difference in the rate becomes a real difference in the total cost. The tool below shows this with your own numbers.',
      ],
    },
    dignity: 'A credit score is a measure of borrowing history. It says nothing about your worth.',
    formHeading: 'Try a loan',
    privacy: 'Your numbers stay on your device. Nothing you type here is saved or sent anywhere.',
    amountLabel: 'Loan amount ($)',
    monthsLabel: 'Loan length',
    monthsOption: (months: number) => `${months} months (${months / 12} years)`,
    vehicleLabel: 'Car type',
    vehicleNew: 'New',
    vehicleUsed: 'Used',
    ownRateLabel: 'Your own interest rate (%), optional',
    ownRateHint: 'If you have a real offer, enter its APR to compare it.',
    resultsHeading: 'What this loan could cost',
    tableCaption: 'Estimated cost of this loan at average interest rates for each credit score range',
    scoreColumn: 'Credit score',
    rateColumn: 'Average rate (APR)',
    paymentColumn: 'Monthly payment',
    interestColumn: 'Total interest',
    ownRateRow: 'Your rate',
    empty: '—',
    needsJavaScript: 'This calculator needs JavaScript. Please turn it on in your browser to see the results.',
    summary: (difference: string, highScores: string, lowScores: string) =>
      `With these average rates, this loan costs about ${difference} more in interest for someone with a ${lowScores} score than for someone with a ${highScores} score.`,
    ownRateSummary: (rate: string, interest: string) => `At your rate of ${rate}, total interest is ${interest}.`,
    invalidAmount: 'Please enter a loan amount greater than zero.',
    invalidRate: 'Please enter an interest rate between 0 and 100, or leave it blank.',
    aboutHeading: 'About these numbers',
    aboutRates: (period: string, scoreModel: string) =>
      `These are national averages for ${period}, using ${scoreModel} scores. They are not loan offers, and your rate may be higher or lower.`,
    aboutFactors:
      'Lenders also look at your income, your down payment, the car, and the loan length. There are several kinds of credit score, so yours may vary depending on which one you see.',
    sourceLabel: 'Source:',
    lastChecked: (date: string) => `Last checked ${date}.`,
  },
};

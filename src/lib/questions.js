export const QUESTIONS = [
  {
    id: 1,
    text: 'What is the primary objective of this investment?',
    tag: 'Objective',
    tagClass: '',
    cols: 2,
    multi: true,
    options: [
      { label: 'Regular Income / Emergency Corpus', score: 1 },
      { label: 'Tax Planning / Capital Protection', score: 2 },
      { label: 'House Purchase / Child Education', score: 2 },
      { label: 'Retirement Planning', score: 3 },
      { label: 'Wealth Creation', score: 3 },
    ],
  },
  {
    id: 2,
    text: 'How long can you remain invested without needing this money?',
    tag: 'Horizon',
    tagClass: 'horizon',
    cols: 2,
    options: [
      { label: 'Less than 3 years', score: 1 },
      { label: '3–5 years', score: 2 },
      { label: '5–7 years', score: 2 },
      { label: '7–10 years', score: 3 },
      { label: 'More than 10 years', score: 3 },
    ],
  },
  {
    id: 3,
    text: 'If your investment falls by 20% during a market correction, what would you do?',
    tag: 'Behaviour',
    tagClass: 'risk',
    cols: 1,
    options: [
      { label: 'Redeem Immediately', score: 1 },
      { label: 'Wait for Recovery', score: 2 },
      { label: 'Invest More', score: 3 },
    ],
  },
  {
    id: 4,
    text: 'What percentage decline in portfolio value can you comfortably tolerate?',
    tag: 'Risk Tolerance',
    tagClass: 'risk',
    cols: 2,
    options: [
      { label: '5%', score: 1 },
      { label: '10%', score: 2 },
      { label: '20%', score: 3 },
      { label: 'More than 20%', score: 3 },
    ],
  },
  {
    id: 5,
    text: 'Which investment products have you invested in previously?',
    tag: 'Experience',
    tagClass: '',
    cols: 2,
    multi: true,
    options: [
      { label: 'Savings Account / FD only', score: 1 },
      { label: 'Mutual Funds / Gold', score: 2 },
      { label: 'Stocks / Bonds / NCDs', score: 2 },
      { label: 'PMS / Advanced Products', score: 3 },
    ],
  },
  {
    id: 6,
    text: 'What is your approximate monthly surplus available for future investments?',
    tag: 'Capacity',
    tagClass: '',
    custom: 'numeric',
    // Score derived from typed value: <25000→1, 25000-100000→2, >100000→3
  },
  {
    id: 7,
    text: 'Which statement best describes your investment behaviour?',
    tag: 'Philosophy',
    tagClass: 'risk',
    cols: 1,
    options: [
      { label: 'Capital Protection — safety above all', score: 1 },
      { label: 'Balance Between Growth & Safety', score: 2 },
      { label: 'Growth More Important Than Safety', score: 3 },
      { label: 'Maximum Wealth Creation — I can take risk', score: 3 },
    ],
  },
  {
    id: 8,
    text: 'Which concern worries you the most about your investments?',
    tag: 'Concern',
    tagClass: '',
    cols: 2,
    options: [
      { label: 'Market Volatility', score: 1 },
      { label: 'Inflation Eroding Wealth', score: 2 },
      { label: 'Retirement Corpus / Taxation', score: 2 },
      { label: 'Missing Growth Opportunities', score: 3 },
    ],
  },
  {
    id: 9,
    text: 'What annual return expectation do you have from this investment?',
    tag: 'Expectation',
    tagClass: '',
    cols: 2,
    options: [
      { label: '8–10% (FD-like, steady)', score: 1 },
      { label: '10–12% (moderate growth)', score: 2 },
      { label: '12–15% (above market)', score: 3 },
      { label: 'Above 15% (aggressive)', score: 3 },
    ],
  },
  {
    id: 10,
    text: 'How frequently would you like portfolio reviews with your advisor?',
    tag: 'Engagement',
    tagClass: '',
    cols: 1,
    options: [
      { label: 'Monthly', score: 3 },
      { label: 'Quarterly', score: 3 },
      { label: 'Half-Yearly', score: 2 },
      { label: 'Annually', score: 1 },
    ],
  },
]

export const PROFILES = {
  Conservative: {
    range: [10, 16],
    tagline: 'Capital preservation is the priority. This client prefers stability, minimal volatility, and reliable returns.',
    allocText: '60% Debt | 25% Hybrid | 15% Large Cap Equity',
    alloc: [
      { label: 'Debt / Fixed Income', pct: 60, color: '#383084' },
      { label: 'Hybrid / Balanced', pct: 25, color: '#de4d7a' },
      { label: 'Large Cap Equity', pct: 15, color: '#f7c02b' },
    ],
    insights: [
      { dot: 'good', text: 'Suitable for short-term goals (1–3 years), retired clients, first-time investors' },
      { dot: 'good', text: 'Recommended: Liquid funds, ultra short-term debt, conservative hybrid funds' },
      { dot: 'warn', text: 'Inflation risk: Returns may not significantly beat inflation over long periods' },
    ],
  },
  Moderate: {
    range: [17, 21],
    tagline: 'Balanced approach — comfortable with moderate market fluctuations in pursuit of steady, above-inflation returns.',
    allocText: '40% Large Cap | 25% Flexi Cap/Hybrid | 25% Debt | 10% Mid Cap',
    alloc: [
      { label: 'Large Cap Equity', pct: 40, color: '#383084' },
      { label: 'Flexi Cap / Hybrid', pct: 25, color: '#de4d7a' },
      { label: 'Debt / Corporate Bond', pct: 25, color: '#f7c02b' },
      { label: 'Mid Cap', pct: 10, color: '#8884a8' },
    ],
    insights: [
      { dot: 'good', text: 'Suitable for 3–7 year goals, building retirement corpus, HNI balanced portfolios' },
      { dot: 'good', text: 'Recommended: Large cap, flexi cap, corporate bond, balanced advantage funds' },
      { dot: 'warn', text: 'Review allocation if market drawdown exceeds 15%' },
    ],
  },
  Growth: {
    range: [22, 26],
    tagline: 'Growth-focused investor willing to accept higher short-term volatility for superior long-term wealth creation.',
    allocText: '30% Large Cap | 30% Mid Cap | 20% Flexi Cap | 15% Small Cap | 5% Debt',
    alloc: [
      { label: 'Large Cap Equity', pct: 30, color: '#383084' },
      { label: 'Mid Cap Equity', pct: 30, color: '#de4d7a' },
      { label: 'Flexi Cap', pct: 20, color: '#f7c02b' },
      { label: 'Small Cap / Debt', pct: 20, color: '#8884a8' },
    ],
    insights: [
      { dot: 'good', text: 'Suitable for 5–10 year horizon, wealth accumulation, experienced equity investors' },
      { dot: 'good', text: 'Recommended: Large + mid cap, flexi cap, small cap (satellite), ELSS' },
      { dot: 'risk', text: 'Must be prepared for 25–35% drawdowns during bear markets' },
    ],
  },
  Aggressive: {
    range: [27, 30],
    tagline: 'Maximum wealth creation. Experienced, long horizon, can absorb significant short-term volatility.',
    allocText: '40% Mid+Small Cap | 35% Large+Flexi Cap | 15% Thematic | 10% International/Debt',
    alloc: [
      { label: 'Mid & Small Cap', pct: 40, color: '#383084' },
      { label: 'Large Cap / Flexi Cap', pct: 35, color: '#de4d7a' },
      { label: 'Thematic / Sectoral', pct: 15, color: '#f7c02b' },
      { label: 'International / Debt', pct: 10, color: '#8884a8' },
    ],
    insights: [
      { dot: 'good', text: 'Suitable for 7–10+ year horizon, HNI wealth creation, sophisticated investors' },
      { dot: 'good', text: 'Recommended: Mid cap, small cap, flexi cap, international funds, sectoral ETFs' },
      { dot: 'risk', text: 'Portfolio may see 40%+ drawdowns. Must not panic-redeem during corrections.' },
    ],
  },
}

export function scoreToProfile(score) {
  for (const [name, p] of Object.entries(PROFILES)) {
    if (score >= p.range[0] && score <= p.range[1]) return name
  }
  return 'Moderate'
}

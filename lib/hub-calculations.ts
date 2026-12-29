export const calculatorGroups = [
  { title: 'Build a corpus', description: 'Explore regular and one-time investing.', tools: ['SIP', 'Step-up SIP', 'Lumpsum', 'Goal-based investment'] },
  { title: 'Draw an income, or move money', description: 'Illustrate withdrawals and staged transfers.', tools: ['SWP', 'STP'] },
  { title: 'Fixed income and small savings', description: 'Understand deposits, savings and bond arithmetic.', tools: ['FD', 'RD', 'PPF', 'NPS', 'Bond yield'] },
  { title: 'Plan for the long run', description: 'Allow for retirement and changing purchasing power.', tools: ['Retirement', 'Inflation'] },
  { title: 'Measure what you earned', description: 'Compare starting and ending values.', tools: ['CAGR', 'Mutual fund returns'] },
];
export type Inputs = Record<string, number>;
const annuity = (payment: number, monthlyRate: number, months: number) => monthlyRate === 0 ? payment * months : payment * ((1 + monthlyRate) ** months - 1) / monthlyRate * (1 + monthlyRate);
export function calculate(tool: string, v: Inputs): { label: string; value: number; percent?: boolean }[] {
  const n = Math.round(v.years * 12), r = v.rate / 1200;
  const result = (label: string, value: number) => ({ label, value });
  if (tool === 'CAGR' || tool === 'Mutual fund returns') return [result('Total gain', v.end - v.amount), { label: 'Annualised return', value: ((v.end / v.amount) ** (1 / v.years) - 1) * 100, percent: true }];
  if (tool === 'Bond yield') {
    // Annual coupons, whole years to maturity and redemption at face value.
    const price = (yieldRate: number) => { let pv = 0; for (let t = 1; t <= v.years; t++) pv += v.face * v.rate / 100 / (1 + yieldRate) ** t; return pv + v.face / (1 + yieldRate) ** v.years; };
    let low = -0.99, high = 1;
    while (price(high) > v.amount && high < 1e8) high *= 2;
    for (let i = 0; i < 150; i++) { const mid = (low + high) / 2; if (price(mid) > v.amount) low = mid; else high = mid; }
    return [{ label: 'Current yield', value: v.face * v.rate / v.amount, percent: true }, { label: 'Yield to maturity', value: (low + high) / 2 * 100, percent: true }];
  }
  if (tool === 'Inflation') return [result('Future cost', v.amount * (1 + v.rate / 100) ** v.years), result('Purchasing power of today’s amount', v.amount / (1 + v.rate / 100) ** v.years)];
  if (tool === 'Goal-based investment' || tool === 'Retirement') {
    const target = tool === 'Retirement' ? v.amount * 12 * (1 + v.inflation / 100) ** v.years * (1 - (1 + v.retirementRate / 100) ** (-v.retirementYears)) / (v.retirementRate / 100 || 1) : v.amount * (1 + v.inflation / 100) ** v.years;
    return [result('Target corpus', target), result('Monthly investment required', target / annuity(1, r, n))];
  }
  if (tool === 'SWP' || tool === 'STP') {
    let source = v.amount, destination = 0, withdrawn = 0;
    for (let month = 0; month < n; month++) { const payment = Math.min(source, v.monthly); source = Math.max(0, source - payment) * (1 + r); withdrawn += payment; if (tool === 'STP') destination = (destination + payment) * (1 + v.destinationRate / 1200); }
    return tool === 'STP' ? [result('Source fund balance', source), result('Destination fund balance', destination), result('Total projected value', source + destination)] : [result('Total withdrawn', withdrawn), result('Remaining corpus', source)];
  }
  let invested = v.amount, total = 0;
  if (tool === 'FD') total = v.amount * (1 + v.rate / 400) ** (v.years * 4);
  else if (tool === 'Lumpsum') total = v.amount * (1 + v.rate / 100) ** v.years;
  else if (tool === 'PPF') { invested = v.amount * v.years; for (let y = 0; y < v.years; y++) total = (total + v.amount) * (1 + v.rate / 100); }
  else {
    invested = 0;
    const monthlyRate = tool === 'RD' ? (1 + v.rate / 400) ** (1 / 3) - 1 : r;
    for (let month = 0; month < n; month++) { const payment = v.monthly * (tool === 'Step-up SIP' ? (1 + v.step / 100) ** Math.floor(month / 12) : 1); invested += payment; total = (total + payment) * (1 + monthlyRate); }
  }
  if (tool === 'NPS') return [result('Projected corpus', total), result('Illustrative annuity allocation', total * v.annuity / 100), result('Illustrative monthly pension', total * v.annuity / 100 * v.pensionRate / 1200)];
  return [result('Amount invested', invested), result('Estimated growth', total - invested), result('Projected value', total)];
}

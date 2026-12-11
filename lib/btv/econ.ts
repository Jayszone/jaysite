// Campaign economics. Every input is hypothetical. The point is the mechanism, not a prediction.
export type Camp = { name: string; creativeCost: number; budget: number; cpv: number; viewRate: number; reachProduct: number; conversion: number; aov: number; margin: number };
export const DEFAULTS: [Camp, Camp] = [
  { name: "Campaign A · inexpensive AI creative, late product introduction", creativeCost: 500, budget: 10000, cpv: 0.03, viewRate: 0.2, reachProduct: 0.1, conversion: 0.004, aov: 40, margin: 0.6 },
  { name: "Campaign B · more revision cost, earlier product introduction", creativeCost: 3000, budget: 10000, cpv: 0.03, viewRate: 0.2, reachProduct: 0.35, conversion: 0.004, aov: 40, margin: 0.6 },
];
export function calc(c: Camp) {
  const paidViews = c.cpv > 0 ? c.budget / c.cpv : 0;
  const impressions = c.viewRate > 0 ? paidViews / c.viewRate : 0;
  const exposure = paidViews * c.reachProduct;           // viewers who reach the product introduction
  const purchases = exposure * c.conversion;             // conversion among those exposed
  const revenue = purchases * c.aov;
  const totalSpend = c.budget + c.creativeCost;
  const cac = purchases > 0 ? totalSpend / purchases : Infinity;   // fully loaded: media plus creative
  const roas = c.budget > 0 ? revenue / c.budget : 0;              // revenue per media dollar
  const contribution = revenue * c.margin - totalSpend;
  return { paidViews, impressions, exposure, purchases, revenue, totalSpend, cac, roas, contribution };
}

// Product-exposure share a campaign would need to reach break-even contribution, holding everything else fixed. Null if it can't (no paid views or zero margin).
export function breakEvenReach(c: Camp) {
  const paidViews = c.cpv > 0 ? c.budget / c.cpv : 0;
  const perReach = paidViews * c.conversion * c.aov * c.margin;
  return perReach > 0 ? (c.budget + c.creativeCost) / perReach : null;
}

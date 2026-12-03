// Illustrative return model. Every input is an assumption, not a sourced hospital figure.
export type RoiInputs = { admissions: number; assistedShare: number; minutesSaved: number; laborRate: number; denialIncidence: number; preventedShare: number; netValuePerDenial: number; annualCost: number; capacityRealization: number };
export const SCENARIOS: Record<string, { label: string; note: string; inputs: RoiInputs }> = {
  base: { label: "Base", note: "The brief's default assumptions.", inputs: { admissions: 15000, assistedShare: 0.4, minutesSaved: 20, laborRate: 80, denialIncidence: 0.02, preventedShare: 0.15, netValuePerDenial: 4000, annualCost: 120000, capacityRealization: 1 } },
  conservative: { label: "Conservative", note: "Fewer cases assisted, smaller time saving, fewer denials prevented.", inputs: { admissions: 15000, assistedShare: 0.25, minutesSaved: 10, laborRate: 80, denialIncidence: 0.02, preventedShare: 0.05, netValuePerDenial: 3000, annualCost: 150000, capacityRealization: 1 } },
  upside: { label: "Upside", note: "Wider use and a larger share of denials prevented.", inputs: { admissions: 15000, assistedShare: 0.6, minutesSaved: 25, laborRate: 80, denialIncidence: 0.02, preventedShare: 0.25, netValuePerDenial: 4500, annualCost: 120000, capacityRealization: 1 } },
};
export function compute(i: RoiInputs) {
  const hours = i.admissions * i.assistedShare * i.minutesSaved / 60;
  const capacityValue = hours * i.laborRate;
  const realizedCapacity = capacityValue * i.capacityRealization;
  const preventedDenials = i.admissions * i.denialIncidence * i.preventedShare;
  const revenue = preventedDenials * i.netValuePerDenial;
  const totalValue = realizedCapacity + revenue;
  const net = totalValue - i.annualCost;
  const roi = i.annualCost ? net / i.annualCost : 0;
  // How many prevented denials per year would cover the cost with no capacity value at all.
  const breakEvenDenials = i.netValuePerDenial ? Math.max(0, (i.annualCost - realizedCapacity) / i.netValuePerDenial) : Infinity;
  return { hours, capacityValue, realizedCapacity, preventedDenials, revenue, totalValue, net, roi, breakEvenDenials };
}

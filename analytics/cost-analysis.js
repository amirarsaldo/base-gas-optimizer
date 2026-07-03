export function analyzeCost({ estimatedCost, actualCost }) {
  const delta = actualCost - estimatedCost;

  return {
    estimatedCost,
    actualCost,
    delta,
    savings: delta < 0 ? Math.abs(delta) : 0,
  };
}

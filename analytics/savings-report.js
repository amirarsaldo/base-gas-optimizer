export function createSavingsReport(items = []) {
  const totalSavings = items.reduce((sum, item) => sum + (item.savings || 0), 0);

  return {
    totalSavings,
    itemCount: items.length,
    averageSavings: items.length === 0 ? 0 : Number((totalSavings / items.length).toFixed(2)),
  };
}

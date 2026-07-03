export function getGasPriceSnapshot(prices = []) {
  if (prices.length === 0) {
    return { min: 0, max: 0, average: 0 };
  }

  const average = prices.reduce((sum, price) => sum + price, 0) / prices.length;

  return {
    min: Math.min(...prices),
    max: Math.max(...prices),
    average: Number(average.toFixed(2)),
  };
}

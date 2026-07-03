export function predictFee(history = []) {
  if (history.length === 0) {
    return 0;
  }

  const average = history.reduce((sum, value) => sum + value, 0) / history.length;
  return Number(average.toFixed(2));
}

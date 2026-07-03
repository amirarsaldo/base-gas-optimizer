export function estimateGas({ baseFee, gasLimit, priorityFee = 0 }) {
  const effectiveGasPrice = baseFee + priorityFee;
  return {
    baseFee,
    priorityFee,
    effectiveGasPrice,
    estimatedCost: effectiveGasPrice * gasLimit,
  };
}

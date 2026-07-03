export function batchTransactions(transactions, batchSize = 10) {
  const batches = [];

  for (let index = 0; index < transactions.length; index += batchSize) {
    batches.push(transactions.slice(index, index + batchSize));
  }

  return batches;
}

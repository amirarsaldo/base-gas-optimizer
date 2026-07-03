import { estimateGas } from '../optimizer/gas-estimator.js';
import { batchTransactions } from '../optimizer/tx-batcher.js';
import { findBestRoute } from '../optimizer/route-finder.js';

const example = estimateGas({ baseFee: 20, gasLimit: 21000, priorityFee: 5 });
const transactions = [1, 2, 3, 4, 5, 6];
const batches = batchTransactions(transactions, 3);
const routes = [
  { name: 'fast', estimatedCost: 120 },
  { name: 'balanced', estimatedCost: 90 },
  { name: 'cheap', estimatedCost: 70 },
];

console.log('Estimated gas:', example);
console.log('Batches:', batches);
console.log('Best route:', findBestRoute(routes));

# Gas Optimization Guide

Use this guide to structure experiments around gas price trends, batching, and route selection.

## Suggested workflow

1. Gather recent gas prices from the RPC layer.
2. Estimate transaction costs using the optimizer helpers.
3. Group transactions into batches when it reduces overhead.
4. Review cost deltas and savings reports for each run.

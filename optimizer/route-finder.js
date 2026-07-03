export function findBestRoute(routes) {
  return routes
    .slice()
    .sort((left, right) => left.estimatedCost - right.estimatedCost)[0] || null;
}

export function getNetworkStatus({ isHealthy = true, latency = 0 } = {}) {
  return {
    isHealthy,
    latency,
    status: isHealthy ? 'online' : 'degraded',
  };
}

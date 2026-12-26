// Server only. Never expose the write token through a public environment variable.
import "server-only";

export function metricsConfig() {
  const url = process.env.PORTFOLIO_REDIS_REST_URL;
  const token = process.env.PORTFOLIO_REDIS_REST_TOKEN;
  if (process.env.PORTFOLIO_METRICS !== "enabled" || !url || !token) return null;
  try {
    const endpoint = new URL(url);
    if (endpoint.protocol !== "https:" || endpoint.username || endpoint.password) return null;
    return { url: endpoint.href, token };
  } catch {
    return null;
  }
}

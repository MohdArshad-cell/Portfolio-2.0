import { allowedEvents } from "@/lib/metrics";
import { metricsConfig } from "@/lib/metrics-config";

export async function POST(request: Request) {
  const config = metricsConfig();
  if (!config) return new Response(null, {status: 404});
  const headers = request.headers;
  if (headers.get("sec-fetch-site") !== "same-origin" ||
      headers.get("sec-gpc") === "1" || headers.get("dnt") === "1") {
    return new Response(null, {status: 403});
  }
  // Accept exactly one known event in a header. No visitor text or arbitrary keys.
  const event = headers.get("x-portfolio-event");
  if (!event || !allowedEvents.has(event) || headers.has("transfer-encoding") ||
      Number(headers.get("content-length")) !== 0) return new Response(null, {status: 400});
  // Next.js can expose a stream for an empty POST. Reject any actual content.
  if (request.body) {
    const reader = request.body.getReader();
    const first = await reader.read();
    if (!first.done) {
      void reader.cancel();
      return new Response(null, {status: 400});
    }
  }
  const month = new Date().toISOString().slice(0,7);
  try {
    const result = await fetch(config.url, {
      method: "POST",
      headers: { Authorization: "Bearer " + config.token, "Content-Type": "application/json" },
      body: JSON.stringify(["HINCRBY", "portfolio:" + month, event, 1]),
      signal: AbortSignal.timeout(2000),
      redirect: "error",
      cache: "no-store",
    });
    if (result.ok && Number.isInteger((await result.json()).result)) return new Response(null, {status: 204});
  } catch {
    // Do not log request metadata or storage errors.
  }
  return new Response(null, {status: 503});
}

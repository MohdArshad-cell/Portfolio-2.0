import { readFileSync } from "node:fs";
import { join } from "node:path";

function rows(name: string) {
  const csv = readFileSync(join(process.cwd(), "public", "examples", name + ".csv"), "utf8");
  return csv.trim().split(/\r?\n/).slice(1).map(row => row.split(",").map(Number));
}

function distribution(data: number[][]) {
  const times = data.map(row => row[row.length-1]).sort((a,b) => a-b);
  const percentile = (q: number) => times[Math.ceil(q * times.length) - 1] / 1000;
  return { n: times.length, p50: percentile(.5), p95: percentile(.95), p99: percentile(.99) };
}

export function measurements() {
  const fusion = rows("fusion");
  const cache = rows("cache");
  const breaker = rows("breaker");
  return {
    fusion: { ...distribution(fusion), clients: new Set(fusion.map(r => r[0])).size,
      throughput: Math.round(fusion.length * 1e6 / fusion[0][3]) },
    cache: { ...distribution(cache), hits: cache.filter(r => r[2] === 1).length },
    breaker: distribution(breaker),
  };
}

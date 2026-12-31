export interface Load {
  traffic: number;
  serviceDown: boolean;
  databaseDown: boolean;
}

export const defaults: Load = { traffic: 80, serviceDown: false, databaseDown: false };
export const initial = { second: 0, pending: 0, failures: 0, cooldown: 0, committed: 0, retries: 0,
  event: "Redis answers reads. Kafka buffers writes for a PostgreSQL consumer." };

export function route(load: Load) {
  const accepted = Math.min(load.traffic, load.serviceDown ? 60 : 120);
  const hits = Math.round(accepted * .4);
  return { hits, writes: accepted - hits, rejected: load.traffic - accepted };
}

// One modeled second. The consumer retries the oldest uncommitted batch before new writes.
export function advance(state: typeof initial, load: Load) {
  const { writes } = route(load);
  const pending = state.pending + writes;
  const tick = { ...state, second: state.second + 1, pending, committed: 0 };
  if (state.cooldown > 0) return { ...tick, cooldown: state.cooldown - 1,
    event: "Circuit open. The consumer skips this tick while writes accumulate." };
  const retries = state.retries + Number(state.failures > 0);
  if (load.databaseDown) {
    const failures = state.failures + 1;
    return { ...tick, retries, failures, cooldown: failures >= 3 ? 3 : 0,
      event: failures >= 3 ? "Write failed. Circuit open for three seconds." :
        failures === 1 ? "Write failed. The batch stays in Kafka for retry." : "Retry failed. One more failure opens the circuit." };
  }
  const committed = Math.min(90, pending);
  return { ...initial, retries, second: tick.second, committed, pending: pending - committed,
    event: state.failures ? "Retry succeeded. Circuit closed and writes resumed." :
      pending > committed ? "Draining queued writes in arrival order." : "All queued writes committed." };
}

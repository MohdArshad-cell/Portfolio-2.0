// Times are integer milliseconds. A full token costs 1000 ticks.
export function burst(interval: number) {
  let ticks = 2000;
  let previous = 0;
  let window: number[] = [];
  const times = interval ? Array.from({length: 6}, (_, i) => i * interval) : [0,100,400,1100,2000,2100];
  return times.map((time,i) => {
    ticks = Math.min(2000, ticks + time - previous);
    previous = time;
    const bucket = ticks >= 1000;
    if (bucket) ticks -= 1000;
    window = window.filter(t => t > time - 2000);
    const sliding = window.length < 2;
    if (sliding) window.push(time);
    return {time, server: i % 2 ? "B" : "A", bucket, sliding, balance: ticks / 1000, count: window.length};
  });
}

// One burst of single-seat requests. All reads finish before any writes.
export function trace(seats: number, buyers: number, atomic: boolean) {
  const reserved = atomic ? Math.min(seats, buyers) : seats > 0 ? buyers : 0;
  function event(stage: string, detail: string, held = 0, accepted = 0, rejected = 0) {
    return {
      stage, detail, accepted, rejected, pending: buyers - accepted - rejected,
      remaining: Math.max(0, seats - held - accepted),
      oversold: Math.max(0, accepted - seats),
    };
  }
  return [
    event("Ready", "Each buyer wants one seat."),
    event("Read", `All ${buyers} requests see the same availability (${seats}).`),
    event("Reserve", atomic
      ? `The first ${reserved} requests claim seats one at a time. Each claim rechecks the balance.`
      : `${reserved} requests proceed using the original count without rechecking it.`, reserved),
    event("Commit", `${reserved} bookings are confirmed.`, 0, reserved),
    event("Reject", `${buyers - reserved} requests receive a sold-out response.`, 0, reserved, buyers - reserved),
  ];
}

---
title: "Optimistic locking versus distributed locking"
description: "Walk two buyers through the same seat purchase and locate the point where each approach detects a conflict."
date: "2026-12-26"
tags: ["Java","PostgreSQL","Redis"]
projectId: "flashtix"
---

Two requests arrive for seat S12. Both buyers see version 7. Only one can receive a confirmation. The question is how much work the second request performs before learning it lost.

## Check the version at write time

In a simplified optimistic design each buyer runs the same conditional update.

```sql
UPDATE seats
SET sold = TRUE, version = version + 1
WHERE id = 'S12' AND version = 7 AND sold = FALSE
```

The winner changes one row. After that commit the loser changes zero rows and must reread availability. A zero count could also indicate a version change unrelated to selling the seat. The response should reflect the current record.

## Coordinate earlier

For the same arrivals, a Redis lease on S12 allows the first owner to proceed and gives the second buyer a busy response. If the first transaction rolls back, the seat can still be sold. If the lease expires during a slow write, a second owner can enter. The database condition still has work to do.

## What the trace tells us

Optimistic locking lets both buyers reach the database. The lease can shed some work sooner but adds a network call, expiry behavior and owner-aware release. These are consequences of the example sequence. Choosing between them for a deployment requires measurements of conflicts, latency and abandoned attempts under the same traffic.

[Explore the stale-read race](/lab/flashtix) and [inspect the lock ownership example](/logs/flash-booking).

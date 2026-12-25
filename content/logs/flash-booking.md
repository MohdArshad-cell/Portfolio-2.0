---
title: "How I Handled Concurrent Ticket Booking Using Redis and PostgreSQL"
description: "Follow two buyers competing for the same seat and see why the lock owner matters."
date: "2026-12-25"
tags: ["Backend", "Java", "Redis"]
projectId: "flashtix"
---

A buyer clicks **Book**. The browser waits. Another buyer tries the same seat. If the first request is still running, should the second buyer see “sold out”?

In FlashTix, I separate two facts. Redis tells me whether a booking is in progress. PostgreSQL tells me whether the seat has been sold. A busy ticket can become available again if the first transaction rolls back.

## What happens when a lock expires?

Consider this illustrative sequence.

1. Ada acquires the lock for seat A12 and reads ticket version 4.
2. A pause lasts longer than the lease. Ben acquires a fresh lock and reads version 4.
3. Ada and Ben now have different lock tokens but the same view of the ticket.

An unconditional delete in Ada’s cleanup could remove Ben’s lock. I use an ownership check and deletion in the same Redis operation. Here is the shape of the release script.

```lua
if redis.call("get", KEYS[1]) == ARGV[1] then
  return redis.call("del", KEYS[1])
end
return 0
```

The key identifies the seat. The argument is the token issued for this attempt. A zero result means the caller no longer owns the key. It says nothing about the database transaction.

## Let the database settle the sale

JPA optimistic locking adds a version condition to the update. Conceptually the database receives a statement like this.

```sql
UPDATE tickets
SET status = 'SOLD', version = version + 1
WHERE id = :seat AND version = :read_version
  AND status = 'AVAILABLE'
```

If Ben commits first, the stored version becomes 5. Ada’s stale update cannot match version 4. After a conflict the application needs a fresh read before it can tell the customer what happened.

## What I look for in a load run

I start with the final database state and count successful bookings for each seat. I keep lock contention, stale writes and sold tickets separate. A fast rejection and a successful checkout use different paths, so combining their timings can hide slow writes.

The linked case study includes both test harnesses. The number of submitted requests describes the workload. Throughput requires the elapsed time and the outcomes for the same run.

---
title: "Designing a double-entry ledger in Java"
description: "Follow a 25-unit transfer through a balanced posting, a lost acknowledgement and a reversal."
date: "2026-12-26"
tags: ["Java","Payments"]
projectId: "sentinelledger"
---

A timeout arrives just after payment P7 posts. Debiting the sender again would be easy. The hard part is finding out whether the first debit already happened.

## Check the journal first

Consider two wallets with 100 and 40 units of the same currency. P7 reduces A by 25 and increases B by 25. Both entries share one transaction ID. The total remains 140. Here is a small Java guard for this two-entry example, using integer minor units.

```java
record Pair(long outgoing, long incoming) {
    Pair {
        if (outgoing >= 0 || incoming <= 0 ||
            Math.addExact(outgoing, incoming) != 0) {
            throw new IllegalArgumentException("Unbalanced transfer");
        }
    }
}
```

A balanced pair can still be a duplicate. In a persistent design I would store a unique payment ID on the transfer header and write both entries in the same database transaction. A retry with the same ID must agree on accounts, currency and amount before reusing the recorded outcome.

## Recover or reverse?

After posting, the journal says 75 and 65. A wallet might still show 100 and 40. Rebuild that projection from P7 or verify that it already includes P7. Either way, the journal stays intact.

A cancellation is a separate business decision. Record P8 with a reference to P7 and the opposite changes, +25 for A and −25 for B. Keep both pairs so an audit can explain why the balances returned to their starting values.

[Try a lost acknowledgement in SentinelLedger](/lab/sentinelledger).

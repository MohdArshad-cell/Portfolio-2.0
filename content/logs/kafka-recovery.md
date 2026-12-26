---
title: "Recovering from Kafka consumer failures"
description: "Separate lag, transient failures and malformed events with a sample notification timeline."
date: "2026-12-26"
tags: ["Kafka","Recovery"]
projectId: "streamflow"
---

The API accepted N42, yet the recent list still ends at N41. Clearing Redis is tempting. If the consumer has not persisted N42, a cache miss just reloads the old list.

## A failure timeline

In this illustrative partition, N42 arrives at offset 41. The consumer writes to MongoDB, then crashes before committing its next offset. On restart the same record can arrive again. A unique notification ID lets the handler recognize N42 and refresh the cache without inserting a duplicate.

N43 is different. Its timestamp is malformed. Repeating the same parse against the same payload cannot repair it.

## Set a retry budget

Here is a sample application policy for the exercise. These are illustrative handler settings, separate from Kafka client configuration.

```yaml
transientRetryDelaysMs: [250, 1000, 4000]
invalidPayload: park
deadLetterTopic: notifications.failed
```

Retry a transient storage error up to three times. For a malformed notification, preserve the original topic, partition, offset, event ID and failure reason in a restricted dead-letter topic. Confirm that write before advancing the source offset. Otherwise the only copy of a failed record could disappear from the recovery path.

## Replay one record first

After correcting the parser, replay N43 with its original ID. Check for one durable record and one visible notification. If later events already passed it, order the recent list by event time with a stable tie-breaker.

[Pause the StreamFlow consumer](/lab/streamflow) to see the difference between processing lag and cache eviction.

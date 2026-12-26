---
title: "Retrying webhooks during an outage"
description: "Follow one delivery from a 503 response to a half-open probe and a controlled replay."
date: "2026-12-26"
tags: ["Webhooks","Reliability"]
projectId: "eventpulse"
---

Two subscribers receive event E17. B returns 204. A returns 503. Retrying the whole fan-out would send B the same event again.

## Track each destination separately

In this teaching example the delivery key combines the event ID and subscriber ID. B is complete. A keeps its own attempt history.

- At 0 seconds A returns 503. The next attempt is due in three seconds.
- At 3 seconds A times out. Two failures open its circuit breaker.
- At 8 seconds the scheduled retry sees the open breaker. Record a skip without charging an HTTP attempt.
- At 30 seconds the half-open probe returns 503. Park A’s delivery.
- At 60 seconds an operator replays E17 after A recovers. A acknowledges with 204.

## Why keep the old ID?

A timeout leaves room for an awkward possibility. A may have applied the change and lost its response. A receiver that records E17 together with the business change can recognize the replay and return success without repeating the effect.

## Make the timeline useful

Store both the scheduled time and the actual attempt time. This separates queue delay from backoff and makes skipped calls visible. In a deployment, add jitter to avoid synchronized retries. The [EventPulse exercise](/lab/eventpulse) fixes the times so you can compare two runs. Restore A before the probe in one run and after it in the next.

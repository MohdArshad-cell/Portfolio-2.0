---
title: "Token Bucket versus Sliding Window"
description: "Run six arrivals against two shared quota policies and find the first different decision."
date: "2026-12-26"
tags: ["Redis","Rate limiting"]
projectId: "gateflow"
---

Server B accepts a request that a sliding window would reject. Both servers share state, and the nominal quota is two requests per two seconds. The difference comes from how each policy remembers time.

## Send one burst

Start with two tokens. Earn one token per second, up to a capacity of two. For the other policy, count accepted requests in the last two seconds, excluding the left boundary.

1. At 0 ms A accepts the first request. One token remains.
2. At 100 ms B accepts the second. The bucket holds 0.1 tokens.
3. At 400 ms A rejects the third. A rejected arrival spends no token and adds no window entry.
4. At 1,100 ms B has 1.1 tokens before the decision. The bucket admits the request. The window still contains both earlier successes.

## Inspect the boundary

At 2,000 ms the first window entry expires exactly. At 2,100 ms the second expires. The bucket already spent a token at 1,100 ms, so it can reject that last arrival even as the sliding window admits it.

## Choose the promise

A replenishing balance suits short bursts with a controlled long-run rate. A rolling count enforces a strict limit on any interval of the chosen length. Both need one atomic decision per shared client key across servers.

[Replay the six requests in GateFlow](/lab/gateflow), then switch to one-second spacing to see the policies agree.

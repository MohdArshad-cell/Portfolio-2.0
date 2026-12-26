---
title: "Benchmarking a Spring Boot service on localhost"
description: "Reproduce 200 sequential requests to a minimal endpoint and inspect the raw latency samples."
date: "2026-12-26"
tags: ["Java","Spring Boot","Measurement"]
projectId: "gateflow"
---

How long does a request take before adding Redis and a rate limiter? Start with a controller that returns the two characters `ok`. This separate baseline deliberately leaves out GateFlow, authentication and persistence.

## Reproduce the run

Download the [Python runner with embedded Java source](/examples/benchmark.py). It creates a temporary Maven project and binds the server to loopback on port 39178. Use a JDK, Python and Maven on your path. On Windows set MAVEN_CMD to the path of mvn.cmd if necessary.

```shell
python benchmark.py > baseline.csv
```

The recorded run used Windows, an Intel Core i5-10300H, Java 22.0.1, Maven 3.9.11, Spring Boot 3.5.9 and Python 3.13.7. One client issued 50 warm-up requests and then 200 sequential GET requests over HTTP on localhost. Each timing starts before sending and ends after reading the body. Startup and Maven dependency downloads are excluded.

## Read the samples

All 200 measured responses returned HTTP 200 with the expected body. The median was 1,399.5 microseconds. The nearest-rank 95th percentile was 3,910 microseconds, the 190th value after sorting. The range was 577 to 16,335 microseconds. [Download all 200 rows](/examples/baseline.csv).

## What to measure next

A single client waiting for each response cannot describe saturation. The client, server and other processes also shared the same machine. For a follow-up, hold the request schedule constant, enable the limiter, then separate successful responses from quota rejections. Fast rejections could otherwise make overall latency look better while fewer requests succeed.

[Compare rate-limit decisions with the same burst](/lab/gateflow).

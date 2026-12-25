---
title: "Building a Hybrid Retrieval Pipeline Using BM25 and Vector Search"
description: "A small ranking example shows how exact identifiers and paraphrases complement each other."
date: "2026-12-25"
tags: ["AI", "Python", "Search"]
projectId: "fusionrag"
---

Suppose a developer asks, “Which setting controls worker retries?” The answer lives in a configuration reference. A troubleshooting guide describes failed jobs in friendlier language. Both documents are relevant, but only one supplies the setting name.

## Two indexes over the same passages

I split documents into chunks and keep a stable identifier and source reference for each. BM25 scores terms in the question against terms in the passages. Vector retrieval finds passages with a similar meaning, even when the vocabulary changes. Using the same identifiers lets FusionRAG recognize agreement between the indexes.

Consider three sample passages.

- **A** — WORKER_RETRIES sets the maximum retry count.
- **B** — Workers try failed jobs again.
- **C** — WORKER_TIMEOUT controls the deadline.

Suppose keyword search returns A, C, B while vector search returns B, A, C. Adding raw scores would mix different scales.

## Fuse positions instead of scores

Reciprocal Rank Fusion gives a passage credit for each list in which it appears. The constant dampens the advantage of being first.

```python
def fuse(*rankings, k=60):
    scores = {}
    for ranking in rankings:
        for rank, passage in enumerate(ranking, start=1):
            scores[passage] = scores.get(passage, 0) + 1 / (k + rank)
    return sorted(scores, key=scores.get, reverse=True)

fuse(["A", "C", "B"], ["B", "A", "C"])
```

A earns first and second place. B earns first and third. C earns second and third. A leads, followed by B and C. These are illustrative rankings, not measured retrieval results.

## A citation still needs to answer the question

A cross-encoder can compare the question directly with each shortlisted passage. That extra work is useful on a short list. Running it over an entire collection would make every request expensive.

Change the question to “What is the default retry count?” Passage A is still relevant, but it never states the default. The right response is to explain that the source does not specify it. I include unanswered questions when reviewing retrieval behavior because a citation alone can make an unsupported answer look convincing.

---
title: "Reviewing an AI-generated README"
description: "Check a generated request diagram and a small documentation diff against a fictional notes service."
date: "2026-12-26"
tags: ["AI","Documentation"]
projectId: "readme-pro"
---

A generated README can make a plausible claim with no supporting code. For this review, start with a tiny sample repository.

```text
notes/
  api.py
  store.py
  requirements.txt
```

## Follow one request

The proposed diagram reads **HTTP request → api.py → store.py → SQLite**. Open the route handler first. Look for the call into storage. Then check whether the storage module actually opens a SQLite connection and whether a runtime setting can replace it.

A dependency file can help locate a library. Its presence alone does not establish the request path.

## Inspect the proposed change

```diff
- A notes app.
+ HTTP requests enter api.py.
+ store.py persists notes in SQLite.
```

Each added line now has a review target. If the SQLite backend is only a development default, qualify that second sentence before merging. If a database path is configurable, document the setting with a placeholder and omit real credentials.

## Leave a useful review

A concrete pull request comment might ask the author to identify the route that calls storage and show which configuration selects SQLite. That gives the next reviewer a way to verify the diagram after the implementation changes.

[Inspect the sample files and switch revisions](/project/readme-pro#review).

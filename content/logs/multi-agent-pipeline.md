---
title: "Separating résumé drafting from evaluation"
projectId: "careercatalyst"
date: "2026-06-15"
description: "A design example for reviewing AI-generated résumé edits against the original document."
tags: ["AI", "Python", "FastAPI", "LLMs"]
---

## The problem

Tailoring a résumé to a job description creates two competing goals. The draft should use relevant language from the job description and stay faithful to the candidate’s actual experience.

## An example review loop

This example illustrates a design choice for a résumé tool like **Career Catalyst**. The roles below describe processing steps and can share a model.

1. Draft a revision using the original résumé and the target role.
2. Compare each new claim with the candidate’s source material. Flag unsupported details and missing evidence.
3. Revise flagged passages and evaluate the revised draft again. Limit retries and send unresolved questions to the user.

For example, if a job lists Kafka but the candidate only mentions asynchronous messaging, ask which system they used. Adding Kafka automatically would turn a keyword match into a claim the candidate may be unable to support.

## What a score means

An internal rubric can help prioritize edits. Its score cannot predict how an employer’s screening software will rank the application. Let the candidate review changes before exporting the final PDF.

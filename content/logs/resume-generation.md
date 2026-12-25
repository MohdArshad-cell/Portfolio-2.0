---
title: "Designing an AI-Powered Resume Generation Pipeline Using FastAPI and LaTeX"
description: "How Career Catalyst separates evidence, content suggestions and PDF layout."
date: "2026-12-25"
tags: ["Backend", "AI", "Python", "FastAPI"]
projectId: "careercatalyst"
---

A job description mentions Kafka. The candidate’s résumé says “built an asynchronous notification service.” A model can fill that gap with a plausible technology in a fraction of a second. The candidate may have used a completely different system.

That distinction shaped how I think about Career Catalyst. The source résumé is evidence. The job description tells the system which evidence to look for.

## Keep the draft editable

FastAPI coordinates the input documents, Gemini suggestions and the rendering step. A structured intermediate representation makes it possible to compare a proposed change with its source before deciding whether to include it.

Here is a simplified example of the data I want visible during review.

```json
{
  "source": "Built an asynchronous notification service",
  "suggestion": "Developed a service for asynchronous notifications",
  "needs_confirmation": ["Kafka"]
}
```

A keyword gap can prompt a useful follow-up question. It should never silently become a candidate qualification. The earlier [review loop article](/logs/multi-agent-pipeline) describes the evaluation step in more detail.

## Give rendering a separate job

Once the candidate approves the content, Jinja2 fills a LaTeX template and Tectonic compiles the PDF. The model does not need to decide how much space belongs above an experience heading.

A small example shows why this boundary helps. A company name containing an ampersand is ordinary text to the editor but has a special meaning in LaTeX. The rendering layer needs to escape it in the correct context. Changing a template should not require generating a different résumé.

## Review the file the recruiter receives

I look for long URLs, clipped headings, broken page boundaries and text that copies out of the PDF in the wrong order. If compilation fails, the useful recovery path is to retain the reviewed fields and retry the export.

An internal compatibility score can help prioritize edits. It cannot establish how an employer’s particular screening system will rank the finished document.

---
title: "Why Identifiers-Only Wire Contracts Save Production AI Workers"
summary: "Passing raw documents and prompts through RabbitMQ looks convenient on day one—and breaks your broker the moment real enterprise PDFs hit production."
publishedAt: 2026-10-12
readingTime: "4 min read"
tags: ["Distributed Systems", "RabbitMQ", "Production AI"]
draft: false
---

Most early GenAI prototypes treat message queues like glorified function calls: serialize the extracted PDF text, chunk list, and prompt configuration into JSON, drop it onto RabbitMQ or Redis, and let a worker pick it up.

It works smoothly on 3-page test PDFs. It fails badly the week an enterprise client uploads fifty 180-page legal judgments at 9:00 AM.

## What Actually Breaks First

1. **Broker Memory Pressure:** Message brokers are optimized for high-throughput routing of small frames, not storing megabytes of unindexed text in RAM.
2. **Poison-Message Amplification:** When a worker crashes mid-inference and routes a malformed job to a Dead-Letter Queue (DLQ), bloated payloads pile up and make inspection painful.
3. **Stale State on Replay:** If a client updates their formatting rules before you replay failed DLQ messages, a payload-heavy queue replays yesterday's stale configuration.

## The Cleaner Contract

Keep the wire message boring and tiny:

```json
{
  "job_id": "job_01J9X...",
  "document_id": "doc_88421",
  "tenant_id": "org_tax_04",
  "module": "summarizer_core",
  "rule_version": 7
}
```

Persist the document and rule profile in PostgreSQL first, commit the transaction, and publish only the identifiers. When the worker pulls the message (under a strict per-route `prefetch_count`), it fetches the exact state it needs from the database.

## The Payoff

* Broker memory stays flat regardless of whether a document is 5 KB or 50 MB.
* Sensitive legal or financial text never sits inside queue inspection logs.
* Replaying dead-lettered jobs is safe, fast, and reflects the latest database state.

In production AI systems, **the boring backend decisions—wire contracts, prefetch limits, rate budgets, and fallback paths—determine reliability far more than prompt phrasing.**

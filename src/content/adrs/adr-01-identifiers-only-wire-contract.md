---
idCode: "ADR-01"
title: "Identifiers-Only Wire Contracts Over RabbitMQ"
system: "Indi-Genius"
status: "In Production"
date: "2026-07"
order: 1
summary: "Pass only compact database IDs across RabbitMQ queues; never serialize raw legal documents or prompt payloads onto the message broker."
decision: "All 5 worker modules consume lightweight JSON envelopes containing only entity IDs, route metadata, and correlation IDs, hydrating full document state directly from PostgreSQL."
tradeoff: "Adds one indexed primary-key read per worker task, in exchange for predictable broker RAM usage, zero payload-size failures, and safe DLQ replayability."
---

## Context

Legal judgments and tax dossiers frequently span dozens of megabytes of extracted text, tables, and session rule configurations. Passing raw document strings directly inside RabbitMQ messages creates severe operational risks under concurrent burst loads: broker RAM spikes, slow consumer acknowledgments, channel disconnects, and bloated dead-letter queues.

## Decision

Enforce an **identifiers-only wire contract** across `summarizer_core`, `article_core`, `knowledge_core`, `video_core`, and `presentation_core`:

* Producers persist normalized document payloads and job metadata in PostgreSQL first, committing atomically before publishing a compact message (`{ job_id, document_id, tenant_id, rule_profile_id, trace_id }`).
* Workers configure per-route prefetch limits and route unrecoverable failures to dedicated dead-letter exchanges (`DLX/DLQ`).
* Replaying a failed job from a DLQ automatically picks up the latest rule or state fix without mutating broker messages.

## Consequences

* **Positive:** Message payloads stay under 1 KB regardless of document length; broker memory remains flat; sensitive legal text is never duplicated in broker logs.
* **Tradeoff:** Workers depend on PostgreSQL availability at task start and perform an extra indexed lookup (~1–3 ms), which is negligible next to multi-second LLM inference.

---
idCode: "ADR-04"
title: "Centralized Capacity Governance & 3-Stage Batch Processing"
system: "Indi-Genius"
status: "In Production"
date: "2026-09"
order: 4
summary: "Route archival workloads through a 3-stage Anthropic Message Batches pipeline (-50% cost) and enforce global/per-route/per-user concurrency & RPM/TPM budgets centrally."
decision: "Introduce AnthropicRequestCoordinator for all live traffic and BatchSummaryWorkflow for bulk archival ingestion (~5,000 judgments/year), backed by CLEF/Seq token telemetry."
tradeoff: "Adds an orchestration layer and asynchronous polling complexity for batch jobs, in exchange for a 50% cost reduction and immunity against noisy-neighbor 429 cascades."
---

## Context

When five decoupled AI modules share organization-level LLM API quotas, uncoordinated retries quickly trigger cascading `429` (rate limit) and `529` (overloaded) failures. Simultaneously, running ~5,000 archival legal judgments per year through synchronous on-demand endpoints wastes half the inference budget on workloads that do not need sub-minute latency.

## Decision

1. **Centralized `AnthropicRequestCoordinator`:** Enforces global, per-route, and per-user concurrency semaphores alongside RPM/TPM token budgets, using jittered exponential backoff on `429/529` errors.
2. **3-Stage `BatchSummaryWorkflow`:** Processes archival judgments asynchronously across three batched stages (profile extraction -> drafting -> rule validation) via the Anthropic Message Batches API.
3. **CLEF Telemetry to Seq:** Captures input, output, and cache-hit tokens per stage across every module for granular cost attribution.

## Consequences

* **Positive:** Slashed bulk inference costs by **50%**; eliminated cross-module rate-limit starvation; gave product leadership real cost-per-document visibility.
* **Tradeoff:** Batch workflows require durable state transitions and idempotent stage polling across multi-hour completion windows.

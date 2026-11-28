---
idCode: "ADR-02"
title: "Dual-Path Grounding: In-Memory Sliding Window vs. pgvector"
system: "Indi-Genius"
status: "In Production"
date: "2026-08"
order: 2
summary: "Bypass vector database indexing for ephemeral single-document uploads using in-memory sliding-window chunking; reserve pgvector HNSW for persistent multi-document corpora."
decision: "Split retrieval into an ephemeral in-memory path for instant uploads (~40% faster) and a scoped PostgreSQL/pgvector HNSW path for organizational knowledge bases."
tradeoff: "Maintains two retrieval code paths behind a shared GroundingProvider interface, trading minor code surface for a 40% latency drop and zero orphan-vector cleanup."
---

## Context

Users interact with the platform in two very different modes: querying an organization's persistent corpus of thousands of tax rulings, or uploading a fresh PDF judgment for an immediate summary. Pushing ephemeral single-file uploads through embedding generation, `pgvector` HNSW index writes, and subsequent TTL garbage collection adds unnecessary latency, API cost, and index bloat.

## Decision

Implement a **dual-path grounding strategy** behind a unified interface:

1. **Instant Local Upload Path:** Performs deterministic in-memory sliding-window chunking directly on the uploaded text, cutting end-to-end latency by **~40%** and eliminating embedding round-trips and DB writes.
2. **Corpus Knowledge Path:** Queries PostgreSQL with `pgvector` (HNSW cosine similarity over 1536-dim Azure OpenAI `text-embedding-3-small` vectors) strictly filtered by tenant and scope metadata.
3. **Shared Refusal Gate:** Both paths pass retrieved evidence through a domain-level sufficiency check that refuses generation when grounding is absent.

## Consequences

* **Positive:** Immediate uploads feel snappy; the `pgvector` HNSW index stays clean and fast without churn from temporary files.
* **Tradeoff:** Chunking and ranking heuristics must stay aligned across both providers through shared integration tests.

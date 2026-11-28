---
title: "Indi-Genius — Enterprise GenAI Platform"
subtitle: "Governed multi-module legal & tax intelligence engine"
code: "SYS-01"
category: "Enterprise GenAI · Distributed Workers"
year: "2026"
role: "AI Systems Architect & Backend Engineer"
featured: true
order: 1
clientConfidential: true
summary: "Enterprise Generative AI platform for the tax and legal domain automating knowledge discovery, rule-validated case summaries, 2,000+ word jurisprudence articles, video scripts, and presentations over an internal knowledge base."
metrics:
  - value: "-50%"
    label: "LLM Inference Cost"
  - value: ">95%"
    label: "Rule Compliance"
  - value: "-40%"
    label: "Local Upload Latency"
  - value: "+35%"
    label: "Multi-Case Recall"
stack:
  - "Python"
  - "FastAPI"
  - "RabbitMQ"
  - "PostgreSQL"
  - "pgvector"
  - "Anthropic API"
  - "Azure OpenAI"
  - "Seq / CLEF"
pipelineSteps:
  - "API Gateway & Auth"
  - "ID-Only RabbitMQ Bus"
  - "Dual-Path Grounding"
  - "2-Pass Validator / Batch API"
  - "Capacity Coordinator & Seq"
---

## Problem Context

Legal and tax research teams cannot tolerate hallucinated citations, broken formatting constraints, or runaway LLM token bills. Standard single-prompt RAG prototypes fail in this environment on four axes: broker payload bloat during concurrent uploads, silent grounding failures when facts are missing, formatting drift on complex jurisprudence templates, and uncoordinated API bursts hitting provider `429/529` rate limits.

Indi-Genius was architected as a **production backend system first**, treating LLMs as bounded, auditable compute stages behind strict wire contracts and concurrency governance.

---

## Core Architectural Subsystems

### 1. Modular Worker Architecture & Wire Contracts
Architected backend microservices and RabbitMQ asynchronous workers across **5 decoupled domain modules** (`summarizer_core`, `article_core`, `knowledge_core`, `video_core`, `presentation_core`).

* **Identifiers-Only Wire Contract:** Enforced zero raw document payloads on the message bus. Workers pass compact references (tenant ID, document ID, job ID, rule-set ID) and hydrate state from PostgreSQL at execution time—preventing broker memory pressure and message-size failures.
* **Resilience Topology:** Configured per-route prefetch caps and dedicated dead-letter exchanges (`DLX/DLQ`) per worker queue so poison messages never starve healthy jobs.

### 2. Dual-Path Grounding & pgvector Retrieval
Built two distinct grounding strategies matched to user latency expectations:

* **Instant Local Path:** In-memory sliding-window chunking for ad-hoc document uploads, bypassing vector indexing entirely and cutting end-to-end latency by **~40%**.
* **Scoped Knowledge-Base Path:** Metadata-scoped vector search over PostgreSQL with `pgvector` using HNSW cosine similarity indexing on 1536-dimensional Azure OpenAI `text-embedding-3-small` vectors.
* **Domain Refusal Guardrail:** Added grounding-sufficiency verification that explicitly refuses synthesis when required legal facts are absent from retrieved context, eliminating fabricated rulings.

### 3. 2-Pass LLM Rule Validation Pipeline
Single-pass prompting consistently dropped subtle client-specific legal formatting rules. I engineered a deterministic two-stage pipeline:

1. **Pass 1 (Drafting):** Generates structured draft summaries grounded in few-shot exemplars and authorial style guides.
2. **Pass 2 (`SummaryValidator`):** Audits and revises the draft against dynamic client-defined session rules.

This reduced formatting and constraint violations by **~85%** (achieving **>95% rule compliance**), with an automated fallback to the Pass 1 draft if Pass 2 encounters upstream instability.

### 4. Asynchronous Batch Processing (`BatchSummaryWorkflow`)
For high-volume archival processing (~5,000 legal judgments/year), synchronous API calls were cost-prohibitive. Built a **3-stage asynchronous batch workflow** on the Anthropic Message Batches API covering batch profile extraction, batch drafting, and batch rule validation—**slashing LLM inference costs by 50%**.

### 5. Long-Form Jurisprudence Articles & Iterative Refinement
Architected `article_core` to synthesize complex court judgments into structured **2,000+ word legal analyses** adhering to multi-section jurisprudence frameworks. Paired it with `article_refinement`, an interactive human-in-the-loop revision pipeline enforcing adaptive length directives and strict context guardrails across turns.

### 6. Intent-Decoupled Retrieval & Video Script Synthesis
In `video_script_core`, users mix search intent with stylistic requests (e.g., *"make a 2-minute punchy breakdown of these three GST rulings"*). Built an LLM query-expansion layer that strips styling directives from semantic search terms:

* Improved retrieval recall by **~35%** on complex multi-case queries.
* Automatically bypasses query extraction when explicit document scopes are supplied, eliminating **~30% unnecessary token overhead**.
* Synthesizes timed audiovisual narration and visual scene directions tailored to tax rulings.

### 7. Centralized LLM Capacity Governance & Telemetry
Implemented `AnthropicRequestCoordinator` to govern every outbound LLM call across modules:

* Enforces **global, per-route, and per-user concurrency limits** alongside RPM/TPM token rate budgets.
* Applies jittered exponential backoff on HTTP `429` and `529` responses.
* Emits cross-module **CLEF-formatted structured telemetry** ingested into **Seq**, tracking input, output, and prompt-cache token usage per stage for transparent unit-cost analytics.

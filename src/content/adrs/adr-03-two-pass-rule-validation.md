---
idCode: "ADR-03"
title: "2-Pass LLM Generation & Rule Validation With Automated Fallback"
system: "Indi-Genius"
status: "In Production"
date: "2026-08"
order: 3
summary: "Separate creative legal drafting from strict constraint verification via a dedicated Pass 2 validator, achieving >95% rule compliance without risking total request failure."
decision: "Generate drafts in Pass 1 using few-shot exemplars, audit and revise against client session rules in Pass 2 (SummaryValidator), and fall back to Pass 1 if Pass 2 errors."
tradeoff: "Increases token usage and latency on synchronous runs, offset by an ~85% drop in rule violations and batching support for archival workloads."
---

## Context

Enterprise legal clients enforce rigid structural rules—mandatory citation formats, section ordering, prohibited terminology, and jurisdiction-specific disclaimers. Cramming both semantic synthesis and 15+ formatting constraints into a single prompt causes attention dilution: the model either loses legal nuance or silently breaks formatting rules.

## Decision

Decouple synthesis from compliance into a **2-pass pipeline**:

* **Pass 1 (Synthesis):** Focuses exclusively on legal accuracy, faithful grounding, and authorial tone using curated few-shot exemplars.
* **Pass 2 (`SummaryValidator`):** Receives the Pass 1 draft alongside explicit client session rules, auditing violations and emitting a compliant revision.
* **Graceful Degradation:** If Pass 2 times out or fails upstream validation, the orchestrator logs a telemetry alert and automatically returns the verified Pass 1 draft rather than failing the user's job.

## Consequences

* **Positive:** Reduced formatting and constraint violations by **~85%**, pushing production rule compliance above **95%**.
* **Tradeoff:** Adds an extra LLM round-trip; for archival bulk processing, this cost is halved via the asynchronous Anthropic Message Batches API (`ADR-04`).

---
title: "PopBom — Multimodal Recommendation System"
subtitle: "4-stage personalized short-form video feed engine"
code: "SYS-02"
category: "Recommender Systems · Vector Ranking"
year: "2025"
role: "AI Engineer"
featured: false
order: 2
summary: "Production-grade multimodal recommendation engine unifying video, image, and text signals into a shared CLIP embedding space with sub-second ANN candidate retrieval and hybrid engagement-freshness ranking."
metrics:
  - value: "~500"
    label: "Candidates / Req"
  - value: "<1s"
    label: "End-to-End Latency"
  - value: "4-Stage"
    label: "Ranking Pipeline"
stack:
  - "Python"
  - "FastAPI"
  - "CLIP"
  - "Pinecone"
  - "ANN"
  - "Ranking Algorithms"
pipelineSteps:
  - "Multimodal Ingestion (CLIP)"
  - "Rolling User Profile"
  - "ANN Retrieval (~500)"
  - "Hybrid Ranking"
  - "Feed Filtering"
repoUrl: "https://gitlab.com/YOUR_GITLAB_USERNAME"
---

## Architecture Overview

Short-form video discovery suffers from cold-start blindness when relying purely on collaborative filtering. PopBom solves this by anchoring retrieval in **content semantics** while adapting rapidly to **behavioral feedback**.

### 4-Stage Serving Pipeline

1. **Ingestion & Cross-Modal Embedding:** Unifies video frames, thumbnails, and metadata text into a single shared vector space using **CLIP**, ensuring new uploads are immediately discoverable even with zero historical interactions.
2. **Dynamic User Profiling:** Computes evolving user interest vectors using rolling embedding averages weighted by recent behavioral signals—capturing session shifts without costly batch retraining.
3. **ANN Candidate Retrieval:** Queries **Pinecone** using Approximate Nearest Neighbor search to retrieve **~500 relevant candidates per request** within a sub-second latency budget.
4. **Hybrid Ranking & Filtering:** Re-scores candidates using a composite ranking function balancing vector similarity, normalized engagement signals, and time-based freshness decay, followed by deduplication and diversity filters.

### Engineering Decisions

* **Decoupled Retrieval vs. Ranking:** Keeping candidate generation strictly vector-driven and isolating business weights inside the ranking layer allowed rapid A/B iteration on freshness decay without re-indexing embeddings.
* **Sub-Second SLA Discipline:** Bounded candidate fan-out at ~500 items so downstream scoring remains O(N) over lightweight numeric features inside FastAPI.

---
title: "PopBom — Cross-Modal Visual Search Engine"
subtitle: "Text, image, and speech search over short-form video"
code: "SYS-03"
category: "Multimodal Search · Async Media Pipelines"
year: "2025"
role: "AI Engineer"
featured: false
order: 3
summary: "Cross-modal video search engine allowing users to query short-form video catalogs via text prompts, reference images, or spoken audio clips backed by FFmpeg keyframe extraction, Whisper transcription, CLIP embeddings, and Redis workers."
metrics:
  - value: "3 Modes"
    label: "Text · Image · Audio"
  - value: "Async"
    label: "Redis Ingestion"
  - value: "Unified"
    label: "CLIP Vector Space"
stack:
  - "Python"
  - "FastAPI"
  - "CLIP"
  - "Whisper"
  - "Pinecone"
  - "Redis"
  - "FFmpeg"
pipelineSteps:
  - "FFmpeg Keyframes"
  - "Whisper ASR (Audio)"
  - "CLIP Embedding"
  - "Pinecone Vector Index"
  - "Search Orchestrator"
repoUrl: "https://gitlab.com/YOUR_GITLAB_USERNAME"
---

## System Design

Traditional video search depends on manually authored titles and hashtags, which are noisy or missing in user-generated short-form catalogs. PopBom Visual Search indexes the **actual visual frames and audio tracks** inside each video.

### Ingestion & Query Flows

* **Asynchronous Video Ingestion:** Uploaded media is dispatched via **Redis** background workers to an **FFmpeg** keyframe extraction stage, sampling representative visual frames and encoding them into **CLIP** embeddings stored in **Pinecone**.
* **Text & Image Queries:** Direct projection through CLIP's aligned text/image encoders into the shared index for cross-modal cosine similarity lookup.
* **Audio Query Pipeline:** `Speech Input -> Whisper Transcription -> Semantic Embedding -> Vector Retrieval`, enabling voice-driven discovery without maintaining a separate acoustic search stack.

### Modular Service Boundaries

The codebase is explicitly split into three decoupled layers:

1. **Vector Engine:** Encapsulates CLIP/Whisper inference and embedding normalization.
2. **Search Engine:** Owns Pinecone indexing, metadata filtering, and top-K aggregation across video keyframes.
3. **Orchestration Layer:** FastAPI entrypoints, Redis job enqueueing, request validation, and latency instrumentation.

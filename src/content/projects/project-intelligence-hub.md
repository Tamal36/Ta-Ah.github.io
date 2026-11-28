---
title: "Project Intelligence Hub"
subtitle: "Cloud-native Agentic RAG microservice for PMO operations"
code: "SYS-04"
category: "Agentic RAG · Tool-Calling Microservice"
year: "2025"
role: "AI Engineer"
featured: false
order: 4
summary: "Agentic RAG microservice for a Project Management Office platform combining historical lessons learned from documents with live operational backend APIs via a ReAct reasoning loop and strict Pydantic output contracts."
metrics:
  - value: "ReAct"
    label: "Multi-Tool Agent"
  - value: "Isolated"
    label: "Pinecone Namespaces"
  - value: "Strict"
    label: "Pydantic Contracts"
stack:
  - "FastAPI"
  - "LlamaIndex"
  - "LlamaCloud"
  - "LangChain"
  - "ReAct"
  - "Pinecone"
  - "Pydantic"
  - "OpenAI Tools"
pipelineSteps:
  - "Excel / PDF / DOCX Ingest"
  - "Namespaced Pinecone"
  - "ReAct Tool Router"
  - "Live PMO APIs"
  - "Pydantic Validator"
---

## Problem & Architecture

Project Management Office (PMO) leaders need answers that span **two disconnected worlds**: static historical knowledge (postmortems, risk registers in Excel, SOPs in PDF/DOCX) and live operational metrics (current sprint delays, budget burn, resource allocation).

### Key Technical Implementations

* **Hybrid ReAct Agent:** Built a ReAct reasoning engine capable of dynamically choosing between vector knowledge retrieval and live backend operational APIs depending on the query's temporal and analytical intent.
* **Multi-Format Ingestion:** Engineered parsing and chunking pipelines handling both structured spreadsheets (**Excel**) and unstructured documents (**PDF/DOCX**) via LlamaIndex and LlamaCloud.
* **Modular Tool Abstraction Layer:** Wrapped vector search and REST endpoints behind clean, typed tool interfaces so new PMO capabilities can be registered without modifying core orchestration logic.
* **Production-Safe Structured Outputs:** Enforced strict **Pydantic** response schemas to guarantee deterministic JSON payloads for downstream frontend dashboards and prevent unparseable free-text leaks.

### Operational Hardening

* **Namespace Isolation:** Separated historical lessons learned from live project documentation using dedicated **Pinecone namespaces**, keeping retrieval precision high and query latency low.
* **Auto-Index Provisioning:** Automated Pinecone index creation and health validation on startup to eliminate manual infrastructure drift across staging and production deployments.

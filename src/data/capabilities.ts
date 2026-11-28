export interface CapabilityGroup {
  code: string;
  domain: string;
  description: string;
  items: string[];
}

export const capabilities: CapabilityGroup[] = [
  {
    code: '01',
    domain: 'Backend & Distributed Systems',
    description: 'High-throughput APIs, message brokers, and async worker topologies.',
    items: ['Python', 'FastAPI', 'Django', 'DRF', 'Django Channels', 'RabbitMQ (DLX/DLQ)', 'Celery', 'Redis'],
  },
  {
    code: '02',
    domain: 'Production AI & Retrieval',
    description: 'Grounded RAG, multimodal search, hybrid ranking, and multi-pass validation.',
    items: ['LangGraph', 'LangChain', 'LlamaIndex', 'Google ADK', 'RAG', 'Vector Search', 'CLIP', 'Whisper', 'LLM Fine-tuning'],
  },
  {
    code: '03',
    domain: 'Data & Vector Infrastructure',
    description: 'Relational modeling, HNSW indexing, namespace isolation, and schema design.',
    items: ['PostgreSQL', 'pgvector', 'Pinecone', 'ChromaDB', 'MySQL', 'MongoDB', 'ERD & Schema Design'],
  },
  {
    code: '04',
    domain: 'Cloud, Governance & Core CS',
    description: 'Rate-budget coordination, structured telemetry, payments, and algorithms.',
    items: ['Microsoft Azure', 'Docker', 'CLEF / Seq Telemetry', 'C++', 'Java', 'JavaScript', 'aamarPay', 'Stripe', '500+ LeetCode'],
  },
];

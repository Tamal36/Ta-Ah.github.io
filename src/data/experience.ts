// src/data/experience.ts
export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  focus: string;
  highlights: string[];
  stack: string[];
}

export interface CredentialItem {
  period: string;
  title: string;
  institution: string;
  detail?: string;
  siteUrl?: string;
  mapUrl?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  credentialUrl: string;
}

export const experience: ExperienceItem[] = [
  {
    period: 'Jun 2026 — Present',
    role: 'AI Engineer 1',
    company: 'Astha IT',
    location: 'Bangla Motor, Dhaka',
    focus: 'Enterprise GenAI Architecture & Client Delivery',
    highlights: [
      'Architected AI solutions by defining module boundaries, processing workflows, data flows, and integration strategies for backend services.',
      'Collaborated with backend engineers to ensure AI components integrate cleanly with application APIs, relational data models, and deployment constraints.',
      'Engaged directly with international clients to translate complex business requirements into practical technical specifications and delivery plans.',
    ],
    stack: ['Python', 'FastAPI', 'RabbitMQ', 'PostgreSQL', 'pgvector', 'Anthropic API', 'Azure OpenAI'],
  },
  {
    period: 'Oct 2025 — May 2026',
    role: 'AI Engineer',
    company: 'Fire AI',
    location: 'Banasree, Dhaka',
    focus: 'Production Retrieval, Ranking & Agent Services',
    highlights: [
      'Designed end-to-end AI system architectures covering module breakdowns, asynchronous data pipelines, and backend integration contracts.',
      'Built production-ready AI services (multimodal retrieval, hybrid ranking, ReAct agent workflows) aligned with latency and cost constraints.',
      'Partnered with international clients to convert ambiguous domain problems into measurable, deployable AI systems.',
      'Mentored a junior Django developer on API design, code quality, and backend engineering fundamentals.',
    ],
    stack: ['Python', 'FastAPI', 'Django', 'Pinecone', 'CLIP', 'Whisper', 'LlamaIndex', 'LangChain', 'Redis'],
  },
  {
    period: 'Jun 2024 — Oct 2025',
    role: 'Junior Software Engineer (Python & Django)',
    company: 'aamarPay',
    location: 'Uttara, Dhaka',
    focus: 'Payment Gateway APIs, Auth & Billing Automation',
    highlights: [
      'Built scalable REST APIs for rental and e-commerce platforms using Django REST Framework.',
      'Developed custom JWT-based authentication with fine-grained role-based access control (RBAC).',
      'Automated billing workflows including invoice generation, dynamic validation, and payment state tracking.',
      'Analyzed domain requirements, normalized database schemas, defined table structures, and authored ERDs.',
    ],
    stack: ['Python', 'Django', 'DRF', 'PostgreSQL', 'JWT', 'aamarPay', 'Stripe', 'Docker'],
  },
];

export const training: CredentialItem[] = [
  {
    period: 'DevOps',
    title: 'All-Stack Training Workshop on DevOps',
    institution: 'Astha IT',
    detail: 'CI/CD, containerization, and production deployment workflows',
  },
];

export const education: CredentialItem[] = [
  {
    period: '2024',
    title: 'BSc in Computer Science & Engineering',
    institution: 'Ahsanullah University of Science and Technology',
    siteUrl: 'https://www.aust.edu/',
    mapUrl: 'https://maps.app.goo.gl/YhsbqqEnPLa156XC7',
  },
  {
    period: '2018',
    title: 'Higher Secondary (HSC)',
    institution: 'Udayan Higher Secondary School',
    siteUrl: 'https://udayan.edu.bd/',
    mapUrl: 'https://maps.app.goo.gl/qzQWrPuHQdAxPcJW6',
  },
  {
    period: '2016',
    title: 'Secondary School (SSC)',
    institution: 'Dhaka Collegiate School',
    siteUrl: 'https://www.dhakacollegiate.edu.bd/',
    mapUrl: 'https://maps.app.goo.gl/fGpFw7T21jSw76BS9',
  },
];

export const certifications: CertificationItem[] = [
  {
    title: 'ChatGPT Prompt Engineering for Developers',
    issuer: 'DeepLearning.AI',
    credentialUrl: 'https://www.deeplearning.ai/accomplishments/e471ab7b-70d0-4c5c-8783-f3adef30fd3b',
  },
  {
    title: 'The Bits and Bytes of Computer Networking',
    issuer: 'Google · Coursera',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/YGH9SUEYC2U7?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course',
  },
  {
    title: 'Technical Support Fundamentals',
    issuer: 'Google · Coursera',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/KU45PTXZQHCY?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course',
  },
  {
    title: 'Introduction to Neural Network',
    issuer: 'Great Learning',
    credentialUrl: 'https://www.mygreatlearning.com/certificate/VXWCKJLH',
  },
  {
    title: 'HackerRank Skill Certificate',
    issuer: 'HackerRank',
    credentialUrl: 'https://www.hackerrank.com/certificates/d2a47f58b7ba',
  },
  {
    title: 'HackerRank Skill Certificate',
    issuer: 'HackerRank',
    credentialUrl: 'https://www.hackerrank.com/certificates/09ce17b9ab94',
  },
  {
    title: 'Udemy Certificate (UC-5f057c4c)',
    issuer: 'Udemy',
    credentialUrl: 'https://www.udemy.com/certificate/UC-5f057c4c-c0d1-4cf7-bf23-fad87820802f/',
  },
];

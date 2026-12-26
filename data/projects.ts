export interface Project {
  id: string;
  rank: number;
  published: boolean;
  caseStudyReady: boolean;
  title: string;
  aliases: string[];
  kind: "Live Product" | "Backend Service" | "Developer Tool" | "Engineering Prototype";
  github: string;
  demo?: string;
  subtitle: string;
  desc: string;
  content: string;
  tech: string[];
  mermaidCode?: string;
  labId?: string;
  metrics?: {
    value: number; unit: string; scope: string; statistic: string;
    conditions: string; date: string; evidenceUrl: string;
  }[];
}

const projects: Project[] = [
  {
    id: "careercatalyst", rank: 1, published: true, caseStudyReady: true,
    labId: "careercatalyst",
    title: "Career Catalyst", kind: "Live Product", aliases: [],
    github: "https://github.com/MohdArshad-cell/Career-Catalyst",
    demo: "https://carrer-catalyst.vercel.app/",
    subtitle: "AI résumé and career optimization platform",
    desc: "Build and tailor résumés, compare skills with job requirements and prepare for interviews.",
    content: "The React interface sends application data to FastAPI. Gemini helps tailor content and identify skill gaps. Jinja2 templates and Tectonic compile the selected content into a PDF. Supabase handles identity and storage, with Stripe for payments.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "Gemini", "PostgreSQL", "Supabase", "Redis", "LaTeX", "Jinja2", "Tectonic", "Stripe", "Vercel"],
    mermaidCode: "graph TD; Vercel[React on Vercel] --> FastAPI --> Gemini; FastAPI --> Supabase[Supabase Auth and PostgreSQL]; FastAPI --> Redis; FastAPI --> Jinja2 --> Tectonic --> PDF; FastAPI --> Stripe[Stripe credits]",
  },
  {
    id: "fusionrag", rank: 2, published: true, caseStudyReady: true,
    labId: "fusionrag",
    title: "FusionRAG", kind: "Engineering Prototype", aliases: [],
    github: "https://github.com/MohdArshad-cell/FusionRAG",
    subtitle: "Hybrid document retrieval",
    desc: "Search documents by keyword and semantic similarity, then generate answers with source references.",
    content: "The retrieval pipeline combines BM25 and vector results using reciprocal rank fusion and a cross-encoder reranker.",
    tech: ["Python", "FastAPI", "ChromaDB", "BM25", "Sentence Transformers", "RAG", "AsyncIO", "Docker", "GitHub Actions"],
    mermaidCode: "graph TD; Documents --> Chunks --> Embeddings --> ChromaDB; Chunks --> BM25; Query --> Cache --> BM25; Cache --> ChromaDB; BM25 --> RRF; ChromaDB --> RRF; RRF --> Reranker --> Confidence --> Answer",
  },
  {
    id: "sentinelledger", rank: 3, published: true, caseStudyReady: true,
    labId: "sentinelledger",
    title: "SentinelLedger", kind: "Backend Service", aliases: [],
    github: "https://github.com/MohdArshad-cell/Sentinal-Ledger",
    subtitle: "Distributed financial ledger",
    desc: "Coordinate payment requests, fraud evaluation, ledger entries and wallet balances across services.",
    content: "The orchestrator coordinates services through a Saga. Redis locks coordinate concurrent requests. Kafka carries events between services while PostgreSQL stores ledger entries and Redis maintains wallet balances.",
    tech: ["Java", "Spring Boot", "Kafka", "PostgreSQL", "Redis", "Redisson", "Saga", "Gradle"],
    mermaidCode: "graph TD; Payment --> Orchestrator --> Fraud[Rule-based fraud evaluation]; Orchestrator --> Redis; Orchestrator --> Kafka --> Ledger --> PostgreSQL; Kafka --> Wallet --> Redis",
  },
  {
    id: "flashtix", rank: 4, published: true, caseStudyReady: true,
    labId: "flashtix",
    title: "FlashTix", kind: "Backend Service", aliases: [],
    github: "https://github.com/MohdArshad-cell/FlashTix",
    subtitle: "Concurrent ticket booking",
    desc: "Coordinate competing bookings for the same ticket with Redis locks and database version checks.",
    content: "A temporary ticket lock coordinates buyers. JPA optimistic locking detects conflicting updates in PostgreSQL. A Lua script checks ownership before releasing the lock. Micrometer records contention and booking duration.",
    tech: ["Java", "Spring Boot", "PostgreSQL", "JPA", "Redis", "Lua", "Micrometer", "JUnit", "Maven"],
    mermaidCode: "graph TD; Buyer --> API --> Lock[Redis ticket lock]; Lock --> Version[JPA version check] --> PostgreSQL; API --> Release[Lua conditional release]; API --> Micrometer",
  },
  {
    id: "eventpulse", rank: 5, published: true, caseStudyReady: true,
    labId: "eventpulse",
    title: "EventPulse", kind: "Backend Service", aliases: [],
    github: "https://github.com/MohdArshad-cell/EventPulse",
    subtitle: "Webhook delivery and recovery",
    desc: "Dispatch webhooks asynchronously and track failed deliveries.",
    content: "Celery workers retry with jitter and backoff. Per-client circuit breakers isolate failing endpoints and a dead-letter queue supports replay.",
    tech: ["Python", "FastAPI", "Celery", "Redis", "PostgreSQL", "SQLAlchemy", "HTTPX", "HMAC", "Pytest", "Alembic"],
    mermaidCode: "graph TD; FastAPI --> PostgreSQL; FastAPI --> Redis --> Celery --> CircuitBreaker; CircuitBreaker --> Signer --> HTTPX --> Endpoint; HTTPX --> Retry --> Redis; Retry --> DLQ --> Replay --> Redis",
  },
  {
    id: "gateflow", rank: 6, published: true, caseStudyReady: true,
    labId: "gateflow",
    title: "GateFlow", kind: "Backend Service", aliases: [],
    github: "https://github.com/MohdArshad-cell/GateFlow",
    subtitle: "Distributed API rate limiting",
    desc: "Share request limits across Spring Boot instances.",
    content: "Servlet filters and Spring AOP apply Token Bucket or Sliding Window limits with atomic Redis Lua operations.",
    tech: ["Java", "Spring Boot", "Redis", "Lua", "Spring AOP", "Micrometer", "Prometheus", "Actuator", "JUnit"],
    mermaidCode: "graph TD; Request --> Filter --> Aspect; Aspect --> Key[Shared quota key] --> Lua[Redis Lua]; Lua --> Allow --> Controller; Lua --> Reject[429 response]; Lua --> Micrometer --> Prometheus",
  },
  {
    id: "streamflow", rank: 7, published: true, caseStudyReady: true,
    labId: "streamflow",
    title: "StreamFlow", kind: "Backend Service", aliases: [],
    github: "https://github.com/MohdArshad-cell/StreamFlow",
    subtitle: "Event-driven notifications",
    desc: "Separate notification intake from background processing and retrieval.",
    content: "Kafka consumers persist notifications in MongoDB and cache recent notifications in Redis. Failed processing routes messages to a dead-letter topic for investigation.",
    tech: ["Java", "Spring Boot", "Kafka", "MongoDB", "Redis"],
    mermaidCode: "graph TD; API --> Kafka --> Consumer --> MongoDB; Consumer --> Redis; Consumer --> DLQ[Dead-letter topic]; ReadAPI --> Redis; ReadAPI --> MongoDB",
  },
  {
    id: "readme-pro", rank: 8, published: true, caseStudyReady: true,
    title: "README Pro", kind: "Developer Tool", aliases: ["README Engine"],
    github: "https://github.com/MohdArshad-cell/README-ENGINE",
    subtitle: "Repository documentation",
    desc: "Generate technical documentation and architecture diagrams from GitHub repositories.",
    content: "The tool analyzes project structure and dependencies, generates documentation with Gemini and supports GitHub webhooks and pull requests.",
    tech: ["Python", "FastAPI", "Next.js", "React", "TypeScript", "Gemini", "Mermaid", "GitPython"],
    mermaidCode: "graph TD; URL --> Checkout; Webhook --> Checkout; Checkout --> Parser --> Scan --> Gemini; Gemini --> README; Gemini --> Mermaid; README --> Review; Mermaid --> Review --> PullRequest; Checkout --> Cleanup",
  },
];

export const publishedProjects = projects.filter(p => p.published).sort((a, b) => a.rank - b.rank);
export const featuredProjects = publishedProjects.filter(p => p.rank <= 4);
export const additionalProjects = publishedProjects.filter(p => p.rank > 4);
export const caseStudies = publishedProjects.filter(p => p.caseStudyReady);
export const getProject = (id: string) => publishedProjects.find(p => p.id === id);
export const projectUrl = (p: Project) => p.caseStudyReady ? `/project/${p.id}` : p.github;
export const projectTags = (p: Project) => p.tech.map(t => t.toLowerCase());
export function findProjects(term: string) {
  const query = term.trim().toLowerCase();
  return publishedProjects.filter(p =>
    [p.title, p.id, ...p.aliases, ...projectTags(p), p.desc, p.content]
      .some(field => field.toLowerCase().includes(query))
  );
}

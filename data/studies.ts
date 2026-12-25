interface Study {
  problem: string;
  contribution: string;
  flow: string[];
  decisions: [string, string, string, string][];
  example: string;
  trace: string[];
  failure: string;
  lesson: string;
  sources?: [string, string][];
}

export const studies: Partial<Record<string, Study>> = {
  careercatalyst: {
    problem: "A candidate can spend hours rewriting the same experience for different roles. An automated draft can introduce a worse problem by turning a missing keyword into an invented qualification.",
    contribution: "I connected the React application to FastAPI and Gemini, built a structured résumé workflow and wired the document output to a LaTeX renderer. The same profile supports cover letters, LinkedIn edits, application answers, interview practice and learning roadmaps.",
    flow: [
      "Start from scratch or import a résumé. Supabase handles identity and PostgreSQL stores application data. Stripe supports credit purchases.",
      "FastAPI coordinates document processing, Redis caching and Gemini suggestions. Compare the draft with the job description and review skills that still need supporting evidence.",
      "Review the text, choose a template and render the structured fields through Jinja2 and LaTeX. Tectonic compiles the downloadable PDF.",
    ],
    decisions: [
      ["Content", "Structured fields", "Edit individual sections before export.", "Free-form model output gives less control over formatting."],
      ["Rendering", "Jinja2 and Tectonic", "Keep the same layout across revisions.", "Compared with browser printing, the server needs a compiler and careful escaping."],
      ["Access", "Supabase Auth and credits", "Associate usage with a signed-in user.", "A browser-only counter would be simpler but could drift across devices."],
    ],
    example: "Tailoring an application for a Java backend role",
    trace: [
      "Input — Built a booking service with Spring Boot and PostgreSQL.",
      "Job description — Java, database transactions and Kafka consumers.",
      "Review — Highlight the booking work. Flag Kafka as a gap unless the candidate supplies an example.",
      "Export — Review the revised bullet and inspect the compiled PDF for wrapping and missing characters.",
    ],
    failure: "An internal match score measures overlap with a particular job description. Different screening systems can interpret the same PDF differently. A candidate still needs to review the facts and inspect the exported document.",
    lesson: "Separating the draft from its presentation makes mistakes easier to isolate. I would add a field-by-field review showing the original evidence beside each suggestion before compilation.",
  },
  fusionrag: {
    problem: "Semantic search can miss a literal identifier. Keyword search can miss a relevant paragraph that describes the same concept in different words.",
    contribution: "I combined vocabulary-based and semantic retrieval in a FastAPI pipeline, then used a cross-encoder to review the candidate passages before generating a source-linked answer.",
    flow: [
      "Extract PDF, DOCX or TXT content, split it into contextual chunks and keep source references. Create embeddings in ChromaDB and index the chunk text for BM25.",
      "Check for a semantically similar cached answer. On a miss, search BM25 and the vector index in parallel. Reciprocal Rank Fusion combines ranked lists without requiring comparable raw scores.",
      "Rerank candidates against the question and check retrieval confidence. If evidence is insufficient, report the gap. Otherwise generate an answer with the supporting passage.",
    ],
    decisions: [
      ["Retrieval", "BM25 and vectors", "Preserve identifiers and paraphrases.", "One index is cheaper to maintain but loses one signal."],
      ["Fusion", "Reciprocal Rank Fusion", "Reward agreement between lists.", "A weighted raw score would require calibration."],
      ["Precision", "Cross-encoder", "Compare the full query with each shortlisted chunk.", "Reranking every document would spend more compute per query."],
    ],
    example: "Which setting controls worker retries?",
    trace: [
      "Sample A · Operations guide — WORKER_RETRIES sets the maximum retry count.",
      "Sample B · Recovery guide — Workers try failed jobs again. Sample C · Settings — WORKER_TIMEOUT controls the deadline.",
      "BM25 order A, C, B · Vector order B, A, C · Fused order A, B, C · Reranked order A, B, C.",
      "Answer — WORKER_RETRIES [Operations guide, A]. A question about the default value has insufficient evidence in these excerpts.",
    ],
    failure: "A similar cached question may refer to a different revision. The example illustrates ranking behavior only. Retrieval quality depends on the document set, chunk boundaries and the confidence threshold.",
    lesson: "An answer is easier to debug if the intermediate rankings are visible. I would keep a versioned set of questions with known passages and compare retrieval recall before changing the reranker.",
  },
  sentinelledger: {
    problem: "A payment can affect an account balance, fraud assessment and ledger entry in different services. A timeout can leave the caller unsure which operations completed.",
    contribution: "I separated orchestration, fraud evaluation, ledger recording and wallet updates into four services. The payment orchestrator coordinates account access and tracks the state of the Saga.",
    flow: [
      "An account-level Redis lock coordinates competing requests. A transaction ID ties state changes and Kafka events together.",
      "The fraud service applies a scoring rule. The orchestrator uses the result to decide whether the payment should proceed.",
      "PostgreSQL stores the ledger record. The wallet service maintains the balance in Redis. The orchestrator tracks progress across service boundaries.",
    ],
    decisions: [
      ["Coordination", "Saga", "Track partial completion across services.", "One database transaction cannot include independent service state."],
      ["Concurrency", "Account lock", "Coordinate payments against the same balance.", "A global lock would serialize unrelated accounts."],
      ["Persistence", "Ledger and wallet", "Separate durable history from balance access.", "A single store would simplify reconciliation."],
    ],
    example: "Following a payment of 25 units",
    trace: [
      "Start — Account A holds 100 units. Account B holds 40.",
      "Success path — A debit of 25 and a matching credit yield A = 75, B = 65. The combined balance remains 140.",
      "Failure path — If the wallet acknowledgement is missing after the ledger write, the payment is unresolved. Check its transaction ID before repeating any debit.",
      "Recovery target — Reconcile wallet state with the recorded transfer. A confirmed rejection before posting leaves A = 100, B = 40.",
    ],
    failure: "A lock limits concurrent access but cannot establish the outcome of a timed-out write. A recovery worker needs durable evidence of which actions succeeded. The example describes the reconciliation target, not a measured recovery run.",
    lesson: "A missing acknowledgement and a rejected transaction need different handling. I would revisit durable Saga checkpoints and add a replay exercise for each failure boundary.",
    sources: [
      ["Fraud scoring rule", "fraud-detection/src/main/java/com/sentinel/frauddetection/service/FraudScoringService.java"],
      ["Saga service", "payment-orchestrator/src/main/java/com/sentinel/paymentorchestrator/service/PaymentSagaService.java"],
    ],
  },
  flashtix: {
    problem: "Two buyers can read the last seat as available before either write commits. The system needs to distinguish temporary contention from a completed sale.",
    contribution: "I combined per-ticket Redis locks with a database version check and added concurrency and API load tests for a single contested ticket.",
    flow: [
      "Acquire a temporary ticket lock with an ownership token. A competing request encounters a busy seat while the lock is held.",
      "Check the persisted ticket status. JPA compares the entity version at commit so a stale request cannot silently overwrite a newer change.",
      "Release the lock with a conditional Lua operation. Record duration and contention through Micrometer.",
    ],
    decisions: [
      ["Concurrency", "Redis ticket lock", "Limit work for competing buyers.", "A process-local lock cannot coordinate independent instances."],
      ["Consistency", "JPA optimistic locking", "Detect stale writes after a lease expires.", "A lock alone depends on timing."],
      ["Release", "Lua ownership check", "Compare and delete in one operation.", "Separate reads and deletes can release another owner’s lock."],
      ["Monitoring", "Micrometer", "Track booking time and contention separately.", "A single request count hides the cause of rejections."],
    ],
    example: "Two buyers, one remaining seat",
    trace: [
      "Initial inventory — Ticket A is available at version 4.",
      "Buyer one holds the lock. Buyer two receives a contention response while the first request is in progress.",
      "Buyer one commits the sale. A retry by buyer two now sees a sold ticket.",
      "Expected outcome — One booking, one unsuccessful buyer, zero oversold seats.",
    ],
    failure: "If persistence fails, a busy response must not be treated as proof of sale. The load harness schedules 5,000 attempts using a pool capped at 200 workers. Those configuration values do not establish requests per second or tail latency.",
    lesson: "Ownership matters most when a lease expires during slow work. I would add a deliberately delayed commit to the test matrix and record p99 latency separately for successful and rejected requests.",
    sources: [
      ["Ticket concurrency test", "backend/src/test/java/com/flashtix/backend/TicketConcurrencyTest.java"],
      ["API load harness", "backend/src/test/java/com/flashtix/backend/ApiLoadTest.java"],
    ],
  },
};

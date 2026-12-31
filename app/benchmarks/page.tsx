import Link from "next/link";
import { measurements } from "@/lib/benchmarks";
import { getProject } from "@/data/projects";

export const metadata = {
  title: "Component benchmarks | Mohd Arshad",
  description: "Reproducible local tests of FusionRAG rank fusion and semantic cache lookups, and EventPulse circuit breaker recovery.",
  alternates: { canonical: "/benchmarks" },
};

function Plot({ data }: {data: ReturnType<typeof measurements>["fusion" | "cache"]}) {
  return <figure className="plot">
    <figcaption>Elapsed time · {data.n.toLocaleString("en-US")} samples</figcaption>
    {(["p50","p95","p99"] as const).map(label => <div key={label}>
      <span>{label}</span><i style={{width: 100 * data[label] / data.p99 + "%"}}/>
      <strong>{data[label].toFixed(3)} ms</strong>
    </div>)}
  </figure>;
}

export default function Benchmarks() {
  const {fusion,cache,breaker} = measurements();
  return <article className="reader benchmarks">
    <Link href="/#projects">← Projects</Link>
    <h1>Measured benchmarks</h1>
    <p className="lead">What happens inside one step of a larger system?</p>
    <p>I isolated three components using fixed inputs. These local measurements exclude production traffic, external models, databases and network services.</p>
    <p className="meta">31 December 2026 · Windows · Intel Core i5-10300H · Python 3.13.7 · nearest-rank percentiles</p>
    <div className="actions"><a href="/examples/components.py" download className="btn">Download Python runner ↓</a>
      <a href="#reproduce">Reproduce these tests →</a></div>
    <section id="fusionrag">
      <h2>FusionRAG · Ranking</h2>
      <p className="lead">{fusion.throughput.toLocaleString("en-US")} requests/s with {fusion.clients} concurrent clients</p>
      <p>A local threaded HTTP harness calls the original reciprocal rank fusion function with two precomputed lists of 50 passages each, including 25 shared IDs. Each client warms up with 25 calls, then issues 250 sequential requests over a persistent connection. All responses returned 200 and the expected ten IDs.</p>
      <Plot data={fusion}/>
      <p>Timing includes loopback HTTP and response reads. The run excludes retrieval, reranking and generation, so it cannot predict answer latency. The short run measures this workload only.</p>
      <a href="/examples/fusion.csv" download>Ranking samples ↓</a><Link href="/project/fusionrag">Case study ↗</Link>
      <h2>FusionRAG · Semantic cache</h2>
      <p className="lead">{cache.hits} hits out of {cache.n.toLocaleString("en-US")} lookups · {cache.hits/cache.n*100}%</p>
      <p>One worker queries 128 stored vectors with 384 dimensions at a similarity threshold of 0.94. Every fourth query uses an unseen vector. The others repeat stored vectors exactly. The hit rate checks this deliberately constructed mix. It says nothing about how often people repeat questions.</p>
      <Plot data={cache}/>
      <a href="/examples/cache.csv" download>Cache samples ↓</a>
    </section>
    <section id="eventpulse">
      <h2>EventPulse · Circuit recovery</h2>
      <p className="lead">{(breaker.p50/1000).toFixed(3)} s median recovery · {breaker.n} successful trials</p>
      <p>I configured a one-second cooldown after three failures and checked availability every 10 ms. Each trial measured the time from opening the circuit to recording a successful probe on an in-memory client. A real webhook would also incur delivery time.</p>
      <p>The runner covered 32 of 35 executable statements (91.4%) in circuit_breaker.py. The three manual override statements were outside these trials. Coverage is scoped to this module.</p>
      <a href="/examples/breaker.csv" download>Recovery samples ↓</a><Link href="/project/eventpulse">Case study ↗</Link>
    </section>
    <section id="reproduce">
      <h2>Reproduce the measurements</h2>
      <p>Use Python 3.13, Git and local clones of <a href={getProject("fusionrag")!.github + "/tree/6a5ca8987ebeb986a2db9618a8b923f0518a07b4"}>FusionRAG</a> and <a href={getProject("eventpulse")!.github + "/tree/75843d6800608fd7545edc07b36b4a558936a739"}>EventPulse</a> with their full histories. The runner extracts the pinned modules into a temporary folder. Run it from a fresh output directory.</p>
      <pre><code>{`python -m pip install numpy==2.3.5 pydantic==2.13.5
python components.py fusion /path/to/FusionRAG
python -m pip install sqlalchemy==2.1.8 pydantic-settings==2.16.2 coverage
python components.py breaker /path/to/EventPulse`}</code></pre>
      <p>CPU scheduling, logging, tracing and connection handling affect these numbers. Repeat runs before comparing changes.</p>
      <Link href="/logs/spring-baseline">Separate Spring Boot baseline · 200 requests →</Link>
    </section>
  </article>;
}

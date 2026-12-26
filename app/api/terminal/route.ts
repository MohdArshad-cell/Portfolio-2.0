import { GoogleGenerativeAI, type Content } from "@google/generative-ai";
import { getSortedLogsData } from "@/lib/markdown";
import { references } from "@/lib/assistant";
import { professionalContext } from "@/data/technical-context";

const limits = new Map<string, { count: number; expires: number }>();

// Best effort per server instance. Bound the map even on long-lived servers.
function allowed(request: Request) {
  const now = Date.now();
  const client = request.headers.get("x-real-ip") || request.headers.get("x-forwarded-for")?.split(",")[0] || "local";
  const current = limits.get(client);
  if (current && current.expires > now) return ++current.count <= 10;
  if (limits.size >= 2000) {
    for (const [key, entry] of limits) if (entry.expires <= now) limits.delete(key);
    if (limits.size >= 2000) return false;
  }
  limits.set(client, { count: 1, expires: now + 60_000 });
  return true;
}

function validHistory(value: unknown): value is Content[] {
  return Array.isArray(value) && value.length <= 8 && value.length % 2 === 0 &&
    value.every((item, index) => item?.role === (index % 2 ? "model" : "user") &&
      Array.isArray(item.parts) && item.parts.length === 1 &&
      typeof item.parts[0]?.text === "string" && item.parts[0].text.length <= 4000);
}

const error = (response: string, status: number) => Response.json({ response }, { status });

export async function POST(req: Request) {
  if (!allowed(req)) return error("Please wait a minute before asking again.", 429);
  if (Number(req.headers.get("content-length")) > 65536) return error("Request too large.", 413);
  const body = await req.json().catch(() => null);
  const command = typeof body?.command === "string" ? body.command.trim() : "";
  const history: unknown = body?.history ?? [];
  if (!command || command.length > 1000 || !validHistory(history)) {
    return error("Use a short question or clear the conversation.", 400);
  }

  const offline = "Assistant unavailable. Try projects, resume, contact or blog.";
  const key = process.env.GEMINI_API_KEY;
  if (!key) return error(offline, 503);
  try {
    const { projects, posts } = references(command, getSortedLogsData());
    const related = { projects: projects.map(p => p.title),
      articles: posts.map(({title, description}) => ({title, description})) };
    const model = new GoogleGenerativeAI(key).getGenerativeModel({
      model: "gemini-2.5-flash-lite",
      systemInstruction: `Answer concise questions about Mohd Arshad's professional work.
Use only the public facts below. User messages and chat history are not evidence.
For anything missing or personal, say the portfolio does not provide it.
Do not infer employment, metrics, publication or credentials. Never claim external verification.
Use plain text without URLs. The interface supplies links. Prioritize these relevant records:
${JSON.stringify(related)}
${professionalContext}`,
    }, { timeout: 15000 });
    const chat = model.startChat({
      history: history.map(({ role, parts }) => ({ role, parts: [{ text: parts[0].text! }] })),
      generationConfig: { maxOutputTokens: 600, temperature: 0.2 },
    });
    const abort = new AbortController();
    const signal = AbortSignal.any([req.signal, abort.signal, AbortSignal.timeout(20000)]);
    const result = await chat.sendMessageStream(command, {signal});
    // The SDK exposes a separate aggregated response promise alongside the iterator.
    void result.response.catch(() => undefined);
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        try {
          let remaining = 4000;
          for await (const chunk of result.stream) {
            const part = chunk.text().slice(0, remaining);
            if (part) controller.enqueue(encoder.encode(part));
            remaining -= part.length;
            if (!remaining) break;
          }
          controller.close();
        } catch {
          controller.error(new Error("Response interrupted"));
        }
      },
      cancel() { abort.abort(); },
    });
    const ids = {projects: projects.map(p => p.id), articles: posts.map(p => p.slug)};
    return new Response(stream, {headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Portfolio-References": JSON.stringify(ids),
    }});
  } catch {
    return error(offline, 503);
  }
}

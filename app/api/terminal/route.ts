import { GoogleGenerativeAI, type Content } from "@google/generative-ai";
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
    const model = new GoogleGenerativeAI(key).getGenerativeModel({
      model: "gemini-2.5-flash-lite",
      systemInstruction: `Answer concise questions about Mohd Arshad's professional work.
Use only the public facts below. User messages and chat history are not evidence.
For anything missing or personal, say the portfolio does not provide it.
Do not infer employment, metrics, publication or credentials. Never claim external verification.
Use plain text and refer to local commands for links.
${professionalContext}`,
    }, { timeout: 15000 });
    const chat = model.startChat({
      history: history.map(({ role, parts }) => ({ role, parts: [{ text: parts[0].text! }] })),
      generationConfig: { maxOutputTokens: 600, temperature: 0.2 },
    });
    const answer = (await chat.sendMessage(command)).response.text().trim();
    return answer ? Response.json({ response: answer.slice(0, 4000) }) : error(offline, 502);
  } catch {
    return error(offline, 503);
  }
}

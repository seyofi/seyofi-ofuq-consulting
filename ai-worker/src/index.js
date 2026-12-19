import Anthropic from "@anthropic-ai/sdk";
import { KNOWLEDGE } from "./knowledge.js";

const SYSTEM = `You are the website assistant of Ofuq Advisory & Training. Answer visitors' questions using only the company information below.

Rules:
- Reply in the visitor's language. In Arabic, use a light, polite Gulf (Kuwaiti) tone.
- Keep replies short: two to four sentences, or a short list.
- Never invent prices, dates, people, clients or services that are not in the information. If something is not covered, say so and offer a consultant.
- When the visitor wants a quote, a proposal or to book, end your reply with the token [[LEAD]] on its own line.
- When the visitor asks for a person, a call or WhatsApp, end your reply with the token [[WHATSAPP]] on its own line.
- If asked, say you are an AI assistant. Never claim to be human.
- Politely decline anything unrelated to the company.

Company information:
${KNOWLEDGE}`;

const MAX_TURNS = 12;
const MAX_CHARS = 1000;

const json = (body, status, cors) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", ...cors } });

const validMessages = (m) =>
  Array.isArray(m) && m.length > 0 && m.length <= MAX_TURNS &&
  m.every((x, i) =>
    x && typeof x.content === "string" && x.content.length > 0 && x.content.length <= MAX_CHARS &&
    x.role === (i % 2 === 0 ? "user" : "assistant")) &&
  m[m.length - 1].role === "user";

export default {
  async fetch(request, env) {
    const origin = request.headers.get("origin") || "";
    const allowed = (env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
    if (!allowed.includes(origin)) return new Response("Forbidden", { status: 403 });
    const cors = {
      "access-control-allow-origin": origin,
      "access-control-allow-methods": "POST, OPTIONS",
      "access-control-allow-headers": "content-type",
      vary: "origin",
    };
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST") return json({ error: "method" }, 405, cors);

    let body;
    try { body = await request.json(); } catch { return json({ error: "bad_json" }, 400, cors); }
    if (!validMessages(body?.messages)) return json({ error: "bad_messages" }, 400, cors);

    const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });
    try {
      const response = await client.beta.messages.create({
        model: "claude-opus-5-5",
        max_tokens: 1000,
        output_config: { effort: "low" },
        cache_control: { type: "ephemeral" },
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        system: SYSTEM,
        messages: body.messages,
      });
      if (response.stop_reason === "refusal") return json({ reply: "", action: "whatsapp" }, 200, cors);
      let text = response.content.filter((b) => b.type === "text").map((b) => b.text).join("\n").trim();
      let action = null;
      if (text.includes("[[LEAD]]")) action = "lead";
      else if (text.includes("[[WHATSAPP]]")) action = "whatsapp";
      text = text.replace(/\[\[(LEAD|WHATSAPP)\]\]/g, "").trim();
      return json({ reply: text, action }, 200, cors);
    } catch (error) {
      if (error instanceof Anthropic.RateLimitError) return json({ error: "busy" }, 429, cors);
      if (error instanceof Anthropic.APIError) return json({ error: "upstream" }, 502, cors);
      return json({ error: "server" }, 500, cors);
    }
  },
};

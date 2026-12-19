# Ofuq AI chat worker

A Cloudflare Worker that lets the site's chat assistant answer any question about Ofuq with Claude, using only the company information in `src/knowledge.js`. The API key stays on the worker; the site never sees it.

Without this worker the site keeps its rule-based assistant, which needs no server.

## Setup (about 10 minutes)

1. Create a free Cloudflare account, and an API key in the Claude Console (console.anthropic.com). API use is billed per message.
2. In this folder:
   ```bash
   npm install
   npx wrangler login
   npx wrangler secret put ANTHROPIC_API_KEY
   npx wrangler deploy
   ```
3. Copy the worker URL it prints (for example `https://ofuq-chat.<you>.workers.dev`) into `index.html`:
   ```html
   <body data-ai-endpoint="https://ofuq-chat.<you>.workers.dev">
   ```
4. Add a rate-limiting rule for the worker in the Cloudflare dashboard (for example 20 requests per minute per IP) so nobody can run up the bill.

## Notes

- Model: `claude-opus-5-5` at low effort. For a high-traffic site, `claude-haiku-5-5` costs much less; change the `model` line.
- Only the origins in `ALLOWED_ORIGINS` (wrangler.toml) can call it.
- The quote flow and WhatsApp handoff stay in the browser; the worker only signals them with `action: "lead"` or `"whatsapp"`.

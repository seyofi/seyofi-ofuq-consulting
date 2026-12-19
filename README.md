# Ofuq: concept site for a consulting & training firm in Kuwait

A bilingual (Arabic / English) corporate website concept designed and built by [Seyofi Intelligent Core](https://seyofi.github.io/seyofi-intelligent-core/), based on a typical brief for a Gulf consulting and training company.

**Live preview:** https://seyofi.github.io/seyofi-ofuq-consulting/

> **This is a demonstration, not a real business.** Ofuq (أُفُق) is fictional. Client names, figures, people and contact details are samples, and the quote form sends nothing. The page is marked `noindex`.

## What it shows

- Eight pages: Home, About, Consulting, Training, Projects, Clients & Partners, News, Request a quote
- Full Arabic and English versions with one-click switching between RTL and LTR
- Reusable templates for services, training programs, projects and news articles
- Project filter by sector and an upcoming-sessions table
- Quote request form with file upload (PDF, Word or image up to 10 MB) and validation
- Fixed WhatsApp button and a company-profile panel
- Chat assistant in Arabic and English: answers from the site content (services, programs, upcoming sessions, contact), takes a quote request step by step (name, service, phone or email) and hands off to WhatsApp. Works without a server; set `data-ai-endpoint` on `<body>` to the worker in [`ai-worker/`](ai-worker/) and free-text questions are answered by Claude from the company information, with the rule-based answers as fallback
- Navy and sandy gold palette, IBM Plex Sans Arabic + Inter, light scroll reveals that respect reduced-motion settings
- Cinematic photography with a light Kuwaiti touch (waterfront and Kuwait Towers at sunrise, a dhow, Sadu and mashrabiya details) and a Sadu pattern band between sections

Images are AI-generated with Higgsfield for this demo; they show no real people, offices or events.

## How it is built

One static `index.html` (HTML, CSS and plain JavaScript, no build step). Pages are hash routes rendered from content arrays, so each section works like a WordPress template. Planned next step: a WordPress theme with custom post types (services, programs, projects), Polylang for the two languages and a form plugin that emails the request with its attachment.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Want one like it?

This design can be adapted to a real business with your own brand, texts and photos, and an AI chatbot or WhatsApp automation can be added to it. Contact details are on the [studio page](https://seyofi.github.io/seyofi-intelligent-core/).

© 2026 Seyofi Intelligent Core. Fonts are loaded from Google Fonts (SIL Open Font License).

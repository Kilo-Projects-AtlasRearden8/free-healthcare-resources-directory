# Free AI Education Resources for Healthcare Workers

A curated directory of free AI education resources for nurses, CNAs, medical assistants, and other frontline healthcare workers. Education only — never medical advice.

Published by **Asdale Dynamics, LLC** (Indiana, formed October 2026). Dylan Asdale is a registered nurse turned AI author and founder of Asdale Dynamics, LLC. His book *The Massive AI Manual* and hub site dylanasdale.github.io explain AI "like a friend would": plain English, step by step, never condescending.

## What this is

This directory collects free, open-license articles, tools, templates, and courses that help healthcare workers learn about AI at their own pace. Every resource is:

- **Free** (free to access, audit, or use; some offer paid certificates which are optional)
- **Curated** for beginners with no technical background
- **Education only** — nothing here is medical advice, and nothing here helps with diagnosis, treatment, or patient care decisions
- **Open license or free-to-read** where possible

## Why it exists

Healthcare workers are busy. A nurse trying to learn practical AI for shift planning or continuing education shouldn't have to wade through paywalled courses, vendor webinars, or sites that blur education with medical advice. This directory is one plain-English starting point, built and maintained by Asdale Dynamics, LLC.

## Usage

Clone the repository:

```bash
git clone <this-repository-url>
cd free-healthcare-resources-directory
```

Install dependencies (none required beyond Node.js):

```bash
npm install
```

Build the static site:

```bash
npm run build
```

This generates `site/` from `data/resources.json`.

Run the test suite:

```bash
npm test
```

This validates the directory data with `node --test` and requires no network access.

Preview the site locally:

```bash
npm start
```

Then open http://localhost:8080/site/ in your browser.

## What's inside

- `data/resources.json` — the curated directory (courses, articles, tools, templates, and local guides)
- `site/` — the generated static website
- `guides/` — three plain-English beginner guides written by Asdale Dynamics, LLC
- `scripts/build.js` — site generator and validator
- `test/directory.test.js` — automated tests that run offline with `node --test`
- `LICENSE` — MIT License, Copyright (c) 2026 Asdale Dynamics, LLC

## Important disclaimer

This directory is for **education only**. It is **not medical advice**. AI tools can make mistakes, invent facts (hallucinate), and must never be used to diagnose, treat, prescribe, or make decisions about patient care. Never paste real patient names, dates of birth, medical record numbers, or any personally identifiable health information into an AI tool. Always follow your employer's policies and applicable privacy laws (such as HIPAA in the United States). When in doubt, talk to your clinical educator, compliance officer, or a qualified medical professional.

## Credits

Curated and published by **Asdale Dynamics, LLC**. Learn more at dylanasdale.github.io.

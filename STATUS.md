# STATUS.md

## What was built

A curated directory of free AI education resources for healthcare workers, published by Asdale Dynamics, LLC. The project includes:

### Core directory (`data/resources.json`)
- 19 curated resources across 5 categories:
  - **Courses** (4): AI For Everyone (Coursera), CS50 AI (Harvard), Google AI Essentials, Microsoft Generative AI Fundamentals
  - **Articles** (3): WHO AI Ethics in Health, Stanford RAISE-Health, PubMed, OpenAI Docs
  - **Tools** (2): Ollama, LM Studio (local AI tools)
  - **Templates** (3): Shift handoff prompt, continuing education prompt, email draft prompt
  - **Guides** (3): AI Basics, Using AI Safely, Prompt Workbook (all authored by Asdale Dynamics, LLC)

### Static website (`site/`)
- `index.html` — landing page with quick links
- `resources.html` — full browsable directory with cards for each resource
- `guides/ai-basics.html` — 3,233 words: plain-English introduction to AI, LLMs, prompting, privacy, getting started
- `guides/safe-ai.html` — 3,010 words: capabilities, limits, bias, privacy, escalation, facility policies
- `guides/prompt-workbook.html` — 3,000 words: prompt templates, worked examples, troubleshooting, practice plan

### Automation
- `scripts/build.js` — reads `data/resources.json`, generates `site/index.html` and `site/resources.html`, validates guide files exist
- `test/directory.test.js` — 8 automated tests running offline with `node --test`:
  1. Valid JSON with non-empty resources array
  2. All required fields present on every resource
  3. Unique resource IDs
  4. Allowed resource types only
  5. All resources marked `educationOnly: true`
  6. No medical-advice language in descriptions
  7. All URLs valid (http/https) and local links resolve under `site/`
  8. At least 3 guide files exist under `site/guides/`

### Legal & documentation
- `LICENSE` — MIT License with exact copyright line: `Copyright (c) 2026 Asdale Dynamics, LLC`
- `README.md` — project overview, Usage section with copy-paste commands, disclaimer, Asdale Dynamics credit
- `idea.md` — problem statement and VERDICT: BUILD per quality gate

## How to run it

```bash
# Clone and enter the directory
git clone <this-repository-url>
cd free-healthcare-resources-directory

# No npm dependencies needed beyond Node.js itself
# Build the static site
npm run build

# Run the test suite (offline, no network required)
npm test

# Preview the site locally
npm start
# Then open http://localhost:8080/site/
```

## Verification results

| Check | Result |
|-------|--------|
| `npm run build` | ✅ Passes — generates site/ with 19 resources across 5 sections |
| `npm test` | ✅ 8/8 tests pass — all offline, no network |
| Guide word counts | ✅ ai-basics: 3,233, safe-ai: 3,010, prompt-workbook: 3,000 (all ≥3,000) |
| Local links resolve | ✅ All 3 guides and index/resources cross-link correctly |
| Medical-advice scan | ✅ No descriptions contain diagnostic/prescriptive language |
| Education-only flag | ✅ All 19 resources have `educationOnly: true` |
| MIT LICENSE | ✅ Copyright (c) 2026 Asdale Dynamics, LLC |
| README Usage section | ✅ Copy-paste commands for clone, build, test, preview |
| No .github/workflows | ✅ Absent |
| No secrets/API keys | ✅ None present |
| Asdale Dynamics credit | ✅ In README, LICENSE, all guides, site footer |

## Known gaps / future improvements

1. **No live link checking** — Tests validate URL format and local file existence only; external URLs are not fetched (by design for offline tests).
2. **No styling beyond basic CSS** — The site is functional but minimal; could use a design system.
3. **Single-language (English)** — No localization support.
4. **Manual curation** — Adding resources requires editing `data/resources.json` and re-running `npm run build`; no CMS or admin UI.
5. **No search/filter UI** — The directory is a flat list; could add client-side filtering by type/topic.
6. **Guide formats** — Guides are HTML only; no PDF/EPUB export.
7. **Analytics/telemetry** — None (by design for privacy).
8. **Resource freshness** — No automated check for broken external links or outdated course availability.

---

Generated: 2026-12-18
Project: free-healthcare-resources-directory
Publisher: Asdale Dynamics, LLC (Indiana, formed October 2026)
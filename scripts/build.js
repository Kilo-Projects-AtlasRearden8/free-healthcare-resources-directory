import { readFileSync, writeFileSync, mkdirSync, copyFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';

const root = process.cwd();
const data = JSON.parse(readFileSync(join(root, 'data', 'resources.json'), 'utf8'));
const siteDir = join(root, 'site');
const guidesDir = join(siteDir, 'guides');

mkdirSync(siteDir, { recursive: true });
mkdirSync(guidesDir, { recursive: true });

const ESCAPE = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
};
const htmlEscape = (s) => String(s).replace(/[&<>"’']/g, (c) => ESCAPE[c] || '&#39;');

const siteHeader = (title) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${htmlEscape(title)} &mdash; Free AI Education Resources for Healthcare Workers</title>
<style>
  :root { --ink: #1f2937; --muted: #4b5563; --line: #e5e7eb; --bg: #ffffff; --accent: #0f6b4c; --accent-soft: #ecfdf5; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif; color: var(--ink); background: var(--bg); line-height: 1.6; }
  header { background: var(--accent); color: #fff; padding: 1.25rem 1rem; }
  header h1 { margin: 0 0 0.25rem; font-size: 1.25rem; letter-spacing: -0.01em; }
  header p { margin: 0; font-size: 0.875rem; color: #dcfce7; }
  .container { max-width: 800px; margin: 0 auto; padding: 1.5rem 1rem; }
  .disclaimer { background: #fef3c7; border: 1px solid #f59e0b; color: #78350f; padding: 0.75rem 1rem; border-radius: 6px; font-size: 0.875rem; margin-bottom: 1.25rem; }
  .disclaimer strong { color: #78350f; }
  h2 { font-size: 1.25rem; margin-top: 1.5rem; border-bottom: 1px solid var(--line); padding-bottom: 0.35rem; }
  ul { list-style: disc; padding-left: 1.25rem; }
  li { margin-bottom: 0.45rem; }
  .card { border: 1px solid var(--line); border-radius: 8px; padding: 1rem 1.1rem; margin-bottom: 0.9rem; background: #fff; }
  .card h3 { margin: 0 0 0.35rem; font-size: 1rem; }
  .card .meta { font-size: 0.8rem; color: var(--muted); margin-bottom: 0.45rem; }
  .card p { margin: 0 0 0.5rem; font-size: 0.9rem; }
  .card a { color: var(--accent); text-decoration: underline; font-size: 0.9rem; word-break: break-all; }
  .badge { display: inline-block; font-size: 0.7rem; background: var(--accent-soft); color: var(--accent); border-radius: 4px; padding: 0.1rem 0.45rem; margin-right: 0.3rem; text-transform: uppercase; letter-spacing: 0.04em; }
  footer { margin-top: 2.5rem; padding: 1rem; color: var(--muted); font-size: 0.8rem; border-top: 1px solid var(--line); }
  a { color: var(--accent); }
</style>
</head>
<body>
<header>
<h1>Free AI Education Resources for Healthcare Workers</h1>
<p>A curated directory by Asdale Dynamics, LLC &middot; Education only &mdash; not medical advice</p>
</header>
<div class="container">
`;

const siteFooter = `
</div>
<footer>
<p><strong>Disclaimer:</strong> This directory is for education only and is not medical advice. AI tools can make mistakes and must never be used to diagnose, treat, prescribe, or make patient-care decisions. Never paste real patient names, dates of birth, medical record numbers, or other personally identifiable health information into an AI tool. Follow your employer's policies and applicable privacy laws such as HIPAA.</p>
<p>Curated and published by <strong>Asdale Dynamics, LLC</strong>. Learn more at dylanasdale.github.io.</p>
<p>&copy; 2026 Asdale Dynamics, LLC &middot; MIT License</p>
</footer>
</body>
</html>`;

function resourceCard(resource) {
  const topics = resource.topics.map((t) => `<span class="badge">${htmlEscape(t)}</span>`).join(' ');
  return `<div class="card">
<h3><a href="${htmlEscape(resource.url)}">${htmlEscape(resource.title)}</a></h3>
<div class="meta">
<span class="badge">${htmlEscape(resource.type)}</span>
<span class="badge">${htmlEscape(resource.cost)}</span>
<span>by ${htmlEscape(resource.provider)}</span>
</div>
<p>${htmlEscape(resource.description)}</p>
<p><strong>Format:</strong> ${htmlEscape(resource.format)} &middot; <strong>Time:</strong> ${htmlEscape(resource.hours)} &middot; <strong>Topics:</strong> ${topics}</p>
</div>`;
}

const courses = [];
const articles = [];
const tools = [];
const templates = [];
const guides = [];

for (const resource of data.resources) {
  if (resource.type === 'course') courses.push(resource);
  else if (resource.type === 'article') articles.push(resource);
  else if (resource.type === 'tool') tools.push(resource);
  else if (resource.type === 'template') templates.push(resource);
  else if (resource.type === 'guide') guides.push(resource);
}

function section(title, items) {
  if (items.length === 0) return '';
  return `<h2>${htmlEscape(title)}</h2>\n${items.map(resourceCard).join('\n')}`;
}

const indexHtml = siteHeader('Home') +
`<p>Welcome. This directory collects free AI education resources for nurses, CNAs, medical assistants, and other frontline healthcare workers. No technical background required. Everything here is free to access, curated for beginners, and <strong>education only &mdash; never medical advice</strong>.</p>

<section>
<h2>Get started</h2>
<ul>
<li><a href="resources.html">Browse the full directory</a> &mdash; courses, articles, tools, templates, and guides</li>
<li><a href="guides/ai-basics.html">Read AI Basics for Healthcare Workers</a> &mdash; a plain-English beginner's guide</li>
<li><a href="guides/safe-ai.html">Read Using AI Safely in Healthcare Education</a> &mdash; capabilities, limits, and boundaries</li>
<li><a href="guides/prompt-workbook.html">Read Writing Your First AI Prompts</a> &mdash; a practical prompt workbook</li>
</ul>
</section>

<section>
<h2>About</h2>
<p>This directory is published by <strong>Asdale Dynamics, LLC</strong> (Indiana, formed October 2026). Dylan Asdale is a registered nurse turned AI author and founder of Asdale Dynamics, LLC. His book <em>The Massive AI Manual</em> and hub site dylanasdale.github.io explain AI "like a friend would": plain English, step by step, never condescending.</p>
<p>Every resource listed here is free (some offer optional paid certificates), requires no prior technical knowledge, and is strictly for education. AI cannot and must not replace clinical judgment.</p>
</section>

${siteFooter}`;

const resourcesHtml = siteHeader('Directory') +
`<p>The full directory below. Every item is free to access, open-license or free-to-read, and marked education only. Local guides are written by Asdale Dynamics, LLC.</p>
${section('Courses', courses)}
${section('Articles', articles)}
${section('Tools', tools)}
${section('Templates', templates)}
${section('Guides', guides)}
${siteFooter}`;

writeFileSync(join(siteDir, 'index.html'), indexHtml);
writeFileSync(join(siteDir, 'resources.html'), resourcesHtml);

// Copy locally authored guides into site/guides/ (they are authored directly there by the build step's caller)
// Local guide source files live in site/guides/ already; this script only validates they exist.
const expectedGuides = ['ai-basics.html', 'safe-ai.html', 'prompt-workbook.html'];
for (const name of expectedGuides) {
  if (!existsSync(join(guidesDir, name))) {
    throw new Error(`Missing local guide: site/guides/${name}`);
  }
}

console.log(`Built ${data.resources.length} resources into site/`);
console.log(`index.html: ${courses.length + articles.length + tools.length + templates.length + guides.length} items across 5 sections`);
console.log(`Guides: ${expectedGuides.join(', ')}`);

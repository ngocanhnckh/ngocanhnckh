// Builds the profile: README.md and assets/*.svg, with live star counts from the GitHub API.
// Run by .github/workflows/profile.yml every day; locally: GITHUB_TOKEN=$(gh auth token) node scripts/gen.mjs
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const USER = 'ngocanhnckh';
const TOKEN = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';

// ---------------------------------------------------------------- content
// Merged pull requests in other people's projects: [name, logo in assets/logos, repo whose stars count, PR].
const CONTRIBUTIONS = [
  ['React Native', 'react-native.svg', 'facebook/react-native', 'https://github.com/react/react-native-website/pull/5349'],
  ['Ant Design', 'ant-design.svg', 'ant-design/ant-design', 'https://github.com/ant-design/ant-design/pull/59920'],
  ['Hugo', 'hugo.svg', 'gohugoio/hugo', 'https://github.com/gohugoio/hugoDocs/pull/3860'],
  ['Sentry', 'sentry.svg', 'getsentry/sentry', 'https://github.com/getsentry/sentry-docs/pull/20951'],
  ['Preact', 'preact.svg', 'preactjs/preact', 'https://github.com/preactjs/preact-www/pull/1462'],
  ['Istio', 'istio.svg', 'istio/istio', 'https://github.com/istio/istio.io/pull/17894'],
  ['Mantine', 'mantine.svg', 'mantinedev/mantine', 'https://github.com/mantinedev/mantine/pull/9447'],
  ['XState', 'xstate.svg', 'statelyai/xstate', 'https://github.com/statelyai/docs/pull/536'],
  ['Ruby', 'ruby.svg', 'ruby/ruby', 'https://github.com/ruby/www.ruby-lang.org/pull/4083'],
  ['Ember', 'ember.svg', 'emberjs/ember.js', 'https://github.com/ember-learn/ember-website/pull/1231'],
  ['Eleventy', 'eleventy.svg', '11ty/eleventy', 'https://github.com/11ty/docs/pull/2411'],
  ['AdonisJS', 'adonisjs.svg', 'adonisjs/core', 'https://github.com/adonisjs/v7-docs/pull/111'],
  ['Effect', 'effect.svg', 'Effect-TS/effect', 'https://github.com/Effect-TS/website/pull/1700'],
  ['Infer', 'infer.png', 'facebook/infer', 'https://github.com/meta/infer/pull/2341'],
  ['Nuxt UI', 'nuxt-ui.svg', 'nuxt/ui', 'https://github.com/nuxt/ui/pull/7445'],
  ['Panda CSS', 'panda-css.svg', 'chakra-ui/panda', 'https://github.com/chakra-ui/panda/pull/4110'],
  ['Metro', 'metro.svg', 'facebook/metro', 'https://github.com/react/metro/pull/2315'],
  ['Cloudflare Docs', 'cloudflare.svg', 'cloudflare/cloudflare-docs', 'https://github.com/cloudflare/cloudflare-docs/pull/35838'],
  ['Buck2', 'buck2.svg', 'facebook/buck2', 'https://github.com/meta/buck2/pull/1682'],
  ['choosealicense.com', 'github.svg', 'github/choosealicense.com', 'https://github.com/github/choosealicense.com/pull/1416'],
];

// Organizations behind those projects: [name, logo, GitHub org].
const ORGS = [
  ['Meta', 'meta.svg', 'facebook'], ['GitHub', 'github.svg', 'github'], ['Cloudflare', 'cloudflare.svg', 'cloudflare'],
  ['Sentry', 'sentry.svg', 'getsentry'], ['Ruby', 'ruby.svg', 'ruby'], ['Ant Design', 'ant-design.svg', 'ant-design'],
  ['Hugo', 'hugo.svg', 'gohugoio'], ['Istio', 'istio.svg', 'istio'], ['Preact', 'preact.svg', 'preactjs'],
  ['Stately', 'stately.png', 'statelyai'], ['Mantine', 'mantine.svg', 'mantinedev'], ['Nuxt', 'nuxt.svg', 'nuxt'],
  ['Chakra UI', 'chakra-ui.svg', 'chakra-ui'], ['Ember', 'ember.svg', 'emberjs'], ['Eleventy', 'eleventy.svg', '11ty'],
  ['AdonisJS', 'adonisjs.svg', 'adonisjs'], ['Effect', 'effect.svg', 'Effect-TS'],
];

const FOCUS = [
  { key: 'factory', title: 'AI Software Factory', text: 'Pipelines where coding agents plan, build, test and ship software, with real checks as the quality gates.', tags: ['Claude Code', 'CI gates', 'QA automation'] },
  { key: 'agents', title: 'Agentic AI', text: 'Agents, skills and MCP servers that do real work: project bots, research tools, design and writing skills.', tags: ['Agent Skills', 'MCP', 'Multi-agent'] },
  { key: 'security', title: 'Cyber Security', text: 'Security assessment and ML-based threat detection, from phishing URL detection to web security testing.', tags: ['Pentest', 'Phishing detection', 'CTF'] },
];

// Own repos shown as cards: [repo, description override or null].
const AGENT_REPOS = [
  ['liquid-glass-frontend-skill', null],
  ['mattermost-daily-report-bot', 'AI project-manager bot for Mattermost and Jira: daily scrum reminders, collected reports and follow-ups.'],
  ['claude-project-transparency', 'Jira + GitHub automation for Claude Code: live ticket updates, tickets for discovered work, evidence-first PRs.'],
  ['claude-code-paper-search-mcp', 'MCP server for the OpenAlex API: search 240M+ papers, authors and institutions, and read open-access full text.'],
  ['editorial-deck', null],
  ['human-write-skill', null],
];
const SECURITY_REPOS = [
  ['sharkcop-extension', 'SharkCop: a Chrome extension that uses machine learning to detect phishing URLs. Covered by PortSwigger’s The Daily Swig.'],
];
const MORE_AGENTS = [
  ['1milliondollarwebsiteskill', 'agent skill that researches design trends, gets a moodboard signed off, then builds a premium website'],
  ['claude-skill-vanban-vn', 'Claude skill for Vietnamese administrative documents (.docx) in the official Decree 30/2020 format'],
  ['redstone-tester', 'a browser that files bugs: click what looks wrong, get a Jira ticket with DOM reference, screenshots and repro steps'],
  ['ai-agent-course', 'a 23-lesson AI agent course for working professionals (Vietnamese)'],
];

// ---------------------------------------------------------------- GitHub data
async function gh(path) {
  const r = await fetch(`https://api.github.com/${path}`, { headers: { accept: 'application/vnd.github+json', 'user-agent': 'profile-readme', ...(TOKEN && { authorization: `Bearer ${TOKEN}` }) } });
  if (!r.ok) throw new Error(`${path}: HTTP ${r.status}`);
  return r.json();
}
const repoData = {};
const allRepos = [...CONTRIBUTIONS.map((c) => c[2]), ...[...AGENT_REPOS, ...SECURITY_REPOS].map(([n]) => `${USER}/${n}`), `${USER}/renderlint`];
await Promise.all(allRepos.map(async (r) => { repoData[r] = await gh(`repos/${r}`); }));
const stars = (r) => repoData[r].stargazers_count;

// ---------------------------------------------------------------- helpers
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const SANS = `-apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans',Helvetica,Arial,sans-serif`;
const MONO = `ui-monospace,SFMono-Regular,'SF Mono',Menlo,Consolas,'Liberation Mono',monospace`;
const THEMES = {
  dark: { bg: '#0d1117', bg2: '#161b22', card: '#161b22', border: '#30363d', fg: '#e6edf3', muted: '#8b949e', faint: '#21262d', accent: '#58a6ff', star: '#e3b341', green: '#3fb950', amber: '#d29922', red: '#f85149', chip: '#21262d' },
  light: { bg: '#ffffff', bg2: '#f6f8fa', card: '#f6f8fa', border: '#d0d7de', fg: '#1f2328', muted: '#59636e', faint: '#eaeef2', accent: '#0969da', star: '#bf8700', green: '#1a7f37', amber: '#9a6700', red: '#cf222e', chip: '#ffffff' },
};
const fmtK = (n) => (n < 1000 ? String(n) : n >= 10000 ? `${Math.round(n / 1000)}k` : `${(n / 1000).toFixed(1)}k`);
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const dataUri = (file) => `data:${file.endsWith('.png') ? 'image/png' : 'image/svg+xml'};base64,${readFileSync(join(ROOT, 'assets/logos', file)).toString('base64')}`;
const wrap = (text, max) => {
  const lines = []; let cur = '';
  for (const w of text.split(' ')) { if ((cur + ' ' + w).trim().length > max) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }
  if (cur) lines.push(cur);
  return lines;
};
const out = (rel, s) => { mkdirSync(dirname(join(ROOT, rel)), { recursive: true }); writeFileSync(join(ROOT, rel), s); };
const LANG_COLORS = { JavaScript: '#f1e05a', TypeScript: '#3178c6', Python: '#3572A5', CSS: '#563d7c', HTML: '#e34c26', Shell: '#89e051' };

// ---------------------------------------------------------------- contribution tiles
rmSync(join(ROOT, 'assets/fixed'), { recursive: true, force: true });
function tile([name, logo, repo], t) {
  const T = THEMES[t];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="150" height="150" viewBox="0 0 150 150" role="img" aria-label="${esc(name)}, ${fmtK(stars(repo))} stars">
<rect x="0.5" y="0.5" width="149" height="149" rx="18" fill="${T.card}" stroke="${T.border}"/>
<rect x="45" y="18" width="60" height="60" rx="15" fill="#ffffff" stroke="${t === 'light' ? '#d0d7de' : 'none'}"/>
<image href="${dataUri(logo)}" x="55" y="28" width="40" height="40" preserveAspectRatio="xMidYMid meet"/>
<text x="75" y="104" text-anchor="middle" font-family="${SANS}" font-size="${name.length > 14 ? 12.5 : 14}" font-weight="600" fill="${T.fg}">${esc(name)}</text>
<text x="75" y="127" text-anchor="middle" font-family="${SANS}" font-size="12.5" fill="${T.muted}"><tspan fill="${T.star}">★</tspan> ${fmtK(stars(repo))}</text>
</svg>\n`;
}
for (const c of CONTRIBUTIONS) for (const t of ['dark', 'light']) out(`assets/contrib/${slug(c[0])}-${t}.svg`, tile(c, t));

// ---------------------------------------------------------------- organization badges
function orgTile([name, logo], t) {
  const T = THEMES[t];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="124" height="104" viewBox="0 0 124 104" role="img" aria-label="${esc(name)}">
<rect x="0.5" y="0.5" width="123" height="103" rx="16" fill="${T.card}" stroke="${T.border}"/>
<rect x="37" y="14" width="50" height="50" rx="13" fill="#ffffff" stroke="${t === 'light' ? '#d0d7de' : 'none'}"/>
<image href="${dataUri(logo)}" x="45" y="22" width="34" height="34" preserveAspectRatio="xMidYMid meet"/>
<text x="62" y="87" text-anchor="middle" font-family="${SANS}" font-size="13.5" font-weight="600" fill="${T.fg}">${esc(name)}</text>
</svg>\n`;
}
rmSync(join(ROOT, 'assets/orgs'), { recursive: true, force: true });
for (const o of ORGS) for (const t of ['dark', 'light']) out(`assets/orgs/${slug(o[0])}-${t}.svg`, orgTile(o, t));

// ---------------------------------------------------------------- header
function header(t) {
  const T = THEMES[t];
  const W = 1200, H = 300;
  // An agent pipeline on the right: each stage runs, then passes; loops every 8s.
  const cx = 772, cy = 40, cw = 372, ch = 220;
  const stages = [['plan', 'spec → tasks'], ['build', 'agents write the code'], ['check', 'tests · renderlint'], ['secure', 'security review']];
  const P = 8; // seconds per loop
  const kf = stages.map((_, i) => {
    const s = 6 + i * 16, d = s + 14;
    return `@keyframes run${i}{0%,${s}%{opacity:0}${s + 1}%,${d}%{opacity:1}${d + 1}%,100%{opacity:0}}@keyframes ok${i}{0%,${d}%{opacity:0}${d + 1}%,92%{opacity:1}96%,100%{opacity:0}}`;
  }).join('');
  const rows = stages.map(([name, what], i) => {
    const y = cy + 72 + i * 34;
    return `<g>
  <rect x="${cx + 16}" y="${y - 19}" width="${cw - 32}" height="28" rx="7" fill="${T.bg}" stroke="${T.faint}"/>
  <circle cx="${cx + 33}" cy="${y - 5}" r="5" fill="${T.border}"/>
  <circle class="run" style="animation-name:run${i}" cx="${cx + 33}" cy="${y - 5}" r="5" fill="${T.amber}"/>
  <circle class="ok" style="animation-name:ok${i}" cx="${cx + 33}" cy="${y - 5}" r="5" fill="${T.green}"/>
  <text x="${cx + 48}" y="${y}" font-family="${MONO}" font-size="13" fill="${T.fg}">${name}</text>
  <text x="${cx + 108}" y="${y}" font-family="${MONO}" font-size="12" fill="${T.muted}">${esc(what)}</text>
  <text class="run" style="animation-name:run${i}" x="${cx + cw - 28}" y="${y}" text-anchor="end" font-family="${MONO}" font-size="12" fill="${T.amber}">running</text>
  <text class="ok" style="animation-name:ok${i}" x="${cx + cw - 28}" y="${y}" text-anchor="end" font-family="${MONO}" font-size="12" fill="${T.green}">✓ pass</text>
</g>`;
  }).join('\n');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Hi, I'm Anh. I build AI software factories, agentic systems and security tools.">
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${T.bg}"/><stop offset="1" stop-color="${T.bg2}"/></linearGradient>
  <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.2" fill="${T.border}" opacity=".55"/></pattern>
</defs>
<style>
  .run,.ok{opacity:0;animation-duration:${P}s;animation-iteration-count:infinite;animation-timing-function:steps(1,end)}
  ${kf}
  .bar{animation:bar ${P}s linear infinite;transform-origin:${cx + 16}px 0}
  @keyframes bar{0%,6%{transform:scaleX(0)}70%,92%{transform:scaleX(1)}96%,100%{transform:scaleX(0)}}
  .ship{animation:ship ${P}s steps(1,end) infinite}@keyframes ship{0%,71%{opacity:0}72%,92%{opacity:1}96%,100%{opacity:0}}
  .caret{animation:blink 1.1s steps(1) infinite}@keyframes blink{50%{opacity:0}}
  @media (prefers-reduced-motion:reduce){.run,.bar,.caret,.ship{animation:none}.ok{animation:none;opacity:1}.ship{opacity:1}}
</style>
<rect width="${W}" height="${H}" rx="22" fill="url(#bg)"/>
<rect x="700" y="0" width="500" height="${H}" fill="url(#dots)" opacity=".8"/>
<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="22" fill="none" stroke="${T.border}"/>

<text x="64" y="84" font-family="${MONO}" font-size="17" fill="${T.muted}">~/${USER}<tspan fill="${T.accent}"> $</tspan><tspan class="caret" fill="${T.accent}"> ▍</tspan></text>
<text x="62" y="148" font-family="${SANS}" font-size="56" font-weight="700" fill="${T.fg}" letter-spacing="-1.5">Hi, I’m Anh.</text>
<text x="64" y="192" font-family="${SANS}" font-size="23" fill="${T.fg}" opacity=".9">I build AI software factories, agentic systems</text>
<text x="64" y="222" font-family="${SANS}" font-size="23" fill="${T.fg}" opacity=".9">and security tools.</text>
<text x="64" y="262" font-family="${SANS}" font-size="16" fill="${T.muted}">Creator of <tspan fill="${T.accent}" font-weight="600">renderlint</tspan> · ${CONTRIBUTIONS.length} pull requests merged into open source, from Meta to Cloudflare</text>

<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="14" fill="${T.bg2}" stroke="${T.border}" stroke-width="1.2"/>
<circle cx="${cx + 20}" cy="${cy + 20}" r="4.5" fill="#ff5f57"/><circle cx="${cx + 35}" cy="${cy + 20}" r="4.5" fill="#febc2e"/><circle cx="${cx + 50}" cy="${cy + 20}" r="4.5" fill="#28c840"/>
<text x="${cx + cw - 18}" y="${cy + 24}" text-anchor="end" font-family="${MONO}" font-size="12" fill="${T.muted}">agent pipeline</text>
<line x1="${cx}" y1="${cy + 38}" x2="${cx + cw}" y2="${cy + 38}" stroke="${T.border}"/>
${rows}
<rect x="${cx + 16}" y="${cy + 196}" width="${cw - 120}" height="5" rx="2.5" fill="${T.faint}"/>
<rect class="bar" x="${cx + 16}" y="${cy + 196}" width="${cw - 120}" height="5" rx="2.5" fill="${T.green}"/>
<text class="ship" x="${cx + cw - 18}" y="${cy + 203}" text-anchor="end" font-family="${MONO}" font-size="12.5" font-weight="600" fill="${T.green}">shipped ✓</text>
</svg>\n`;
}
for (const t of ['dark', 'light']) out(`assets/header-${t}.svg`, header(t));

// ---------------------------------------------------------------- focus cards (one SVG, three columns)
const ICONS = {
  // simple line glyphs, 28x28 box
  factory: (c) => `<path d="M3 25V12l7 4.5V12l7 4.5V5h8v20z" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round"/><path d="M7 21h3M14 21h3M21 21h1" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`,
  agents: (c) => `<circle cx="14" cy="6" r="3.2" fill="none" stroke="${c}" stroke-width="2"/><circle cx="5" cy="22" r="3.2" fill="none" stroke="${c}" stroke-width="2"/><circle cx="23" cy="22" r="3.2" fill="none" stroke="${c}" stroke-width="2"/><path d="M12.4 8.8 6.6 19.2M15.6 8.8l5.8 10.4M8.2 22h11.6" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`,
  security: (c) => `<path d="M14 3 4 7v7c0 6 4.3 10 10 11.5 5.7-1.5 10-5.5 10-11.5V7z" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round"/><path d="m9.5 14 3 3 6-6" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
};
const ICON_COLORS = { dark: ['#58a6ff', '#bc8cff', '#3fb950'], light: ['#0969da', '#8250df', '#1a7f37'] };
function focus(t) {
  const T = THEMES[t];
  const W = 960, H = 214, gap = 18, w = (W - 2 * gap) / 3;
  const cards = FOCUS.map((f, i) => {
    const x = i * (w + gap), col = ICON_COLORS[t][i];
    const lines = wrap(f.text, 40).map((l, j) => `<text x="${x + 24}" y="${102 + j * 21}" font-family="${SANS}" font-size="14" fill="${T.muted}">${esc(l)}</text>`).join('');
    let tx = x + 24;
    const chips = f.tags.map((tag) => {
      const tw = tag.length * 6.6 + 18;
      const s = `<rect x="${tx}" y="${H - 46}" width="${tw}" height="24" rx="12" fill="${T.chip}" stroke="${T.border}"/><text x="${tx + tw / 2}" y="${H - 29.5}" text-anchor="middle" font-family="${SANS}" font-size="12" fill="${T.fg}">${esc(tag)}</text>`;
      tx += tw + 6; return s;
    }).join('');
    return `<g>
<rect x="${x + 0.5}" y="0.5" width="${w - 1}" height="${H - 1}" rx="16" fill="${T.card}" stroke="${T.border}"/>
<rect x="${x + 24}" y="22" width="44" height="44" rx="11" fill="${col}" fill-opacity=".12"/>
<g transform="translate(${x + 32} 30)">${ICONS[f.key](col)}</g>
<text x="${x + 82}" y="51" font-family="${SANS}" font-size="18" font-weight="700" fill="${T.fg}">${esc(f.title)}</text>
${lines}
${chips}
</g>`;
  }).join('\n');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="What I work on: ${FOCUS.map((f) => f.title).join(', ')}">\n${cards}\n</svg>\n`;
}
for (const t of ['dark', 'light']) out(`assets/focus-${t}.svg`, focus(t));

// ---------------------------------------------------------------- repo cards
function repoCard(name, desc, t) {
  const T = THEMES[t], d = repoData[`${USER}/${name}`];
  const W = 460, H = 150;
  const lang = d.language;
  let text = wrap(desc || d.description || '', 62);
  if (text.length > 3) { text = text.slice(0, 3); text[2] = text[2].replace(/[ ,.;:]*\S*$/, '…'); }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(name)}: ${esc(desc || d.description || '')}">
<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14" fill="${T.card}" stroke="${T.border}"/>
<path transform="translate(20 19) scale(1.05)" fill="${T.muted}" d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z"/>
<text x="44" y="32" font-family="${SANS}" font-size="15" font-weight="600" fill="${T.accent}">${esc(name)}</text>
${text.map((l, i) => `<text x="20" y="${62 + i * 20}" font-family="${SANS}" font-size="13" fill="${T.muted}">${esc(l)}</text>`).join('')}
${lang ? `<circle cx="26" cy="${H - 22}" r="6" fill="${LANG_COLORS[lang] || T.muted}"/><text x="38" y="${H - 17.5}" font-family="${SANS}" font-size="12.5" fill="${T.muted}">${esc(lang)}</text>` : ''}
<text x="${lang ? 38 + lang.length * 7.4 + 18 : 20}" y="${H - 17.5}" font-family="${SANS}" font-size="12.5" fill="${T.muted}"><tspan fill="${T.star}">★</tspan> ${fmtK(d.stargazers_count)}</text>
</svg>\n`;
}
rmSync(join(ROOT, 'assets/repos'), { recursive: true, force: true });
for (const [n, desc] of [...AGENT_REPOS, ...SECURITY_REPOS]) for (const t of ['dark', 'light']) out(`assets/repos/${n}-${t}.svg`, repoCard(n, desc, t));

// ---------------------------------------------------------------- terminal (static asset, see assets/renderlint-terminal.svg)

// ---------------------------------------------------------------- README
const pic = (dark, light, alt, attrs = '') =>
  `<picture><source media="(prefers-color-scheme: dark)" srcset="${dark.replace(/,/g, '%2C')}"><img src="${light}" alt="${esc(alt)}"${attrs ? ' ' + attrs : ''}></picture>`;
const cardLink = (n) => `<a href="https://github.com/${USER}/${n}">${pic(`assets/repos/${n}-dark.svg`, `assets/repos/${n}-light.svg`, n, 'width="49%"')}</a>`;
const cardRows = (list) => {
  const rows = [];
  for (let i = 0; i < list.length; i += 2) rows.push(list.slice(i, i + 2).map(([n]) => cardLink(n)).join('\n'));
  return rows.join('\n<br>\n');
};
const tiles = [];
for (let i = 0; i < CONTRIBUTIONS.length; i += 5) {
  tiles.push(CONTRIBUTIONS.slice(i, i + 5).map(([name, , repo, href]) => {
    const s = slug(name);
    return `<a href="${href}">${pic(`assets/contrib/${s}-dark.svg`, `assets/contrib/${s}-light.svg`, `${name}, ${fmtK(stars(repo))} stars`, 'width="150" height="150"')}</a>`;
  }).join('\n'));
}
const orgRows = [];
for (let i = 0; i < ORGS.length; i += 6) {
  orgRows.push(ORGS.slice(i, i + 6).map(([name, , org]) => `<a href="https://github.com/${org}">${pic(`assets/orgs/${slug(name)}-dark.svg`, `assets/orgs/${slug(name)}-light.svg`, name, 'width="124" height="104"')}</a>`).join('\n'));
}
const TOTAL = CONTRIBUTIONS.reduce((s, c) => s + stars(c[2]), 0);
const totalK = `${Math.floor(TOTAL / 1000)}k`;
const ICONS_ROW = 'ts,js,python,nodejs,react,nextjs,tailwind,cs,flutter,docker,postgres,githubactions,cloudflare,linux,kali';
const badge = (label, logo, color) => `<img src="https://img.shields.io/badge/${encodeURIComponent(label)}-${color}?style=for-the-badge&logo=${logo}&logoColor=white" alt="${esc(label)}">`;
const streak = (theme) => `https://streak-stats.demolab.com/?user=${USER}&theme=${theme}&hide_border=true&border_radius=12&disable_animations=true&hide_current_streak=true`;
const snake = (f) => `https://raw.githubusercontent.com/${USER}/${USER}/output/${f}`;

const README = `<!-- Generated by scripts/gen.mjs: edit that file, not this one. -->
<a href="https://github.com/${USER}">${pic('assets/header-dark.svg', 'assets/header-light.svg', "Hi, I'm Anh. I build AI software factories, agentic systems and security tools.", 'width="100%"')}</a>

<p align="center">
  <a href="https://renderlint.yitec.net"><img src="https://img.shields.io/badge/renderlint.yitec.net-0d1117?style=for-the-badge&logo=googlechrome&logoColor=white" alt="renderlint.yitec.net"></a>
  <a href="https://github.com/${USER}/renderlint"><img src="https://img.shields.io/github/stars/${USER}/renderlint?style=for-the-badge&logo=github&label=renderlint&color=0d1117&labelColor=0d1117" alt="renderlint stars"></a>
  <a href="https://www.npmjs.com/package/@yitec/renderlint"><img src="https://img.shields.io/npm/v/@yitec/renderlint?style=for-the-badge&logo=npm&color=cb3837&labelColor=0d1117" alt="@yitec/renderlint on npm"></a>
  <a href="https://github.com/${USER}?tab=followers"><img src="https://img.shields.io/github/followers/${USER}?style=for-the-badge&logo=github&color=0d1117&labelColor=0d1117" alt="Followers"></a>
</p>

### What I work on

${pic('assets/focus-dark.svg', 'assets/focus-light.svg', 'AI Software Factory: pipelines where coding agents plan, build, test and ship software. Agentic AI: agents, skills and MCP servers. Cyber Security: security assessment and ML-based threat detection.', 'width="100%"')}

### Building: [renderlint](https://github.com/${USER}/renderlint)

**The quality gate for AI coding agents' UI work.** renderlint opens your app in a real browser at phone, tablet and desktop widths, finds the visual defects agents ship (text spilling out of cards, invisible text in dark mode, pages that scroll sideways, buttons hidden under other elements) and fails the build until they're fixed. Each finding names the element, the source file, an annotated screenshot and a concrete fix, in plain text an agent can act on.

<a href="https://github.com/${USER}/renderlint"><img src="assets/renderlint-terminal.svg" width="100%" alt="renderlint run on a landing page: 22 errors and 7 warnings, each with the element and a fix"></a>

\`\`\`bash
npx -y @yitec/renderlint http://localhost:3000
\`\`\`

[Website](https://renderlint.yitec.net) · [Get started](https://renderlint.yitec.net/get-started/) · [Rules](https://renderlint.yitec.net/rules/) · [Blog](https://renderlint.yitec.net/blog/)

### Agents, skills and MCP

<p align="center">
${cardRows(AGENT_REPOS)}
</p>

More:

${MORE_AGENTS.map(([n, d]) => `- [**${n}**](https://github.com/${USER}/${n}): ${d}`).join('\n')}

### Security

<p align="center">
${cardRows(SECURITY_REPOS)}
</p>

SharkCop was featured in [PortSwigger's The Daily Swig](https://portswigger.net/daily-swig/sharkcop-google-chrome-extension-uses-machine-learning-to-detect-phishing-urls).

### Contributions

I've contributed to open-source projects from these organizations:

<p align="center">
${orgRows.join('\n<br>\n')}
</p>

${CONTRIBUTIONS.length} merged pull requests so far, in projects with **more than ${totalK} GitHub stars between them**. Each tile links to the pull request.

<p align="center">
${tiles.join('\n<br>\n')}
</p>

### Toolbox

<p align="left">
  ${pic(`https://skillicons.dev/icons?i=${ICONS_ROW}&theme=dark`, `https://skillicons.dev/icons?i=${ICONS_ROW}&theme=light`, 'TypeScript, JavaScript, Python, Node.js, React, Next.js, Tailwind, C#, Flutter, Docker, PostgreSQL, GitHub Actions, Cloudflare, Linux, Kali Linux')}
</p>
<p align="left">
  ${badge('Claude Code', 'claude', 'D97757')}
  ${badge('MCP', 'modelcontextprotocol', '0d1117')}
  ${badge('Agent Skills', 'anthropic', '191919')}
  ${badge('Metasploit', 'metasploit', '2596CD')}
</p>

### Activity

<p align="center">
  ${pic('assets/stats/stats-dark.svg', 'assets/stats/stats-light.svg', 'GitHub stats', 'height="170"')}
  ${pic('assets/stats/langs-dark.svg', 'assets/stats/langs-light.svg', 'Top languages', 'height="170"')}
</p>
<p align="center">
  ${pic(streak('github-dark-blue'), streak('default'), 'Total contributions and longest streak', 'height="170"')}
</p>
<p align="center">
  ${pic(snake('github-snake-dark.svg'), snake('github-snake.svg'), 'A snake eating my contribution graph', 'width="100%"')}
</p>
`;
out('README.md', README);
console.log('ok', CONTRIBUTIONS.length, 'contributions,', TOTAL, 'stars');

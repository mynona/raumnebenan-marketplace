#!/usr/bin/env node
// Renders the user journey of a saved shadowing script into a self-contained, printable question map (HTML).
// The journey is the head of the map (one column per activity); the questions are the rows. The questions are fixed
// in this file; the script only supplies the header data and the journey.
// Usage: node render-question-map.mjs <post-study-interview-script.md> <question-map.html>
// Prints warnings to stderr (exit code 0); exits with 1 when the script holds no usable user journey.
import { readFileSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';

const [, , inPath, outPath] = process.argv;
if (!inPath || !outPath) {
  console.error('Usage: node render-question-map.mjs <post-study-interview-script.md> <question-map.html>');
  process.exit(2);
}

const md = readFileSync(inPath, 'utf8').replace(/\r\n/g, '\n');
const warnings = [];

// ---------- helpers ----------

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Escapes, then turns `{detail needed: …}` placeholders into a visible gap badge.
const inline = (s) => esc(s).replace(/\{detail needed: ([^}]*)\}/g, '<span class="gap">detail needed: $1</span>');

const field = (label) => {
  const m = md.match(new RegExp(`^\\*\\*${label}:\\*\\*\\s*(.+?)(?:\\s*<br>)?\\s*$`, 'm'));
  return m ? m[1].trim() : '';
};

const fm = md.match(/^---\n([\s\S]*?)\n---/);
const status = (fm && fm[1].match(/^status:\s*(.+)$/m)?.[1].trim()) || 'draft';

const title = md.match(/^# Shadowing script: (.+)$/m)?.[1].trim();
if (!title) {
  console.error('Heading "# Shadowing script: <research-name>" not found');
  process.exit(1);
}

// ---------- journey ----------

const section = md.match(/^## User journey\n([\s\S]*?)(?=^## |(?![\s\S]))/m);
if (!section) {
  console.error('Section "## User journey" not found');
  process.exit(1);
}
const splitRow = (line) => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
const tableLines = section[1].split('\n').filter((l) => l.trim().startsWith('|'));
if (tableLines.length < 3) {
  console.error('The user journey holds no activity rows');
  process.exit(1);
}
const header = splitRow(tableLines[0]).map((h) => h.toLowerCase());
if (header.join('|') !== '#|activity|steps|watch for') {
  console.error('The journey table must have the columns: # | Activity | Steps | Watch for');
  process.exit(1);
}

// `(assumption)` at the end of an item marks what the skill proposed; the user's own words carry no tag.
const parseItem = (s) => {
  const m = s.trim().match(/^(.*?)\s*\(assumption\)$/);
  return { text: (m ? m[1] : s).trim(), assumed: Boolean(m) };
};
const items = (cell) => cell.split(';').map((s) => s.trim()).filter(Boolean).map(parseItem);

const activities = tableLines.slice(2).map(splitRow).map((r, i) => ({
  n: r[0] || String(i + 1),
  name: parseItem(r[1] || ''),
  steps: items(r[2] || ''),
  watch: items(r[3] || ''),
}));
if (activities.length > 8) warnings.push(`The journey has ${activities.length} activities; the map is made for at most 8. Group neighbouring activities that share one mindset.`);
if (activities.length < 2) warnings.push('The journey has fewer than 2 activities.');
for (const a of activities) {
  if (!a.steps.length) warnings.push(`Activity "${a.name.text}" has no steps.`);
}

const meta = {
  subject: field('Subject'),
  role: field('Shadowed role'),
  observer: field('Observer'),
  job: field('Job'),
  starts: field('Starts when'),
  ends: field('Ends when'),
};
for (const [k, v] of Object.entries(meta)) {
  if (!v && k !== 'observer') warnings.push(`Missing "${k}" in the script.`);
}

// ---------- the questions (fixed) ----------

const GROUPS = [
  {
    cls: 'follow',
    title: 'Short follow-up after an activity',
    hint: 'When an activity is completed. Keep it short.',
    rows: [
      { q: 'What can usually go wrong here?' },
      { q: 'Which parts do you experience in a positive way?', probe: 'What do you find satisfying?' },
      { q: 'What do you find annoying?' },
      { q: 'I noticed … Can you explain what happened there?', probe: 'Write down what you observed that needs clarification.' },
    ],
  },
  {
    cls: 'work',
    title: 'Understanding the work',
    hint: 'When, how and why something is done, with whom and with what.',
    rows: [
      { q: 'When, how and why do you do this?', probe: 'What are your habits here?' },
      { q: 'Which tools, products or work-arounds do you use?', probe: 'What do you use together with them?' },
      { q: 'Who else is involved? Where do you interact with other roles or departments?' },
      { q: 'Where do you wait, and which steps are critical?', probe: 'Which steps must happen so that the job gets done?' },
    ],
  },
  {
    cls: 'empathy',
    title: 'Empathy: observations',
    hint: 'Write down what you see and hear; keep facts apart from your interpretation. Think and Feel only the participant can tell.',
    rows: [
      { how: 'Observe', name: 'Do', probe: 'What priorities do they set? What behaviour can I observe: verbal and non-verbal, habits, distractions, waiting?' },
      { how: 'Observe', name: 'Say', probe: 'What do they tell others? How do they express pains or gains?' },
      { how: 'Observe or ask', name: 'See', probe: 'What do they see around them? How do they perceive their world changing?' },
      { how: 'Observe or ask', name: 'Hear', probe: 'What do superiors and colleagues tell them? What influences them?' },
      { how: 'Ask', name: 'Think', probe: 'How do they come to decisions? What are their goals? What is success?' },
      { how: 'Ask', name: 'Feel', probe: 'What do they hope for or fear? What overwhelms them? What makes them happy?' },
    ],
  },
];

const OVERALL = [
  'Imagine you go on vacation and I should jump in for you. How would you onboard me?',
  'Did I understand the journey correctly? What is missing, or in the wrong order?',
  'Which parts of your work did I not see? How could we capture them?',
  'Is there anything else that helps us understand how you work?',
];

// ---------- rendering ----------

const N = activities.length;
const li = (it) => `<li${it.assumed ? ' class="a"' : ''}>${inline(it.text)}</li>`;
const list = (its) => (its.length ? `<ul>${its.map(li).join('')}</ul>` : '<ul><li class="a">…</li></ul>');

const head = activities
  .map((a) => `<th scope="col"><span class="n">${esc(a.n)}</span><span class="act${a.name.assumed ? ' a' : ''}">${inline(a.name.text)}</span></th>`)
  .join('');

const journeyRows = `
      <tr class="group journey"><th colspan="${N + 1}" scope="colgroup">Imagined user journey <small>Your hypothesis before shadowing, not the real journey. Italic = proposed by the skill. Note every difference; correct the journey afterwards.</small></th></tr>
      <tr><th scope="row">Steps</th>${activities.map((a) => `<td class="static">${list(a.steps)}</td>`).join('')}</tr>
      <tr><th scope="row">Watch for<small>critical steps, waiting, hand-overs, work-arounds</small></th>${activities.map((a) => `<td class="static">${list(a.watch)}</td>`).join('')}</tr>`;

const noteCells = (label) => activities.map((a) => `<td class="note" contenteditable="true" role="textbox" aria-label="${esc(`${label}, ${a.name.text}`)}"></td>`).join('');

const groupRows = GROUPS.map((g) => {
  const rows = g.rows.map((r) => {
    const label = r.name
      ? `<span class="how">${esc(r.how)}</span><strong>${esc(r.name)}</strong><span class="probe">${esc(r.probe)}</span>`
      : `<strong>${esc(r.q)}</strong>${r.probe ? `<span class="probe">${esc(r.probe)}</span>` : ''}`;
    return `
      <tr><th scope="row">${label}</th>${noteCells(r.name || r.q)}</tr>`;
  }).join('');
  return `
      <tr class="group ${g.cls}"><th colspan="${N + 1}" scope="colgroup">${esc(g.title)} <small>${esc(g.hint)}</small></th></tr>${rows}`;
}).join('');

const overall = OVERALL.map((q) => `<p class="q">${esc(q)}</p>`).join('\n    ');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Question map: ${esc(title)}</title>
<style>
  :root { --journey: #e5e6e8; --follow: #fbe9e8; --work: #e0e9f4; --empathy: #e8f0e1;
          --ink: #1c1c1e; --muted: #5d6166; --badge: #1c1c1e; }
  * { box-sizing: border-box; }
  body { margin: 0; padding: 20px; background: #f1f2f3; color: var(--ink);
         font-family: system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif; }
  .meta { max-width: 1400px; margin: 0 auto 8px; display: flex; flex-wrap: wrap; gap: 4px 24px; font-size: .85rem; color: var(--muted); }
  .meta strong { color: var(--ink); }
  .hintbar { max-width: 1400px; margin: 0 auto 10px; font-size: .78rem; color: var(--muted); }
  .map { max-width: 1400px; margin: 0 auto; background: #fff; border-radius: 6px; overflow: hidden; }
  .bounds { margin: 0; padding: 8px 12px; font-size: .8rem; background: var(--journey); }
  table { width: 100%; border-collapse: collapse; table-layout: fixed; }
  col.label { width: 17%; }
  th, td { border: 1px solid #c9cbce; padding: 6px 8px; vertical-align: top; text-align: left; font-weight: 400; }
  thead th { background: var(--journey); font-size: .85rem; vertical-align: middle; }
  thead th .n { display: inline-flex; width: 22px; height: 22px; margin-right: 6px; border-radius: 50%; background: var(--badge); color: #fff;
                font-size: .75rem; font-weight: 700; align-items: center; justify-content: center; vertical-align: middle; }
  thead th .act { font-weight: 700; vertical-align: middle; }
  tbody th[scope="row"] { font-size: .76rem; line-height: 1.3; background: #fafafa; }
  tbody th[scope="row"] strong { display: block; font-weight: 700; }
  th small { display: block; font-weight: 400; color: var(--muted); font-size: .68rem; }
  .probe { display: block; color: var(--muted); font-size: .7rem; margin-top: 2px; }
  .how { display: inline-block; margin-bottom: 2px; padding: 0 5px; border: 1px solid var(--muted); border-radius: 8px; font-size: .62rem; color: var(--muted); text-transform: uppercase; letter-spacing: .03em; }
  tr.group th { font-size: .85rem; font-weight: 700; padding: 6px 8px; }
  tr.group th small { display: inline; margin-left: 8px; }
  tr.journey th { background: var(--journey); } tr.follow th { background: var(--follow); }
  tr.work th { background: var(--work); } tr.empathy th { background: var(--empathy); }
  td.static ul { margin: 0; padding-left: 14px; font-size: .74rem; line-height: 1.3; }
  td.static li { margin-bottom: 2px; }
  .a { font-style: italic; color: #3a3d42; }
  .gap { background: #fff3c4; padding: 0 3px; border-radius: 3px; font-style: normal; }
  td.note { height: 54px; font-size: .78rem; }
  td.note:focus { outline: 2px solid var(--ink); outline-offset: -2px; background: #fffdf3; }
  .overall { padding: 10px 14px 12px; background: var(--journey); }
  .overall h2 { margin: 0 0 6px; font-size: .95rem; }
  .q { margin: 0 0 6px; font-size: .82rem; font-weight: 700; line-height: 1.35; cursor: pointer; border-radius: 3px; }
  .q:hover { background: #f1f2f3; }
  .q:focus-visible { outline: 2px solid var(--ink); outline-offset: 1px; }
  .q.done { text-decoration: line-through; opacity: .4; }
  .credit { max-width: 1400px; margin: 6px auto 0; font-size: .72rem; color: var(--muted); }
  .credit a { color: inherit; }
  .credit a:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
  @page { size: A4 landscape; margin: 6mm; }
  @media print {
    body { background: #fff; padding: 0; margin: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .hintbar { display: none; }
    .meta { font-size: 7.5pt; margin-bottom: 3px; max-width: none; }
    .map, .credit { max-width: none; border-radius: 0; }
    .bounds { font-size: 7pt; padding: 3px 6px; }
    col.label { width: 24%; }
    th, td { padding: 1.5px 4px; line-height: 1.2; }
    thead { display: table-header-group; }
    thead th { font-size: 7.5pt; } thead th .n { width: 14px; height: 14px; font-size: 6.5pt; margin-right: 3px; }
    tbody th[scope="row"] { font-size: 6.4pt; } th small, .probe { font-size: 5.6pt; } .how { font-size: 5pt; }
    tr.group th { font-size: 7.5pt; padding: 3px 4px; }
    td.static ul { font-size: 6.2pt; padding-left: 9px; }
    td.note { height: 5mm; }
    .qs { columns: 2; column-gap: 16px; } .q { break-inside: avoid; }
    .overall { padding: 4px 8px; } .overall h2 { font-size: 8pt; margin-bottom: 3px; } .q { font-size: 6.8pt; margin-bottom: 2px; }
    .credit { font-size: 6pt; margin-top: 2px; } .credit p { margin: 0; }
    tr, .overall { break-inside: avoid; }
  }
</style>
</head>
<body>
<div class="meta">
  <span><strong>Research:</strong> ${inline(title)}</span>
  <span><strong>Subject:</strong> ${inline(meta.subject || '…')}</span>
  <span><strong>Shadowed role:</strong> ${inline(meta.role || '…')}</span>
  <span><strong>Observer:</strong> ${inline(meta.observer || '…')}</span>
  <span><strong>Participant:</strong> ________</span>
  <span><strong>Date:</strong> ________</span>
  <span><strong>Status:</strong> ${esc(status)}</span>
</div>
<p class="hintbar">Click into a cell to type notes (they are not saved: print the page or save it as PDF). Click an overall question to cross it out once asked. Print landscape; let the browser scale to fit when the journey has more than five activities.</p>

<main class="map">
  <p class="bounds"><strong>Job:</strong> ${inline(meta.job || '…')} · <strong>Starts when:</strong> ${inline(meta.starts || '…')} · <strong>Ends when:</strong> ${inline(meta.ends || '…')}</p>
  <table>
    <colgroup><col class="label">${'<col>'.repeat(N)}</colgroup>
    <thead><tr><th scope="col">Activity</th>${head}</tr></thead>
    <tbody>${journeyRows}${groupRows}
    </tbody>
  </table>
  <section class="overall" aria-label="Overall questions, asked once">
    <h2>Overall, once (post-study interview)</h2>
    <div class="qs">
    ${overall}
    </div>
  </section>
</main>

<footer class="credit">
  <p><a href="${esc(basename(inPath))}">Shadowing script (Markdown)</a></p>
  <p>Based on the methods at <a href="https://www.raumnebenan.de/reader/research-methods/shadowing/">Shadowing</a> ·
  <a href="https://www.raumnebenan.de/reader/sense-toolbox/empathy-mapping/">Empathy Map</a> ·
  <a href="https://www.raumnebenan.de/reader/backlog-management/story-mapping/">Story Mapping (User Journey)</a></p>
</footer>

<script>
  document.querySelectorAll('.q').forEach(function (q) {
    q.setAttribute('tabindex', '0');
    q.setAttribute('role', 'checkbox');
    q.setAttribute('aria-checked', 'false');
    function toggle() {
      var done = q.classList.toggle('done');
      q.setAttribute('aria-checked', done ? 'true' : 'false');
    }
    q.addEventListener('click', toggle);
    q.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });
  });
</script>
</body>
</html>
`;

writeFileSync(outPath, html, 'utf8');
for (const w of warnings) console.error(`warning: ${w}`);
console.log(`Rendered ${N} activities to ${outPath}`);

#!/usr/bin/env node
// Renders a saved plan-workshop.md into a self-contained HTML file: header, planning sections, a time-axis
// visualization of the schedule (as in the raumnebenan.de articles), schedule table, flow check, checklist, facilitation tips.
// Usage: node render-workshop-plan.mjs <plan-workshop.md> <plan-workshop.html>
// Prints schedule warnings to stderr (exit code 0); exits with 1 when the Markdown cannot be rendered.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const [, , inPath, outPath] = process.argv;
if (!inPath || !outPath) {
  console.error('Usage: node render-workshop-plan.mjs <plan-workshop.md> <plan-workshop.html>');
  process.exit(2);
}

const here = dirname(fileURLToPath(import.meta.url));
const template = readFileSync(join(here, '..', 'templates', 'plan-workshop.html'), 'utf8');
const md = readFileSync(inPath, 'utf8').replace(/\r\n/g, '\n');
const warnings = [];

// ---------- helpers ----------

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const TAG_RE = /\s*\((source: .*|assumption|detail needed: .*)\)\s*$/;
const TAG_LABEL = { source: 'source', assumption: 'assumption', gap: 'detail needed' };

function splitTag(s) {
  const m = s.match(TAG_RE);
  if (!m) return { text: s.trim(), tag: null };
  const raw = m[1];
  const kind = raw.startsWith('source') ? 'source' : raw === 'assumption' ? 'assumption' : 'gap';
  return { text: s.slice(0, m.index).trim(), tag: { kind, detail: kind === 'assumption' ? '' : raw.replace(/^(source|detail needed):\s*/, '') } };
}

function badge(tag) {
  if (!tag) return '';
  const detail = tag.detail ? ` <span class="detail">${esc(tag.detail)}</span>` : '';
  return ` <span class="tag ${tag.kind}">${TAG_LABEL[tag.kind]}</span>${detail}`;
}

function inline(s) {
  return esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2">$1</a>');
}

const itemHtml = (s) => {
  const { text, tag } = splitTag(s);
  return `${inline(text)}${badge(tag)}`;
};

function bullets(lines) {
  // Supports one nesting level (two or more leading spaces) and checkboxes.
  const out = [];
  let open = false;
  for (const line of lines) {
    const m = line.match(/^(\s*)(?:[-*]|\d+\.)\s+(.*)$/);
    if (!m) continue;
    const nested = m[1].length >= 2;
    const body = m[2].replace(/^\[[ xX]\]\s+/, '');
    const isCheck = /^\s*[-*]\s+\[[ xX]\]/.test(line);
    const li = `<li${isCheck ? ' class="check"' : ''}>${itemHtml(body)}`;
    if (nested) {
      if (!open) { out.push('<ul>'); open = true; }
      out.push(`${li}</li>`);
    } else {
      if (open) { out.push('</ul></li>'); open = false; } else if (out.length) out.push('</li>');
      out.push(li);
    }
  }
  if (open) out.push('</ul></li>'); else if (out.length) out.push('</li>');
  return out.join('\n');
}

function emptyItem() {
  return '<li class="empty">Nothing captured yet</li>';
}

function splitRow(line) {
  return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
}

function parseTable(text) {
  const lines = text.split('\n').filter((l) => l.trim().startsWith('|'));
  if (lines.length < 2) return null;
  const header = splitRow(lines[0]);
  const rows = lines.slice(2).map(splitRow);
  return { header, rows };
}

// ---------- parsing ----------

const frontmatter = {};
const fm = md.match(/^---\n([\s\S]*?)\n---/);
if (fm) {
  for (const line of fm[1].split('\n')) {
    const m = line.match(/^(\w+):\s*(.*)$/);
    if (m) frontmatter[m[1]] = m[2].replace(/^"|"$/g, '');
  }
}

const titleMatch = md.match(/^\*\*Workshop Plan (\S+): (.+?)\*\* \(source: (.*)\)\s*$/m);
if (!titleMatch) throw new Error('Heading "**Workshop Plan <id>: <title>** (source: …)" not found');
const [, workshopId, workshopTitle, sourceRef] = titleMatch;

const topSections = {};
const parts = md.split(/^# (.+)$/m);
for (let i = 1; i < parts.length; i += 2) topSections[parts[i].trim()] = parts[i + 1] || '';

const numbered = {};
for (const text of Object.values(topSections)) {
  const chunks = text.split(/^\*\*(\d)\. (.+?)\*\*\s*$/m);
  for (let i = 1; i < chunks.length; i += 3) numbered[chunks[i]] = { title: chunks[i + 1], body: chunks[i + 2] || '' };
}
const sectionItems = (n) => {
  const sec = numbered[n];
  if (!sec) return emptyItem();
  // Section 5 is rendered by the schedule view.
  const lines = sec.body.split('\n').filter((l) => /^\s*[-*]\s+/.test(l));
  return lines.length ? bullets(lines) : emptyItem();
};

function findSection(prefix) {
  const key = Object.keys(topSections).find((k) => k.startsWith(prefix));
  return key ? topSections[key] : '';
}

// ---------- schedule ----------

const toMin = (t) => {
  const m = String(t).match(/^(\d{1,2}):(\d{2})$/);
  if (!m) throw new Error(`Invalid time "${t}" in the schedule table (expected hh:mm)`);
  return Number(m[1]) * 60 + Number(m[2]);
};
const fmt = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const TYPES = new Set(['start', 'work', 'break', 'lunch', 'close', 'buffer']);

function parseDays(scheduleText) {
  const chunks = scheduleText.split(/^## (.+)$/m);
  const days = [];
  for (let i = 1; i < chunks.length; i += 2) {
    const name = chunks[i].trim();
    const body = chunks[i + 1] || '';
    const table = parseTable(body.split(/^### /m)[0]);
    if (!table) throw new Error(`No schedule table found under "## ${name}"`);
    const col = (label) => table.header.findIndex((h) => h.toLowerCase() === label);
    const idx = { time: col('time'), block: col('block'), type: col('type'), min: col('min'), steps: col('steps (min)'), from: col('builds on'), result: col('result'), basis: col('timing basis') };
    for (const [k, v] of Object.entries(idx)) if (v < 0) throw new Error(`Schedule table of "${name}" lacks the column for "${k}"`);
    const blocks = table.rows.map((r) => {
      const type = r[idx.type].toLowerCase();
      if (!TYPES.has(type)) throw new Error(`Unknown block type "${r[idx.type]}" in "${name}"`);
      const minutes = Number(r[idx.min]);
      if (!Number.isFinite(minutes) || minutes <= 0) throw new Error(`Invalid minutes "${r[idx.min]}" for block "${r[idx.block]}"`);
      const start = toMin(r[idx.time]);
      return { name: r[idx.block], type, start, min: minutes, end: start + minutes, steps: r[idx.steps], from: r[idx.from], result: r[idx.result], basis: r[idx.basis] };
    });
    if (!blocks.length) throw new Error(`Schedule of "${name}" is empty`);
    const timing = (body.split(/^### Timing check\s*$/m)[1] || '').split(/^### /m)[0];
    const flow = parseTable((body.split(/^### Flow check\s*$/m)[1] || '').split(/^### /m)[0]);
    days.push({ name, blocks, timing, flow });
  }
  if (!days.length) throw new Error('No "## Day …" schedule found under "# Schedule"');
  return days;
}

function checkDay(day) {
  const { name, blocks } = day;
  let sinceBreak = 0;
  blocks.forEach((b, i) => {
    const prev = blocks[i - 1];
    if (prev && prev.end !== b.start) warnings.push(`${name}: "${b.name}" starts at ${fmt(b.start)} but the previous block ends at ${fmt(prev.end)}`);
    if (b.steps && b.steps !== '–' && b.steps !== '-') {
      const sum = b.steps.split(',').reduce((s, part) => s + (Number((part.trim().match(/(\d+)\s*$/) || [])[1]) || 0), 0);
      if (sum !== b.min) warnings.push(`${name}: steps of "${b.name}" add up to ${sum} min, the block has ${b.min} min`);
    }
    if (b.type === 'work') {
      sinceBreak += b.min;
      if (b.min > 90) warnings.push(`${name}: "${b.name}" is ${b.min} min; the articles recommend work blocks of 60 to 90 min at most`);
      if (b.from === '–' || b.from === '-' || !b.from) warnings.push(`${name}: "${b.name}" has no "Builds on" entry (flow)`);
      if (b.result === '–' || b.result === '-' || !b.result) warnings.push(`${name}: "${b.name}" has no result (flow)`);
    } else if (b.type === 'break' || b.type === 'lunch') {
      sinceBreak = 0;
    }
    if (sinceBreak > 90) { warnings.push(`${name}: more than 90 min of work without a break before "${b.name}" ends`); sinceBreak = 0; }
  });
  const first = blocks.find((b) => b.type === 'work');
  const startOverhead = blocks.filter((b) => b.type === 'start').reduce((s, b) => s + b.min, 0);
  if (first && startOverhead === 0) warnings.push(`${name}: no start block (arriving/onboarding) before the first work block`);
  const close = blocks.filter((b) => b.type === 'close').reduce((s, b) => s + b.min, 0);
  if (!close) warnings.push(`${name}: no closing block`);
  else if (close < 10) warnings.push(`${name}: closing is ${close} min (at least 10 min recommended when feedback is wanted)`);
  if (!blocks.some((b) => b.type === 'buffer') && !blocks.some((b) => /buffer/i.test(b.steps))) warnings.push(`${name}: no buffer planned`);

  // Time-of-day recommendations
  const dayStart = blocks[0].start;
  const dayEnd = blocks.at(-1).end;
  if (dayStart < 10 * 60) warnings.push(`${name}: starts at ${fmt(dayStart)}; start at 10:00 or later so participants can check their regular project work first`);
  const lunch = blocks.find((b) => b.type === 'lunch');
  if (dayStart <= 12 * 60 && dayEnd >= 13 * 60) {
    if (!lunch) warnings.push(`${name}: the workshop spans 12:00–13:00; plan a lunch break at this time`);
    else if (lunch.start < 11 * 60 + 45 || lunch.start > 13 * 60) warnings.push(`${name}: lunch starts at ${fmt(lunch.start)}; recommended is a lunch break between 12:00 and 13:00`);
  }
  if (lunch && lunch.min < 60) warnings.push(`${name}: lunch is ${lunch.min} min; the article recommends at least 60 min`);
  const late = blocks.filter((b) => b.type === 'work' && b.end > 15 * 60 + 30);
  if (late.length) warnings.push(`${name}: work continues after 15:30 ("${late.map((b) => b.name).join('", "')}"); participants may be tired, keep late blocks light and short and consider an energizer`);
}

const sum = (blocks, type) => blocks.filter((b) => b.type === type).reduce((s, b) => s + b.min, 0);

// ---------- timeline drawing (axis style of the raumnebenan.de articles) ----------

function timelineSvg(day) {
  const { blocks } = day;
  const first = Math.min(...blocks.map((b) => b.start));
  const last = Math.max(...blocks.map((b) => b.end));
  const axisStart = (Math.floor(first / 60) - 1) * 60;
  const axisEnd = (Math.ceil(last / 60) + 1) * 60;
  const L = 58, R = 1628, W = 1684, H = 590, top = 45, bottom = 431;
  const x = (m) => L + ((m - axisStart) / (axisEnd - axisStart)) * (R - L);
  const out = [`<svg class="timeline" viewBox="0 0 ${W} ${H}" role="img" aria-label="Schedule of ${esc(day.name)} on a time axis">`];
  out.push('<defs><pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#9bd9c3" stroke-width="2"/></pattern></defs>');
  for (let m = axisStart; m <= axisEnd; m += 60) {
    out.push(`<line x1="${x(m).toFixed(1)}" y1="0" x2="${x(m).toFixed(1)}" y2="${H}" class="grid"/>`);
    out.push(`<text x="${(x(m) + 22).toFixed(1)}" y="${H - 8}" transform="rotate(-90 ${(x(m) + 22).toFixed(1)} ${H - 8})" class="hour">${fmt(m % 1440)}</text>`);
  }
  for (const b of blocks) {
    const bx = x(b.start), bw = x(b.end) - x(b.start);
    const tip = `${b.name} · ${fmt(b.start)}–${fmt(b.end)} · ${b.min} min`;
    const fill = b.type === 'work' ? 'work' : b.type === 'start' || b.type === 'close' ? 'edge' : b.type === 'buffer' ? 'buffer' : 'pause';
    if (fill !== 'pause') out.push(`<rect x="${bx.toFixed(1)}" y="${top}" width="${bw.toFixed(1)}" height="${bottom - top}" class="block ${fill}"><title>${esc(tip)}</title></rect>`);
    const size = Math.max(8, Math.min(15, bw - 6));
    const label = b.name.length > 44 ? `${b.name.slice(0, 43)}…` : b.name;
    const cx = bx + bw / 2 + size / 3;
    const cy = (top + bottom) / 2;
    out.push(`<text x="${cx.toFixed(1)}" y="${cy}" transform="rotate(-90 ${cx.toFixed(1)} ${cy})" text-anchor="middle" font-size="${size.toFixed(1)}" class="label ${b.type}"><title>${esc(tip)}</title>${esc(label)}</text>`);
  }
  out.push('</svg>');
  return out.join('\n');
}

function scheduleTable(day) {
  const head = ['Time', 'Block', 'Min', 'Steps (min)', 'Builds on', 'Result', 'Timing basis'];
  const rows = day.blocks.map((b) => {
    const basis = /^user/i.test(b.basis) ? 'source' : /^guidance/i.test(b.basis) ? 'assumption' : 'gap';
    const basisLabel = basis === 'source' ? 'user estimate' : basis === 'assumption' ? 'guidance' : esc(b.basis || 'unknown');
    return `<tr class="row ${b.type}"><td>${fmt(b.start)}</td><td><strong>${esc(b.name)}</strong><span class="type">${b.type}</span></td><td class="num">${b.min}</td><td>${inline(b.steps)}</td><td>${inline(b.from)}</td><td>${inline(b.result)}</td><td><span class="tag ${basis}">${basisLabel}</span></td></tr>`;
  });
  return `<div class="matrix-container"><table class="matrix"><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('\n')}</tbody></table></div>`;
}

function flowView(day) {
  const rows = day.flow ? day.flow.rows.filter((r) => r.length >= 3 && !/^</.test(r[0])) : [];
  if (!rows.length) return '<p class="empty">No flow check captured yet.</p>';
  return `<ol class="flow">${rows.map((r) => `<li><span class="from">${inline(r[0])}</span><span class="arrow" aria-hidden="true">→</span><span class="to">${inline(r[1])}</span><span class="why">${inline(r[2])}</span></li>`).join('\n')}</ol>`;
}

function summaryCards(day) {
  const total = day.blocks.at(-1).end - day.blocks[0].start;
  const work = sum(day.blocks, 'work');
  const start = sum(day.blocks, 'start');
  const pauses = sum(day.blocks, 'break') + sum(day.blocks, 'lunch');
  const close = sum(day.blocks, 'close');
  const buffer = sum(day.blocks, 'buffer');
  const card = (label, value) => `<div class="logistics-item"><div class="logistics-label">${label}</div><div class="logistics-value">${value}</div></div>`;
  return `<div class="logistics-grid">${card('Frame', `${fmt(day.blocks[0].start)}–${fmt(day.blocks.at(-1).end)} (${total} min)`)}${card('Working time', `${work} min (${Math.round((work / total) * 100)} %)`)}${card('Start overhead', `${start} min`)}${card('Breaks and lunch', `${pauses} min`)}${card('Closing', `${close} min`)}${card('Buffer', `${buffer} min`)}</div>`;
}

function scheduleHtml(days) {
  const intro = (numbered['5']?.body || '').split(/^## /m)[0].split('\n').filter((l) => l.trim() && !/^\s*[-*]\s/.test(l)).join(' ');
  const parts = [intro ? `<p class="hint">${inline(intro)}</p>` : ''];
  for (const day of days) {
    checkDay(day);
    const timing = day.timing.split('\n').filter((l) => /^\s*[-*]\s/.test(l));
    parts.push(`<div class="day"><h3>${esc(day.name)}</h3>${summaryCards(day)}<div class="timeline-box">${timelineSvg(day)}<p class="legend-line"><span class="swatch edge"></span> start / closing <span class="swatch work"></span> work <span class="swatch buffer"></span> buffer <span class="swatch pause"></span> break / lunch (gap)</p></div>${scheduleTable(day)}<div class="columns"><div class="box"><h4>Timing check</h4><ul>${timing.length ? bullets(timing) : emptyItem()}</ul></div><div class="box"><h4>Flow check: each result feeds the next block</h4>${flowView(day)}</div></div></div>`);
  }
  return parts.join('\n');
}

// ---------- checklist and tips ----------

function groupedLists(text, cls) {
  const chunks = text.split(/^## (.+)$/m);
  const out = [];
  for (let i = 1; i < chunks.length; i += 2) {
    const lines = (chunks[i + 1] || '').split('\n').filter((l) => /^\s*[-*]\s+/.test(l));
    if (!lines.length) continue;
    out.push(`<div class="${cls}"><h4>${esc(chunks[i].trim())}</h4><ul>${bullets(lines)}</ul></div>`);
  }
  return out.join('\n') || `<p class="empty">Nothing captured yet</p>`;
}

const detailGaps = (() => {
  const lines = findSection('Detail Gaps').split('\n').filter((l) => /^\s*(\d+\.|[-*])\s+/.test(l));
  return lines.length ? bullets(lines) : emptyItem();
})();
const notes = (() => {
  const lines = findSection('Facilitation Notes').split('\n').filter((l) => /^\s*[-*]\s+/.test(l));
  return lines.length ? bullets(lines) : emptyItem();
})();

const tipsText = findSection('Facilitation Tips');
const tipsSource = (tipsText.match(/^Source: (.*)$/m) || [, ''])[1];

// ---------- fill the template ----------

const days = parseDays(findSection('Schedule'));
const values = {
  WORKSHOP_ID: esc(workshopId),
  WORKSHOP_TITLE: esc(workshopTitle),
  WORKSHOP_GOAL: esc(((numbered['2']?.body || '').match(/^\s*-\s+(.*)$/m) || [, 'Unknown'])[1].replace(TAG_RE, '')),
  STATUS: esc(frontmatter.status || 'draft'),
  FORMAT: esc(frontmatter.format || 'unknown'),
  CREATION_DATE: esc(frontmatter.created || ''),
  SOURCE_REFERENCE: esc(sourceRef),
  SECTION_1: sectionItems('1'),
  SECTION_2: sectionItems('2'),
  SECTION_3: sectionItems('3'),
  SECTION_4: sectionItems('4'),
  SCHEDULE: scheduleHtml(days),
  SECTION_6: sectionItems('6'),
  SECTION_7: sectionItems('7'),
  DETAIL_GAPS: detailGaps,
  FACILITATION_NOTES: notes,
  CHECKLIST: groupedLists(findSection('Workshop Preparation Checklist'), 'checklist-section'),
  TIPS: groupedLists(tipsText, 'tip-section'),
  TIPS_SOURCE: inline(tipsSource),
};

let html = template.replace(/<!--[\s\S]*?-->/g, '');
html = html.replace(/\{\{([A-Z0-9_]+)\}\}/g, (_, key) => {
  if (!(key in values)) throw new Error(`Template placeholder {{${key}}} has no value`);
  return values[key];
});
if (/\{\{|\}\}/.test(html)) throw new Error('Unreplaced placeholder left in the HTML');
if (/<[^>]*(src|href)="(?!https?:|#)/.test(html) || /<(script|link)\b/i.test(html)) throw new Error('External resource found in the HTML');

writeFileSync(outPath, html);
for (const w of warnings) console.error(`WARNING: ${w}`);
console.log(`Rendered ${outPath} (${days.length} day(s), ${warnings.length} warning(s))`);

#!/usr/bin/env node
// Renders a saved stakeholder-map.md into a self-contained HTML file with every stakeholder map view.
// Usage: node render-stakeholder-map.mjs <stakeholder-map.md> <stakeholder-map.html>
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const [, , inPath, outPath] = process.argv;
if (!inPath || !outPath) {
  console.error('Usage: node render-stakeholder-map.mjs <stakeholder-map.md> <stakeholder-map.html>');
  process.exit(2);
}

const here = dirname(fileURLToPath(import.meta.url));
const template = readFileSync(join(here, '..', 'templates', 'stakeholder-map.html'), 'utf8');
const md = readFileSync(inPath, 'utf8');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const trunc = (s, n) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);

// ---------- parsing ----------

const TAG_RE = /\s*\((source: .*|assumption|evidence needed: .*)\)\s*$/;
const TAG_LABEL = { source: 'source', assumption: 'assumption', gap: 'evidence needed' };

function splitTag(s) {
  const m = s.match(TAG_RE);
  if (!m) return { text: s.trim(), tag: null };
  const raw = m[1];
  const kind = raw.startsWith('source') ? 'source' : raw === 'assumption' ? 'assumption' : 'gap';
  return { text: s.slice(0, m.index).trim(), tag: { kind, detail: raw.replace(/^(source|evidence needed):\s*/, '') } };
}

function badge(tag, withDetail = false) {
  if (!tag) return '';
  const detail = withDetail && tag.detail ? ` <span class="detail">${esc(tag.detail)}</span>` : '';
  return ` <span class="tag ${tag.kind}" title="${esc(tag.detail)}">${TAG_LABEL[tag.kind]}</span>${detail}`;
}

const frontmatter = {};
const fm = md.match(/^---\n([\s\S]*?)\n---/);
if (fm) for (const line of fm[1].split('\n')) {
  const m = line.match(/^(\w+):\s*(.*)$/);
  if (m) frontmatter[m[1]] = m[2].replace(/^"|"$/g, '');
}

const titleMatch = md.match(/^\*\*Stakeholder Map (\S+): (.+?)\*\* \(source: (.*)\)\s*$/m);
if (!titleMatch) throw new Error('Heading "**Stakeholder Map <id>: <name>** (source: …)" not found');
const [, mapId, mapTitle, sourceRef] = titleMatch;
const header = (label) => (md.match(new RegExp(`^\\*\\*${label}\\*\\*:\\s*(.*)$`, 'm')) || [, ''])[1];

const sections = {};
const parts = md.split(/^# (.+)$/m);
for (let i = 1; i < parts.length; i += 2) sections[parts[i].trim()] = parts[i + 1] || '';

const LAYERS = { I: 1, II: 2, III: 3, IV: 4 };
const word = (s, re, fallback = 'unknown') => ((s.match(re) || [])[1] || fallback).toLowerCase();
const layerOf = (s) => {
  const v = (s.match(/layer\s+(IV|III|II|I|none|unknown)\b/i) || [])[1];
  return v && LAYERS[v.toUpperCase()] ? LAYERS[v.toUpperCase()] : 0;
};

const stakeholders = [];
let current = null;
for (const line of (sections.Stakeholders || '').split('\n')) {
  const h = line.match(/^\*\*S(\d+)\. (.+?)\*\* \((internal|external|unknown)\):\s*(.*)$/);
  if (h) {
    current = { n: Number(h[1]), name: h[2], kind: h[3], who: splitTag(h[4]), power: {}, interest: {}, p2s: {}, s2p: {}, reason: { text: '', tag: null } };
    stakeholders.push(current);
    continue;
  }
  const f = line.match(/^- ([^:]+):\s*(.*)$/);
  if (!f || !current) continue;
  const label = f[1].trim().toLowerCase();
  const { text, tag } = splitTag(f[2]);
  if (label === 'power') current.power = { v: word(text, /^(high|low|unknown)/i), tag };
  else if (label === 'interest') current.interest = { v: word(text, /^(high|low|unknown)/i), tag };
  else if (label.startsWith('project')) current.p2s = { layer: layerOf(text), sign: word(text, /sign\s+(positive|negative|mixed|neutral|unknown)/i), tag, text };
  else if (label.startsWith('stakeholder')) current.s2p = { layer: layerOf(text), stance: word(text, /stance\s+(supporter|neutral|opponent|unknown)/i), tag, text };
  else if (label.startsWith('reason')) current.reason = { text, tag };
}
for (const s of stakeholders) {
  s.power.v ||= 'unknown';
  s.interest.v ||= 'unknown';
  s.p2s.sign ||= 'unknown';
  s.s2p.stance ||= 'unknown';
}
const byN = new Map(stakeholders.map((s) => [s.n, s]));

const relationships = [];
for (const line of (sections.Relationships || '').split('\n')) {
  const m = line.match(/^\d+\.\s+(.*)$/);
  if (!m) continue;
  const { text, tag } = splitTag(m[1]);
  const r = text.match(/^S(\d+)\s*→\s*S(\d+)\s*\|\s*([^|]+?)\s*\|\s*(\w+)/);
  if (r && byN.has(Number(r[1])) && byN.has(Number(r[2]))) {
    relationships.push({ from: byN.get(Number(r[1])), to: byN.get(Number(r[2])), type: r[3].toLowerCase(), strength: r[4].toLowerCase(), tag });
  }
}

const listItems = (body, bullet) => {
  const re = bullet ? /^- (.*)$/ : /^\d+\.\s+(.*)$/;
  const items = (body || '').split('\n').map((l) => l.match(re)).filter(Boolean).map((m) => splitTag(m[1]));
  return items.length
    ? items.map((i) => `<li>${esc(i.text)}${badge(i.tag, true)}</li>`).join('\n')
    : '<li class="empty">Nothing captured yet</li>';
};

// ---------- shared drawing helpers ----------

const label = (s) => `S${s.n} ${esc(s.name)}`;
const unplacedNote = (list, why) =>
  list.length ? `<p class="unplaced">Not yet placed (${why}): ${list.map(label).join(', ')}</p>` : '';

function dot(x, y, s, r = 20) {
  return `<g class="node ${s.kind === 'external' ? 'ext' : 'int'}"><title>${label(s)}</title>` +
    `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/><text x="${x.toFixed(1)}" y="${y.toFixed(1)}" dy=".35em">${s.n}</text></g>`;
}

const polar = (cx, cy, r, deg) => [cx + r * Math.cos((deg * Math.PI) / 180), cy - r * Math.sin((deg * Math.PI) / 180)];

// Maps the numbers in a diagram back to the stakeholder names.
const legendList = (list) => list.length
  ? `<ul class="ids">${list.map((s) => `<li><span class="pill ${s.kind === 'external' ? 'ext' : 'int'}">${s.n}</span>${esc(s.name)}</li>`).join('')}</ul>`
  : '';

// ---------- A: power / interest matrix ----------

// named = false: numbered dots, explained by a legend below. named = true: the stakeholder names listed in each quadrant.
function matrixView(named) {
  const W = 740, H = 485;
  const quads = {
    'high|low': { x: 246, y: 135, fill: '#e1f6ef', action: 'Keep satisfied', name: 'Subject' },
    'high|high': { x: 1014, y: 135, fill: '#b1ebd9', action: 'Manage closely', name: 'Player' },
    'low|low': { x: 246, y: 646, fill: '#f4f4f4', action: 'Monitor', name: 'Crowd' },
    'low|high': { x: 1014, y: 646, fill: '#acacac', action: 'Keep informed', name: 'Context Setters' },
  };
  const placed = new Map(Object.keys(quads).map((k) => [k, []]));
  const unplaced = [];
  for (const s of stakeholders) {
    const k = `${s.power.v}|${s.interest.v}`;
    if (placed.has(k)) placed.get(k).push(s); else unplaced.push(s);
  }
  let svg = '<svg viewBox="0 0 2000 1414" role="img" aria-label="Power and interest matrix">';
  for (const [k, q] of Object.entries(quads)) {
    svg += `<rect x="${q.x}" y="${q.y}" width="${W}" height="${H}" fill="${q.fill}"/>` +
      `<text x="${q.x + W / 2}" y="${q.y + 49}" text-anchor="middle" dy=".35em" font-size="30" font-weight="700" fill="#2f2f2f">${q.action}</text>` +
      `<text x="${q.x + W / 2}" y="${q.y + (named ? 105 : 220)}" text-anchor="middle" dy=".35em" font-size="${named ? 48 : 72}" font-weight="700" fill="#2f2f2f">${q.name}</text>`;
    const list = placed.get(k);
    if (named) {
      const rowsMax = 12, cols = Math.max(1, Math.ceil(list.length / rowsMax));
      const perCol = Math.ceil(list.length / cols), colW = (W - 40) / cols, fs = 22;
      const maxChars = Math.floor((colW - 40) / (fs * 0.55));
      list.forEach((s, i) => {
        const x = q.x + 30 + Math.floor(i / perCol) * colW, y = q.y + 150 + (i % perCol) * 28;
        svg += `<text x="${x}" y="${y}" font-size="${fs}" fill="#1f2a28"><title>${label(s)}</title>• ${esc(trunc(s.name, maxChars))}</text>`;
      });
      continue;
    }
    const rows = Math.max(1, Math.ceil(list.length / 12));
    const gap = rows > 3 ? Math.max(30, (H - 300 - 30) / (rows - 1)) : 56;
    list.forEach((s, i) => { svg += dot(q.x + 50 + (i % 12) * 58, q.y + 300 + Math.floor(i / 12) * gap, s, 22); });
  }
  svg += '<g stroke="#333" stroke-width="2" fill="#333">' +
    '<line x1="192" y1="1185" x2="192" y2="150"/><polygon points="192,133 184,148 200,148" stroke="none"/>' +
    '<line x1="192" y1="1185" x2="1740" y2="1185"/><polygon points="1756,1185 1741,1177 1741,1193" stroke="none"/></g>' +
    '<g font-size="20" font-weight="700" fill="#333" text-anchor="middle">' +
    '<text transform="translate(163 376) rotate(-90)">High Power</text><text transform="translate(163 888) rotate(-90)">Low Power</text>' +
    '<text x="616" y="1213">Low Interest</text><text x="1384" y="1213">High Interest</text></g></svg>';
  return svg + (named ? '' : legendList(stakeholders.filter((s) => !unplaced.includes(s)))) + unplacedNote(unplaced, 'power or interest unknown');
}

// ---------- B, C: radar views ----------

const CX = 842, CY = 595;
const RINGS = [57, 141, 283, 425, 566];
const PLAIN_RANGE = { all: [-165, 165] };
const ZONE_RANGE = { positive: [30, 160], negative: [-160, -30], neutral: [-22, 22] };

function layout(items, ranges) {
  const groups = new Map();
  for (const it of items) {
    const k = `${it.band}|${it.zone}`;
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(it);
  }
  const out = [];
  for (const [k, g] of groups) {
    const [band, zone] = k.split('|');
    const [a0, a1] = ranges[zone];
    const inner = RINGS[band - 1], outer = RINGS[band];
    g.forEach((it, i) => {
      const angle = a0 + ((i + 0.5) / g.length) * (a1 - a0);
      const radius = (inner + outer) / 2 + (g.length > 1 ? (i % 2 ? 0.2 : -0.2) * (outer - inner) : 0);
      const [x, y] = polar(CX, CY, radius, angle);
      out.push({ s: it.s, x, y });
    });
  }
  return out;
}

function radarView({ id, title, zones, pick }) {
  const items = [], unplaced = [];
  for (const s of stakeholders) {
    const { layer, zone } = pick(s);
    if (!layer) unplaced.push([s, 'layer unknown or none']);
    else if (zones && !zone) unplaced.push([s, 'sign or stance unknown']);
    else items.push({ s, band: layer, zone: zones ? zone : 'all' });
  }
  let svg = `<svg viewBox="0 0 1684 1191" role="img" aria-label="${esc(title)}">`;
  if (zones) {
    svg += `<defs><radialGradient id="gp-${id}"><stop offset="0" stop-color="#7fc4a6"/><stop offset="1" stop-color="#7fc4a6" stop-opacity="0"/></radialGradient>` +
      `<radialGradient id="gn-${id}"><stop offset="0" stop-color="#e394ad"/><stop offset="1" stop-color="#e394ad" stop-opacity="0"/></radialGradient>` +
      `<clipPath id="cu-${id}"><rect x="0" y="0" width="1684" height="${CY}"/></clipPath><clipPath id="cl-${id}"><rect x="0" y="${CY}" width="1684" height="600"/></clipPath>` +
      `<marker id="mg-${id}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#42cda3"/></marker>` +
      `<marker id="mp-${id}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#cb3f6f"/></marker></defs>` +
      `<ellipse cx="${CX}" cy="330" rx="400" ry="300" fill="url(#gp-${id})" clip-path="url(#cu-${id})"/>` +
      `<ellipse cx="${CX}" cy="860" rx="400" ry="300" fill="url(#gn-${id})" clip-path="url(#cl-${id})"/>`;
  }
  svg += '<g fill="none" stroke="#888" stroke-width="2">' + RINGS.slice(1).map((r) => `<circle cx="${CX}" cy="${CY}" r="${r}"/>`).join('') + '</g>';
  svg += `<circle cx="${CX}" cy="${CY}" r="57" fill="#42cda3"/>` +
    `<line x1="785" y1="${CY}" x2="58" y2="${CY}" stroke="#42cda3" stroke-width="5"/><polygon points="45,${CY} 58,${CY - 10} 58,${CY + 10}" fill="#42cda3"/>` +
    `<text x="68" y="${CY - 16}" font-size="14" font-weight="700" fill="#42cda3">Impact</text>` +
    '<g font-size="14" font-weight="700" fill="#888">' +
    RINGS.slice(1).map((r, i) => `<text x="${CX - r + 12}" y="${CY - 12}">${['I.', 'II.', 'III.', 'IV.'][i]}</text>`).join('') + '</g>' +
    `<text x="1627" y="44" text-anchor="end" font-size="22" font-weight="700" fill="#2f2f2f">${esc(title)}</text>`;
  if (zones) {
    svg += `<path d="M650 55 Q842 15 1035 65" fill="none" stroke="#42cda3" stroke-width="7" marker-start="url(#mg-${id})" marker-end="url(#mg-${id})"/>` +
      `<text x="${CX}" y="70" text-anchor="middle" font-size="14" font-weight="700" fill="#42cda3">POSITIVE IMPACT</text>` +
      `<path d="M650 1130 Q842 1170 1035 1125" fill="none" stroke="#cb3f6f" stroke-width="7" marker-start="url(#mp-${id})" marker-end="url(#mp-${id})"/>` +
      `<text x="${CX}" y="1118" text-anchor="middle" font-size="14" font-weight="700" fill="#cb3f6f">NEGATIVE IMPACT</text>` +
      `<text x="1420" y="${CY + 5}" font-size="14" font-weight="700" fill="#888">NEUTRAL / MIXED</text>`;
  }
  for (const p of layout(items, zones ? ZONE_RANGE : PLAIN_RANGE)) svg += dot(p.x, p.y, p.s);
  svg += '</svg>';
  const notes = [];
  const reasons = [...new Set(unplaced.map(([, why]) => why))];
  for (const why of reasons) notes.push(unplacedNote(unplaced.filter(([, w]) => w === why).map(([s]) => s), why));
  return svg + legendList(items.map((i) => i.s).sort((a, b) => a.n - b.n)) + notes.join('');
}

const pickProject = (s) => ({
  layer: s.p2s.layer,
  zone: { positive: 'positive', negative: 'negative', neutral: 'neutral', mixed: 'neutral' }[s.p2s.sign],
});
const pickStakeholder = (s) => ({
  layer: s.s2p.layer,
  zone: { supporter: 'positive', opponent: 'negative', neutral: 'neutral' }[s.s2p.stance],
});

// ---------- E: supporters, neutral, opponents ----------

function stanceView() {
  const cols = [['supporter', 'Supporters'], ['neutral', 'Neutral'], ['opponent', 'Opponents']];
  const pill = (s) => `<span class="pill ${s.kind === 'external' ? 'ext' : 'int'}">${s.n}</span>`;
  let html = '<div class="zones">';
  for (const [key, title] of cols) {
    const list = stakeholders.filter((s) => s.s2p.stance === key);
    html += `<div class="zone ${key}"><h3>${title}</h3><ul>` +
      (list.length
        ? list.map((s) => `<li>${pill(s)}${esc(s.name)}${s.reason.text && s.reason.text !== 'unknown' ? ` <span class="detail">— ${esc(s.reason.text)}</span>` : ''}${badge(s.reason.tag)}</li>`).join('')
        : '<li class="empty">Nobody placed</li>') + '</ul></div>';
  }
  html += '</div>';
  return html + unplacedNote(stakeholders.filter((s) => s.s2p.stance === 'unknown'), 'stance unknown');
}

// ---------- F: network ----------

function networkView() {
  const nodes = [...new Set(relationships.flatMap((r) => [r.from, r.to]))].sort((a, b) => a.n - b.n);
  const cx = 600, cy = 400, R = 270;
  const pos = new Map(nodes.map((s, i) => {
    const angle = nodes.length === 1 ? 0 : -90 + (i * 360) / nodes.length;
    return [s.n, polar(cx, cy, nodes.length === 1 ? 0 : R, -angle)];
  }));
  const width = { strong: 6, medium: 3.5, weak: 1.5, unknown: 2.5 };
  const symmetric = (t) => t === 'collaborates with' || t === 'conflicts with';
  let svg = '<svg viewBox="0 0 1200 800" role="img" aria-label="Relationships between stakeholders"><defs>' +
    '<marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#666"/></marker></defs>';
  for (const r of relationships) {
    const [x1, y1] = pos.get(r.from.n), [x2, y2] = pos.get(r.to.n);
    const len = Math.hypot(x2 - x1, y2 - y1) || 1;
    const ux = (x2 - x1) / len, uy = (y2 - y1) / len;
    const color = r.type === 'conflicts with' ? '#cb3f6f' : r.type === 'collaborates with' ? '#42cda3' : '#666';
    svg += `<line x1="${(x1 + ux * 24).toFixed(1)}" y1="${(y1 + uy * 24).toFixed(1)}" x2="${(x2 - ux * 26).toFixed(1)}" y2="${(y2 - uy * 26).toFixed(1)}" ` +
      `stroke="${color}" stroke-width="${width[r.strength] || 2.5}"${r.type === 'conflicts with' ? ' stroke-dasharray="10 6"' : ''}` +
      `${symmetric(r.type) ? '' : ' marker-end="url(#arr)"'}><title>${esc(`S${r.from.n} ${r.type} S${r.to.n} (${r.strength})`)}</title></line>`;
  }
  for (const s of nodes) {
    const [x, y] = pos.get(s.n);
    const dx = x - cx;
    const anchor = Math.abs(dx) < 40 ? 'middle' : dx > 0 ? 'start' : 'end';
    const tx = anchor === 'middle' ? x : x + (dx > 0 ? 36 : -36);
    const ty = anchor === 'middle' ? (y < cy ? y - 36 : y + 46) : y + 5;
    svg += dot(x, y, s, 24) + `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="${anchor}" font-size="15" fill="#1f2a28">${esc(trunc(s.name, 28))}</text>`;
  }
  svg += '</svg>';
  const alone = stakeholders.filter((s) => !nodes.includes(s));
  const empty = nodes.length ? '' : '<p class="unplaced">No relationships known yet.</p>';
  return (nodes.length ? svg : '') + empty + unplacedNote(nodes.length ? alone : [], 'no relationship known');
}

// ---------- selected variants ----------

// The learning goals line names the variants chosen in round 0; an unrecognised or missing line shows every view.
const goals = header('Learning goals').toLowerCase();
const chosen = {
  power: /power/.test(goals),
  project: /project impact/.test(goals),
  stakeholder: /stakeholder impact/.test(goals),
  stance: /supporters|opponents/.test(goals),
  network: /relationships/.test(goals),
};
if (!Object.values(chosen).some(Boolean)) for (const k of Object.keys(chosen)) chosen[k] = true;

// ---------- table ----------

const cell = (text, tag) => `${esc(text || 'unknown')}${badge(tag)}`;
function stakeholderTable() {
  const cols = [
    ['#', () => true, (s) => `S${s.n}`],
    ['Name', () => true, (s) => esc(s.name)],
    ['Type', () => true, (s) => esc(s.kind)],
    ['Who or what', () => true, (s) => cell(s.who.text, s.who.tag)],
    ['Power', chosen.power, (s) => cell(s.power.v, s.power.tag)],
    ['Interest', chosen.power, (s) => cell(s.interest.v, s.interest.tag)],
    ['Project → stakeholder', chosen.project, (s) => cell(s.p2s.text, s.p2s.tag)],
    ['Stakeholder → project', chosen.stakeholder || chosen.stance, (s) => cell(s.s2p.text, s.s2p.tag)],
    ['Reason for stance', chosen.stance, (s) => cell(s.reason.text, s.reason.tag)],
  ].filter(([, on]) => on === true || on);
  const rows = stakeholders.map((s) => `<tr>${cols.map(([, , f]) => `<td>${f(s)}</td>`).join('')}</tr>`);
  return `<table><thead><tr>${cols.map(([h]) => `<th>${h}</th>`).join('')}</tr></thead><tbody>` +
    (rows.join('') || `<tr><td colspan="${cols.length}" class="empty">Nothing captured yet</td></tr>`) + '</tbody></table>';
}

// ---------- fill template ----------

const purpose = splitTag(header('Purpose'));
const values = {
  MAP_ID: esc(mapId),
  MAP_TITLE: esc(mapTitle),
  APPLICATION: esc(header('Application or service')),
  SOURCE_REFERENCE: esc(sourceRef),
  CREATION_DATE: esc(frontmatter.created || ''),
  STATUS: esc(frontmatter.status || ''),
  PURPOSE: `${esc(purpose.text)}${badge(purpose.tag)}`,
  LEARNING_GOALS: esc(header('Learning goals')),
  VIEW_MATRIX: matrixView(false),
  VIEW_MATRIX_NAMES: matrixView(true),
  VIEW_RADAR_PROJECT: radarView({ id: 'p', title: 'Impact of your product on your stakeholders.', zones: false, pick: pickProject }),
  VIEW_RADAR_PROJECT_ZONES: radarView({ id: 'pz', title: 'Impact of your product on your stakeholders.', zones: true, pick: pickProject }),
  VIEW_RADAR_STAKEHOLDER: radarView({ id: 's', title: 'Impact of your stakeholders on your product.', zones: false, pick: pickStakeholder }),
  VIEW_RADAR_STAKEHOLDER_ZONES: radarView({ id: 'sz', title: 'Impact of your stakeholders on your product.', zones: true, pick: pickStakeholder }),
  VIEW_STANCE: stanceView(),
  VIEW_NETWORK: networkView(),
  STAKEHOLDER_TABLE: stakeholderTable(),
  ENGAGEMENT: listItems(sections['Engagement per quadrant'], false),
  EVIDENCE_GAPS: listItems(sections['Evidence gaps and open questions'], false),
  FACILITATION_NOTES: listItems(sections['Facilitation notes'], true),
};

let html = template.replace(/<!--[\s\S]*?-->/, '');
const hide = {
  'view-power-interest': !chosen.power,
  'view-radar-project': !chosen.project,
  'view-radar-project-zones': !chosen.project,
  'view-radar-stakeholder': !chosen.stakeholder,
  'view-radar-stakeholder-zones': !chosen.stakeholder,
  'view-stance': !chosen.stance,
  'view-network': !chosen.network,
};
for (const [id, off] of Object.entries(hide)) {
  if (off) html = html.replace(new RegExp(`<section class="view" id="${id}">[\\s\\S]*?</section>\\s*`), '');
}
if (!chosen.power) html = html.replace(/<section class="box wide"><h2>Engagement per quadrant<\/h2>.*<\/section>\s*/, '');
html = html.replace(/\{\{(\w+)\}\}/g, (m, key) => {
  if (!(key in values)) throw new Error(`Unknown placeholder ${m}`);
  return values[key];
});
if (/\{\{/.test(html)) throw new Error('Unreplaced placeholder left in output');
writeFileSync(outPath, html);
console.log(`Rendered ${stakeholders.length} stakeholders, ${relationships.length} relationships → ${outPath}`);

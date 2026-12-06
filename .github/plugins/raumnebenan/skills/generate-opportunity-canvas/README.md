# opportunity-canvas

Generates one complete Opportunity Canvas per discovered opportunity for an **already existing product**, based on the method described at [raumnebenan.de/reader/opportunity/opportunity-canvas](https://www.raumnebenan.de/reader/opportunity/opportunity-canvas/) (after Jeff Patton).

Use it for a first analysis of an opportunity — before an agile team starts detailed discovery. For a completely new product or service, use a lean canvas or business model canvas instead.

## Usage

```text
/raumnebenan:generate-opportunity-canvas For <existing product>: <discovered problem in the users' words>.
/raumnebenan:generate-opportunity-canvas Use only <path/to/notes.md>.
/raumnebenan:generate-opportunity-canvas Create canvases from the opportunities below: <paste problem statements, ticket text or research notes>
/raumnebenan:generate-opportunity-canvas Update <opportunity-name>   # close evidence gaps of a saved canvas (name optional in the same session)
```

The skill first asks you for the **product or service** the opportunity should be explored for, a short **opportunity name** (it becomes the folder name), and the **discovered problem**, even if your request already mentions them (they are offered as defaults). It then interviews you with the ten canvas questions (the guiding questions of the original canvas, in three rounds: status quo, what do we need to learn, how do we measure success). Every question is asked; unanswered ones become explicit evidence gaps instead of invented content. When the `raumnebenan` MCP server is available, the skill reads the opportunity canvas, how-might-we, outcome-metrics and objectives-and-key-results articles to stay faithful to the method.

## Canvas structure

| Block | Sections |
|---|---|
| Status quo | 1 Problem · 2 User · 3 Existing solutions or work-arounds · 4 Business challenges |
| What do we need to learn? | 5 Solution assumptions · 6 Usage assumptions · 7 Adoption expectations · 8 Expected business benefits · 9 Expected constraints |
| How do we measure success? | 10 Outcome (user) metrics |

The HTML visualization lays the sections out like the original canvas (status quo left, what you need to learn right, user metrics highlighted).

Plus **Evidence gaps and open questions** and short **Facilitation notes**.

## Principles

- **Facts for the status quo.** Sections 1–4 are tagged `(source: "…")`, or `(evidence needed: …)` when there is no evidence.
- **Solutions stay assumptions.** Sections 5–9 are tagged `(assumption)` and never presented as decisions.
- **Metrics phrased properly.** Users rarely phrase metrics as OKRs, so the skill rephrases their rough input into one objective with two key results (leading indicators measuring user behaviour, each tied to a business benefit). Missing numbers or timeframes stay open as `n` / `until <date>` with an evidence gap.
- **Nothing invented.** No facts, numbers, personas, competitors, budgets, or limits beyond the input.

## Output

One canvas per opportunity, saved to `.rn-discovery/opportunities/<opportunity-id>/opportunity-canvas.md` in the workspace root (or in a folder you name). `.rn-discovery/` is the shared root for all raumnebenan discovery skills; each opportunity gets its own subfolder, so later artifacts of the same opportunity can live next to its canvas. Template: `templates/opportunity-canvas.md`.

A self-contained, printable HTML visualization is rendered next to it for humans — `opportunity-canvas.html` (template: `templates/opportunity-canvas.html`). It is generated from the saved Markdown, so the Markdown stays the source of truth; open it in any browser or print it to PDF.

The opportunity ID is the kebab-case form of the opportunity name you give (e.g. `slow-checkout-on-mobile`). Existing canvases receive a new `-vN` revision in the same opportunity folder, never an overwrite.

The frontmatter `status` follows three steps: the first saved canvas is `draft`; each update version is `review needed` while evidence gaps remain and `completed` once none are left.

## Closing evidence gaps

A first canvas always contains open `evidence needed` items — that is intended. Collect the evidence (the canvas names who should explore each gap), then run the skill with `Update <opportunity-name>`; in the same session, "close the gaps" is enough. It reads the saved canvas, asks only one question per open gap, turns answered gaps into sourced items, and saves a new `-vN` version (Markdown and HTML) in the opportunity folder. Repeat until the remaining gaps are acceptable for detailed discovery.

## Next step

Run a short co-creation session (about 30 minutes) with business, the team, and user research on the canvas, close the evidence gaps, then refine the objective and key results (baselines, targets, more key results) and continue with detailed discovery.

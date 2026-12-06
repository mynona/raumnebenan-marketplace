# stakeholder-map

Creates a stakeholder map for an **application or service**, based on the method described at [raumnebenan.de/reader/start-discovery/stakeholder-mapping](https://www.raumnebenan.de/reader/start-discovery/stakeholder-mapping/).

One interview collects the data for **every map variation** of the article, so all of them are drawn from the same answers.

## Usage

```text
/raumnebenan:generate-stakeholder-map For <application or service>: <purpose>.
/raumnebenan:generate-stakeholder-map Use only <path/to/notes.md>.
/raumnebenan:generate-stakeholder-map Update <application-name>   # close evidence gaps, add or change stakeholders
```

The skill first asks for the **application or service** (it becomes the folder name) and its **purpose**, even if your request already mentions them. It then asks which **map variants** you want and tells you that the number of questions depends on that choice. After listing your stakeholders it only asks the rounds of the chosen variants: power and interest, impact of the project on stakeholders, impact of stakeholders on the project (including supporters and opponents), relationships. Every required question is asked; unanswered ones become explicit evidence gaps instead of invented content. When the `raumnebenan` MCP server is available, the skill reads the stakeholder-mapping article to stay faithful to the method.

## Views drawn from the interview

| View | Fed by |
|---|---|
| Power/interest matrix (Player, Subject, Context Setter, Crowd) | Round 2 |
| Radar: impact of the project on stakeholders (layers I–IV) | Round 3 |
| Radar with positive/negative zones for the project's impact | Round 3 |
| Radar: impact of stakeholders on the project | Round 4 |
| Radar with supportive/opposing zones | Round 4 |
| Supporters, neutral stakeholders and opponents, with reasons | Round 4 |
| Relationship network | Round 5 |

Only the views of the chosen variants are asked for and drawn. The power/interest matrix appears twice in the HTML, with numbered dots plus a legend and with the names listed in each quadrant; the radars use numbered dots plus a legend. A stakeholder without the data for a drawn view is listed as "not yet placed" for that view, never guessed.

## Principles

- **Nothing invented.** No stakeholders, ratings, motives or relationships beyond the input.
- **Judgements stay assumptions.** Power, interest, layers, signs and stances are tagged `(assumption)` unless you name evidence; missing data is tagged `(evidence needed: …)`.
- **Deterministic drawing.** The HTML is rendered by a script from the saved Markdown, so the same input always gives the same picture.

## Output

Saved to `.rn-stakeholder/<application-id>/` in the workspace root (or a folder you name):

- `stakeholder-map.md`: the source of truth (template: `templates/stakeholder-map.md`)
- `stakeholder-map.html`: a self-contained, printable visualization with inline SVG, rendered by `node scripts/render-stakeholder-map.mjs <map.md> <map.html>` (needs Node.js; template: `templates/stakeholder-map.html`)

Existing maps receive a new `-vN` revision, never an overwrite. The `status` is `draft` for the first version, then `review needed` while evidence gaps remain and `completed` once none are left.

## Closing evidence gaps

Collect the evidence, then run the skill with `Update <application-name>` (in the same session, "close the gaps" is enough). It asks one question per open gap, plus an optional field for stakeholders to add or change, and saves a new `-vN`.

## Next step

Walk through the map with the core team (about 30 minutes), challenge the assumed power, interest and stances, and plan how to engage each quadrant.

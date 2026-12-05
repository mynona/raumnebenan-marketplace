# create-okrs

Translate objectives into measurable Objectives and Key Results (OKRs) by phrasing metrics and gathering baseline data. Builds a structured table of the objective and its key results following the raumnebenan.de specification.

Use when you have an objective from an opportunity canvas, a strategic goal, or a business initiative and need to formalize it into OKRs with specific, measurable key results tied to real data and business benefits.

## Usage

```text
/raumnebenan:create-okrs Turn this objective into OKRs: <objective statement>
/raumnebenan:create-okrs Use only <path/to/opportunity-canvas.md>
/raumnebenan:create-okrs Create OKRs from: <list of objectives>
/raumnebenan:create-okrs Update <objective-name>   # close gaps or improve a saved OKR set (name optional in the same session)
```

The skill first asks you for the **objective** you want to formalize (what you want to achieve) and the **timeframe** (quarter, year, or date range), plus optionally for whom it creates value and why it matters. It then guides you through four more rounds:

1. **User metrics**: how would you know the objective is reached? List the metrics or behaviours in your words (at least one). Each becomes a key result.
2. **Further key results**: an objective needs at least two key results addressing different qualities. If your metrics give fewer than two, you pick one of up to three suggested candidates (marked as assumptions) or name your own.
3. **Baseline, target and measurement**: for each key result.
4. **Quality and business benefit**: for each key result.

Unanswered questions become explicit data gaps instead of invented content.

## OKR Structure

Above the table the skill states your starting point (the objective exactly as you typed it) and the timeframe. The table has one row for the objective, with the key results in columns:

| Objective | Key result 1 | Key result 2 | Key result 3 (optional) |
|---|---|---|---|

- **Objective**: the formal objective in one short sentence, `We will {verb} {ambition or outcome} {target persona} {why or impact}`, with persona and why taken only from your answers.
- **Key results**: two to five. Each cell shows the key result sentence, then its quality, the business benefit it supports, and its evidence, each separated by an empty line. Each key result addresses a different quality of the objective. Formula:

```
{quantifier} + {measurable user behavior} + {timeframe}
```

Example key results:
- "Increase newsletter open rate by 15 percentage points from 20% to 35% until end of Q2."
- "Reduce average customer service response time to under 2 hours until end of Q4."
- "Increase monthly active users by 10% by end of next quarter."

## Principles

- **User behavior as metrics**: Prioritize leading indicators (what users do) over vanity metrics.
- **Baseline to target**: Every key result grounded in actual or expected data, from current baseline to future target.
- **Nothing invented**: No facts, numbers, personas, or benefits beyond the user's input. Suggested key results stay `(assumption)` until you confirm them.
- **Gaps as gaps**: Missing baseline, target, or measurement method stays open with `(data needed: …)` for later collection.
- **At least two key results per objective**, each of a different quality (for example activation, engagement, retention, happiness).

## Output

One OKR set per objective, saved to `.rn-discovery/okrs/<objective-id>/okrs.md` in the workspace root (or in a folder you name). `.rn-discovery/` is the shared root for all raumnebenan discovery skills; each objective gets its own subfolder.

The table (Markdown format) is the **primary output** (no HTML visualization). The objective ID is the kebab-case form of a short objective name you confirm (e.g. `improve-customer-service-response-time`). Template: `templates/okrs.md`.

The frontmatter `status` is `draft` while any `(data needed)` or `(assumption)` item is open and `completed` once none is left. Updates are saved as `okrs-v2.md`, `okrs-v3.md`, … in the same folder and never overwrite an earlier version.

## Updating an OKR set

Run `Update <objective-name>` (in the same session "close the gaps" or "improve the OKRs" is enough). The skill reads the highest saved version and asks what you want to do:

- close data gaps (baseline, target, measurement),
- confirm or replace suggested key results,
- improve the objective (for example add the missing persona or why),
- add or change a user metric,
- add, change, or remove a key result,
- review the set against the quality checks.

Only what you choose is changed; an objective never drops below two key results.

## Next step

Share the OKR set with the team, validate key results with actual data, then use them to track quarterly progress toward the objective. Link OKRs to Jira stories for implementation tracking.

## Resources

- [Objectives and Key Results on raumnebenan.de](https://www.raumnebenan.de/reader/measure-success/objectives-and-key-results/)
- [Outcome Metrics on raumnebenan.de](https://www.raumnebenan.de/reader/measure-success/outcome-metrics/)

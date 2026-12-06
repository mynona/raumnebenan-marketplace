# generate-workshop-plan

Helps a team **prepare a co-creation workshop** with a realistic schedule, based on the method at [raumnebenan.de/reader/workshop/plan-workshop](https://www.raumnebenan.de/reader/workshop/plan-workshop/), [prototype-workshop](https://www.raumnebenan.de/reader/workshop/prototype-workshop/), [workshop-checklist](https://www.raumnebenan.de/reader/workshop/workshop-checklist/) and [facilitate-workshop](https://www.raumnebenan.de/reader/workshop/facilitate-workshop/).

Most workshop plans fail on **timing**: start, closing, transitions and the sharing steps of each activity are underestimated. You provide the **activities**; the skill provides the **timing guidance** and checks that the activities form a **natural flow**, where the result of one activity is the starting point of the next.

## Usage

```text
/raumnebenan:generate-workshop-plan For <workshop topic>: <what you want to achieve>.
/raumnebenan:generate-workshop-plan Use only <path/to/notes.md>.
/raumnebenan:generate-workshop-plan Update <workshop-name>   # update command: close gaps, add or reorder activities, change times, format or participants
```

The skill first asks whether the workshop is **on-site or remote (online)**, then for the **title**, the **goal** ("How might we …?") and the **deliverables**, even if your request already mentions them. The format decides the start of the workshop and the checklist. It then interviews you about participants and format, your **activities in order** (what participants do, which result it produces, which earlier result it builds on), logistics, and what to cut if time runs short. Unanswered questions become explicit gaps instead of invented content.

## What the plan contains

- **Schedule table** (simple Markdown): time, block, type, minutes, steps with minutes, builds on, result, timing basis. Start, closing, breaks and buffer are visible blocks; every block lists its steps and they add up.
- **Timing check**: frame, start overhead, closing, breaks, buffer, share of working time, warnings.
- **Flow check**: one sentence per transition ("Now that we have …, we …").
- **Time-of-day rules**, always applied as recommendations:
  - Do not start too early: **10:00 or later**, so participants can check their regular project work first.
  - A workshop that spans 12:00–13:00 gets **a lunch break at this time** (at least 60 min).
  - Work after about 15:30: **people might be tired**; keep late blocks short and light.
  - A workshop **on, directly before or directly after a public holiday** (or bridge day) gets a recommendation to move the date or to plan for absences. The holiday lookup is marked as an assumption; without date or location it becomes a gap.
- **Preparation checklist** from the workshop-checklist article, for **on-site** (workshop bag) or **remote** (whiteboard link and tool introduction); hybrid gets both.
- **Facilitation tips** at the end, from the facilitate-workshop article, with **momentum** first: the natural flow that carries a group, which a connected schedule makes possible.

## Where the timing comes from

[resources/timing-guidance.md](resources/timing-guidance.md) combines the rules of the articles (work blocks of 60–90 min, breaks of 10–15 min, lunch of at least 60 min, a start of at most 10 min without arriving and warm-up, recap, expectation management and feedback at the end) with the durations **observed in ten real workshop plans** (arriving 10–15 min, remote tool onboarding 20–30 min, closing 5–25 min, group-work blocks of introduction + work + presentation + feedback, buffers). The skill takes your own durations as given and proposes the rest from this evidence, marked as `guidance`.

The HTML visualization draws a time-axis diagram like the ones in the articles from **your** schedule: hour lines, light start and closing blocks, dark work blocks, breaks as gaps.

## Principles

- **Nothing invented.** No activities, participants, dates or numbers beyond your input. Proposed durations are marked as guidance, gaps as `(detail needed: …)`.
- **Flow before filling.** A block that does not use the previous result is reported as a gap, with a suggestion for a bridging step marked as assumption.
- **Timing is explicit.** Start, closing, breaks and buffer are planned, not hidden.
- **Deterministic drawing.** The HTML is rendered by a script from the saved Markdown, so the same plan always gives the same picture.

## Output

Saved to `.rn-workshops/<workshop-id>/` in the workspace root (or a folder you name):

- `plan-workshop.md`: the source of truth (template: [templates/plan-workshop.md](templates/plan-workshop.md))
- `plan-workshop.html`: a self-contained, printable visualization, rendered by `node scripts/render-workshop-plan.mjs <plan.md> <plan.html>` (needs Node.js; template: [templates/plan-workshop.html](templates/plan-workshop.html)). The script also prints warnings, e.g. times that do not connect, blocks over 90 min, a missing closing or buffer, a start before 10:00, no lunch at noon, work after 15:30.

Existing plans receive a new `-vN` revision, never an overwrite. The `status` is `draft` for the first version, then `review needed` while gaps remain and `completed` once none are left.

## Updating a plan

Plans change, so the skill has an **update command**: `/raumnebenan:generate-workshop-plan Update <workshop-name>` (in the same session, "update", "close the gaps" or a named change such as "move lunch to 12:30" is enough). It opens the highest saved version, lists the open gaps and the current script warnings, and asks one question per open gap plus one optional field for anything else that should change. Then it:

- fills answered gaps and leaves unanswered ones open;
- when activities, order, durations or times change, rebuilds the schedule: your own durations and unchanged blocks stay, clock times are recomputed, and flow and time-of-day rules are checked again;
- when the format changes, swaps the start block and the checklist section (on-site, remote, hybrid);
- reports every added, removed, moved or retimed block;
- saves a new `-vN` (Markdown and HTML), never overwriting, with status `review needed` while gaps remain and `completed` once none are left.

## Next step

Prototype the schedule on Post-its with a second person, collect feedback and iterate; do not prototype just to confirm the plan. Then prepare with the checklist.

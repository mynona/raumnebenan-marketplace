# generate-shadowing-script

Turns a **shadowing research plan** (or just a subject) into an **executable shadowing script** and a **question map along the user journey**, based on the methods at [raumnebenan.de/reader/research-methods/shadowing](https://www.raumnebenan.de/reader/research-methods/shadowing/), [empathy mapping](https://www.raumnebenan.de/reader/sense-toolbox/empathy-mapping/) and [story mapping](https://www.raumnebenan.de/reader/backlog-management/story-mapping/). It follows [generate-research-plan](../generate-research-plan/README.md): the plan decides *that* you shadow, this skill prepares *how*.

The skill is atomic. It works on its own and as a step of `wf-shadowing`, and it is generic: it uses only the names, products and roles you give it.

## What you get

Two files next to the plan, in `.rn/discovery/research/<research-id>/`:

| File | Content |
|---|---|
| `post-study-interview-script.md` | The **imagined user journey** (table), a short list of preparations, the **briefing** for the participant, the **observation rules**, and the **post-study interview** (greetings, walk through the journey, closing). Interviewer instructions are *italic* and never read aloud |
| `question-map.html` | The **question map**, printable on one landscape sheet: one column per activity of the journey; rows for the short follow-up questions after an activity, for understanding the work, and for the six empathy map observations (Do, Say, See, Hear, Think, Feel); the overall questions once. Notes can be typed in or written on the print |

**Emails:** the invitation, reminder and confirmation emails are written by [generate-research-plan](../generate-research-plan/README.md) (variant A), not by this skill.

## The journey is imagined, and short

The journey in the script and on the map is **how you, the observer, imagine the user journey** before the shadowing. It is a hypothesis. While you observe, you note every difference, and after the analysis you correct the journey with what you saw and confirm it with the participant in the **post-study interview**, where the question map is used.

The skill keeps the journey interview to the minimum: *what does the participant do first, then next?* You can stop and change the order at any time. The skill fills in the rest (the start and end, 2–4 steps per activity, what to watch for: critical steps, waiting, hand-overs, work-arounds), marks it as `(assumption)`, groups activities that share one mindset, and keeps at most 8 activities.

## Usage

```text
/raumnebenan:generate-shadowing-script <research-name>
/raumnebenan:generate-shadowing-script Update <research-name>   # close open details or change the journey
```

## Interview rounds

| Round | Topic |
|---|---|
| 0 | The proposal (printed, not a question) |
| 1 | **Subject and what you want to learn** (challenged once if it targets a solution) · role to shadow and its job |
| 2 | **How you imagine the user journey**: what does the participant do first, then next (a few words each) |
| 3 | The journey filled in; **change the order**, add, remove or rename (at most three times) |
| 4 | Format, recording, observers, why it matters to the participant, contact · last check |

## Output

One script per research and journey. Existing files receive a new `-vN` revision (script and question map together), never an overwrite. `status` is `draft` for the first version, then `review needed` while placeholders remain and `completed` once none are left. The question map is rendered from the script by `scripts/render-question-map.mjs` (Node.js), never drawn by hand. Template: [templates/post-study-interview-script.md](templates/post-study-interview-script.md).

## Next step

Pilot with one participant, send the invitation emails from the research plan, shadow with the question map printed and correct the journey on the way, analyse, then run the post-study interview with the map.

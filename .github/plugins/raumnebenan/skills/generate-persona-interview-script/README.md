# generate-persona-interview-script

Turns a **persona interview research plan** (or just a subject) into an **executable persona research script** for interviews that create **role-based personas**, based on the method at [raumnebenan.de/reader/research-methods/research-persona](https://www.raumnebenan.de/reader/research-methods/research-persona/) and the job map of [raumnebenan.de/reader/sense-toolbox/jobs-to-be-done](https://www.raumnebenan.de/reader/sense-toolbox/jobs-to-be-done/). It follows [generate-research-plan](../generate-research-plan/README.md): the plan decides *that* you run persona interviews, this skill prepares *how* the interviews run and how the data becomes a persona.

The skill is atomic. It works on its own and as a step of a workflow, and it is generic: it uses only the names, products and roles you give it.

## What you get

Three files next to the plan, in `.rn/discovery/research/<research-id>/`:

| File | Content |
|---|---|
| `question-map.html` | The **one-page question map** (job performer, job, empathy, process, needs, circumstances, and the generic process flow of a job with past and present). Printable on one landscape sheet; click a single question to cross it out during the interview |
| `research-script.md` | The **interview script** (like the usability testing script): greetings, why we are doing this, expectation management, confidentiality and recording, the conversation with the question map, optional add-on questions, closing. Interviewer instructions are *italic* and never read aloud |
| `research-guide.html` | The **guide**, as separate sections of one page: preparation, how to use the question map, techniques that worked in practice, observations after the interview, what the cards give you later, customisation of the map, and **how to analyse the data and map it to a role-based persona and its job map** (persona card and job map tables, what the result is used for) |

**Emails:** the invitation, reminder and confirmation emails for persona interviews are written by [generate-research-plan](../generate-research-plan/README.md) (variant F, only when a persona interview is selected), not by this skill. **Persona type:** always role-based.

## The question map is tested: it is customised, not redesigned

The map works with users, so its cards, the wording and order of its questions and the bold (main question) / regular (probe) distinction stay exactly as they are, with four questions added deliberately: how often and how much (card Main job, main question), where you wait for others (card Process, probe), how you want others to see you (card Circumstances / Situation, probe), and how you found out about the applications (card Right Participant, probe after the product names). Only these places are customised:

| Place | With |
|---|---|
| Card "Right Participant?" | organisation and product or service names as probes |
| Header | research name, subject summarised by the skill into a short phrase (no bracketed explanations or participant criteria), expected roles, interviewer, status; users may provide a long subject, which stays in full in the guide and plan |
| Language | a faithful translation of the whole map, same order and emphasis |

## Usage

```text
/raumnebenan:generate-persona-interview-script <research-name>
/raumnebenan:generate-persona-interview-script Update <research-name>   # close open details of a saved script
```

**With a plan** (from `generate-research-plan`, research type persona interview, or handed over by a workflow): the skill takes subject, objectives, roles, session length, tool, recording, team and "why it matters to participants" from the plan and asks only for what is missing.

**Standalone**: the skill first **shows a proposal of the information it needs** to customise the map, the script and the guide (subject, learning goal, organisation and products, expected roles, language, format and tool, why it matters to participants, team and numbers, optional add-ons) and then asks for exactly that.

## Interview rounds

| Round | Topic |
|---|---|
| 0 | The customisation proposal (printed, not a question) |
| 1 | **Subject and what you want to learn** (challenged once if it targets a solution instead of the job) · organisation and products · expected roles · language |
| 2 | Why it matters to participants · format, duration, tool · recording and agreement · team · participants per role, quantitative data · optional add-ons |
| 3 | Last check and change |

## Structure of the script and the guide

**Script** (`research-script.md`): To do · Greetings and basic context · Why are we doing this? · Expectation management · Confidentiality agreement and recording · The conversation (how to work with the map in the interview) · Optional add-ons (relationship with the organisation, role over time, typical day) · Closing and thank you.

**Guide** (`research-guide.html`):

The guide is a concise facilitator reference, not a manual to read before every session. Short checklists cover preparation and interviewing; compact tables support later analysis. Study details, open questions and the essential method stay visible.

The question map's footer links to the facilitator guide and the Markdown interview script. Detailed map instructions stay in the guide rather than repeating below the map.

| Section | Content |
|---|---|
| At a glance, Preparation | Subject, learning goal, roles, duration, team; emails of the plan, pilot, who to interview, persona hypothesis matrix, straw-man job map |
| How to use the question map | Start with cards 1–3, bold versus regular, empathy as probes, the timeline, circumstances and goals, understand the job not the solution, 7-second rule, notes and crossing out |
| Techniques that worked in practice | Objectives before tasks, why and how, specific incidents, example walk-through when there is no main job, summarising back, in general versus about us, no rating-scale or suggestive questions |
| Observations after the interview | Expression, habits, skills, behaviour in the call |
| What the cards give you later | Card → analysis dimension |
| Customisation of the question map | The customised items only |
| Analysis and mapping | Data segmentation with dimensions and quotes · quantitative data · pattern detection · mapping to the persona (persona card ← question map) |
| Job map | Job map element ← question map, with trigger, waiting steps and rules · iteration |
| What you can use the result for | Competitive analysis, evaluating new services, roadmap, user stories, validation |

## Output

One script per research, saved next to the plan. Existing files receive a new `-vN` revision (script, question map and guide together), never an overwrite. The frontmatter `status` is `draft` for the first version, then `review needed` while placeholders remain and `completed` once none are left. Templates: [templates/research-script.md](templates/research-script.md), [templates/question-map.html](templates/question-map.html) and [templates/research-guide.html](templates/research-guide.html).

## Next step

Pilot with two participants, send the invitation emails from the research plan, run the interviews with the question map printed, then analyse and map as described in the guide. Keep at least 25–30 minutes between interviews.

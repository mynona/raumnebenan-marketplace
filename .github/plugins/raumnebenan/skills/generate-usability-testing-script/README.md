# usability-testing

Turns a **usability testing research plan** into an **executable research script** for a moderated session with a prototype or the live product, based on the method at [raumnebenan.de/reader/research-methods/usability-testing](https://www.raumnebenan.de/reader/research-methods/usability-testing/). It follows [plan-research](../plan-research/README.md): the plan decides *that* you run a usability test, this skill writes *how* the session runs.

The script follows the **flow of the application**: the participant goes through the whole flow **scenario by scenario**. A scenario is a situation with a goal of its own and holds one or more tasks; every scenario is its **own table** with questions that follow the participant's mindset. The moderator reads the exact wording, so sessions stay comparable, and finds the **instructions for the interviewer** inline, where they are needed.

The skill is generic: it uses only the names, screens, labels and links you give it.

## Usage

```text
/raumnebenan:generate-usability-testing-script <research-name>
/raumnebenan:generate-usability-testing-script Update <research-name>   # close open details or change scenarios of a saved script
```

Usability testing needs something **interactive** that can be presented to participants and that they can act on: a mockup, a clickable or coded prototype, a test environment or the live product. Static pictures are not enough. The first question is always whether a mockup was prepared. With a mockup (or live product, or test environment) the skill opens it, reads the screens, labels and clickable elements, and writes the script itself; it never submits forms or types credentials. Without one, you give it the scenarios and tasks and the script marks the mockup as still open.

With a plan from `generate-research-plan` the skill reads objectives, participants, session length, tool and team as defaults. Without a plan it asks for what it needs.

## Interview rounds

| Round | Topic |
|---|---|
| 1 | **What is tested** and what it lets participants do · **was an interactive mockup prepared?** (mockup / live product or test environment / none) and the link or access · first round or follow-up round |
| 2 | **The flow.** With a prototype or product the skill **inspects it read-only, derives the scenarios and tasks and drafts the questions itself**, then asks only the follow-up questions it still needs (objective per scenario, scope, role, task data). Without a mockup **you provide the scenarios and tasks**. Challenge: a scenario is a situation with a goal of its own; a task, not a feature tour; in flow order; a goal, not a path; serves an objective; fits the time · confirm the scenario overview |
| 3 | Process related questions · closing questions (impression, priorities) · agreement and recording · lead, note taker, observers · session length and tool |
| 4 | Last check and change |

## Script structure

| Section | Content |
|---|---|
| Title and Target groups | `# Script for <research-name>`, then `## Target groups` with one bullet per participant segment, as `<kind of user> (<segment or role>)` |
| To do | Invitation sent, link tested, agreement ready, observers briefed; always ends with the fixed disclaimer to try the script yourself before use |
| Greetings and basic context | Audio check, thanks, introductions |
| Why are we doing this? | What is tested and what participants can do with it |
| Expectation Management | Not everything becomes part of the solution; speak openly; session length |
| Confidentiality agreement | Recording consent, mutual confidentiality, anonymisation |
| Check before you start | Invite questions, then turn on voice recording |
| **Tasks** (`## Tasks`) | Opens with the 7-second rule note, stated once for all tasks. Then, each under its own `###` heading: Process related questions, Instructions to the prototype, one Task n per scenario, Overall impression |
| Process related questions | Own section `### Process related questions`; table "I": first row role and main tasks, then questions about the process and tasks, last row the expectation question |
| Prototype hand-over and briefing | Own section `### Instructions to the <prototype / application / …>`: link, screen sharing, what is clickable, role setup, small tasks, think aloud, "We are not testing you", "Any questions before we start with the tasks?" |
| **Scenario tables** | **One table per scenario of the flow**, each under its own heading `### Task n`: header row `n \| scenario title`, the situation as first row, then the tasks; rows labelled **Expectation**, **Usage** (the task), **Understanding**, **Value** |
| Overall impression | Value questions across the flow |
| **Closing** (`## Closing`) | Starts directly before the closing table |
| Closing and thank you | Open closing question, deliberate pause, thanks, turn off recording |

Interviewer instructions are **italic** and never read aloud: `*Turn on voice recording.*`, `*[if issues – let them control your screen]*`, `*(Optional – if participant is not specific enough)*`, `*Deliberate pause.*`, and the rules for the lead interviewer (do not answer at once, **always apply the 7-second rule**, guide through prototype limits).

## Principles

- **The flow drives the script.** Scenarios follow how a participant moves through the application, from the first screen to the result. With a mockup the skill derives them; without one you provide them.
- **Labels come from what was seen.** Interface words in tasks are quoted from the inspected mockup or from your scenarios and tasks, never invented.
- **One table per scenario, not per task.** A scenario is a situation with a goal of its own and holds one or more tasks. Every scenario serves a research objective; every objective is served by a scenario.
- **Goal, not path.** Tasks are open-ended with the minimum information; they never name the button.
- **Mindset per row.** Expectation → Usage → Understanding → Value.
- **Questions are open, short and never lead.** One sentence, one idea; long questions are split into several short ones, because questions in an interview put a high load on the participant.
- **Time is checked.** Usability sessions take 60 minutes minimum; about 3–6 minutes per task; the rest is optional.
- **Nothing invented.** Unknown details are `{detail needed: …}` placeholders and are listed after saving.

## Output

One script per research (or per participant segment), saved to `.rn/discovery/research/<research-id>/research-script.md` next to the plan. Existing scripts receive a new `-vN` revision, never an overwrite. The frontmatter `status` is `draft` for the first version, then `review needed` while placeholders remain and `completed` once none are left. Template: [templates/research-script.md](templates/research-script.md). Patterns and question library: [resources/script-patterns.md](resources/script-patterns.md).

## Closing detail gaps

Clarify the open placeholders, then run `Update <research-name>` (in the same session "close the gaps" is enough). The skill asks one question per open placeholder plus one optional field for other changes, adjusts the script and saves a new `-vN` version.

## Next step

Pilot the session with one person, brief the observers (they pass questions to the lead interviewer and never interrupt), then run the sessions with the invitation emails from the plan. Keep at least 25–30 minutes between sessions.

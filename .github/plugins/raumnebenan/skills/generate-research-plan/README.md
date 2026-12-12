# generate-research-plan

Helps a team **plan a user research project**, starting from **what the team wants to learn**, based on the method at [raumnebenan.de/reader/research-methods/research-preparation](https://www.raumnebenan.de/reader/research-methods/research-preparation/) and the scheduling emails at [research-templates](https://www.raumnebenan.de/reader/research-methods/research-templates/).

The research plan is the main **alignment tool** within the research team and with sponsors. The skill is generic: it works for any organisation, product and target group, and uses only the names, roles and tools you give it.

## Usage

```text
/raumnebenan:generate-research-plan For <product or topic>: <what we want to learn>.
/raumnebenan:generate-research-plan Use only <path/to/notes.md>.
/raumnebenan:generate-research-plan Update <research-name>   # close open details of a saved plan (name optional in the same session)
```

The skill first asks which **feature, product or service** the research is about, and **what you want to learn** in one form, even if your request already mentions it. This is the most important step: the skill challenges vague, solution-shaped, leading or reasonless learning targets until they are sharp. It derives the research objectives from them, asks **from whom you can learn**, and only then **proposes the kind of research** from your objectives and participants. Everything after that follows the objective: participants, timeline, logistics, team, and the wording of the emails. The plan is **high level**: the research type is only selected; scripts, tasks and questions belong to the method itself (dedicated skills per research type will follow). Unanswered questions become explicit gaps instead of invented content.

When run inside a workflow, unanswered interview questions are asked in the main chat, not left as a pending subagent confirmation. If the workflow resumes the skill, it carries forward the answers already given and pre-fills repeated fields with the previous answer as a proposal.

## Interview rounds

| Round | Topic |
|---|---|
| 1 | The feature, product or service, as a short name (also the plan title and the folder name) · **what do you want to learn?**, challenged until sharp · confirm the research objectives (prefilled, including expected outcomes and decisions) |
| 2 | **From whom can we learn?** (if you are unsure who the users are, the skill helps to define them: consumer or business context, end user or functional actor such as doer or chooser) |
| 3 | **Kind of research**: proposed from the objectives and participants, you select (skipped in a `wf-*` workflow) · follow-ups only for the chosen type (scenario, persona hypothesis, diary task, survey reach) |
| 4 | Timeline and **country or region** (for the public holiday check) · format, tool and screen sharing · recording · team · stakeholders · **why it matters to participants** |
| 5 | **Final check**: one table of everything the skill proposed for you (participants per segment, language, session length, legal framework to check, incentive, sender, risks); you only change what is wrong |

**Proposed, not asked:** plan name, expected outcomes and decisions, number of participants, language, session length, observers, sender and scheduling window, legal framework to check, confidentiality wording, incentive, risks. Budget and follow-up actions stay open details for `Update <research-name>`.

## Research types

You select one or more of seven types. [resources/research-types.md](resources/research-types.md) describes them and holds the planning values the skill proposes (marked as assumptions).

## Who to learn from

In round 2 the plan names the **kind of user** per participant segment: the end user (B2C) or, in B2B, the functional actor such as doer, chooser, user administrator or compliance officer. If you are not sure who the users are, or answer with "our users", the skill helps you to define them with [resources/user-definition.md](resources/user-definition.md), based on the article [What is a user?](https://www.raumnebenan.de/reader/sense-toolbox/what-is-a-user/).

| Type | Choose it when you want to learn … |
|---|---|
| Friends & Family interview | how users experienced a new feature, application or service after they used it for the first time |
| Usability testing | whether users can complete tasks and where they struggle (sessions take 60 minutes minimum) |
| Shadowing | how users really work in their own context, observed by a researcher |
| Diary study | the same, but participants shadow themselves: they write a diary about a specific task, discussed in a follow-up interview |
| Discovery interview | what users do, need and try to get done around a topic, and why |
| Persona interview | who the users are: roles, jobs-to-be-done, needs, as the basis for role-based personas |
| Survey | how many, how often, how satisfied; a short questionnaire of 5–10 minutes at most |

## Plan structure

| Section | Content |
|---|---|
| Objective | What we want to learn · why it is important · research objectives · expected outcomes · decisions the learnings feed |
| Research type and methodology | The selected research type(s), why they fit the objective, session length, pilot test |
| Participants | From whom can we learn? · roles and assumed user wants · scenario · backups · observers · **why it matters to participants** (stake, impact, feedback loop) |
| Stakeholders | Who has a stake; involve or keep informed |
| Timeline and scheduling | Timeline · **public holiday check with warnings** (holidays in or within a week of the period, for the participants' and the team's country or region) · scheduling rules · scheduling table (date, language, researcher, observer, confidentiality, incentive); for a survey a fieldwork plan (segment, target responses, channel, field period, reminders) |
| Location and logistics | On-site or remote, tools and limits, access |
| Data protection and confidentiality | Recording, anonymisation, legal framework |
| Budget, risks and challenges | Budget items, risks |
| Research team | Roles and names |
| Follow-up actions | Presentations, stakeholder involvement |
| Communication templates | **Invitation, reminder and confirmation emails** written for this research; a two-step invitation for persona interviews |
| Detail gaps and open questions | Every open item and who should clarify it |
| Facilitation notes | Well supported, thin, next step |

## Principles

- **The learning goal is challenged.** Specific, a learning rather than a solution or yes/no check, not leading, answerable by research, with a reason. The skill does not sharpen silently on its own and does not accept a vague target without pushing back.
- **The objective drives the plan.** Participants, method, timeline, and emails are checked against the research objectives.
- **Facts versus suggestions.** Items are tagged `(source: "…")` when you stated them, `(assumption)` when the skill suggested them, and `(detail needed: …)` when missing.
- **Emails say why it matters to the participant.** Every invitation and reminder first states the **stake** (why the topic affects them) and the **impact** (what their input can really influence, and that they hear what changed if you plan it), then what you ask of them. Only what you stated, nothing promised beyond it.
- **Online sessions are unmistakable.** Invitation, reminder and confirmation name the tool, say whether screen sharing is involved and what is shared, and state the duration in minutes as its own "At a glance" line.
- **Emails fit the research.** Variant A for usability testing, shadowing and discovery interviews, B for Friends & Family interviews, C when a contact pre-aligned the invitation, D for surveys, E for diary studies, F for persona interviews (only when one is selected); recording and incentives are mentioned only when planned. `{participant name}`, `{date}` and `{time with timezone}` are filled when scheduling.
- **Nothing invented.** No names, organisations, numbers, participants, dates, budgets, tools, or links beyond your input.

## Output

One plan per research, saved to `.rn/discovery/research/<research-id>/research-plan.md` in the workspace root (or in a folder you name). `.rn/discovery/` is the shared root for all raumnebenan discovery skills. There is no HTML visualization. Template: [templates/research-plan.md](templates/research-plan.md).

The research ID is the kebab-case form of the short name you give for the subject in round 1 (for example `checkout`). If that folder already exists for a different research, the skill asks once for a distinguishing name (for example `checkout-usability-testing`). Existing plans receive a new `-vN` revision, never an overwrite. The frontmatter `status` is `draft` for the first version, then `review needed` while details remain open and `completed` once none are left.

## Closing detail gaps

A first plan always contains open `detail needed` items; that is intended. Clarify them with the named team or stakeholder, then run `Update <research-name>` (in the same session "close the gaps" is enough). The skill reads the saved plan, asks one question per open gap plus one optional field for other changes, adjusts the plan and the emails, and saves a new `-vN` version.

## Next step

Align the plan with stakeholders in a short co-creation session: a big circle "What do you want to learn?" with Post-its, then "From whom can we learn?". Pilot the session with one or two participants, then recruit and schedule with the invitation email.

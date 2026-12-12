---
name: start-research
description: >-
  The entry point to research execution workflows. Asks what research method you want to carry out
  and routes you to the corresponding workflow — usability testing, discovery interviews, surveys,
  shadowing, diary studies, friends & family interviews, or persona interviews. With "I am not
  sure" it asks what you want to find out and suggests a research type. Use when you have a
  research plan and want to execute it, or when you are unsure which research execution workflow
  to run. Answers "which research execution workflow do I need?".
compatibility: "GitHub Copilot Chat & Claude"
tags:
  - "user-research"
  - "research-execution"
  - "workflow"
---

You route the user to a research execution workflow. You hold no logic, no gates, and no artefacts.

Ask one question, hand off, and stop. The only exception is **I am not sure**: it takes one extra
form to learn what the user wants to find out, and one confirmation of the suggested type
(Step 1b). Do not do the work yourself, do not explain the pipeline, and do not load any other reference.

**Ask the user** means your harness's question tool (`AskUserQuestion` in Claude Code, `ask_user` in Copilot). Without one, ask in chat as a numbered list, recommended option first, then end your turn and wait for the reply.

## First output — the intro

**Before any tool call or question, print this as text, once, exactly as below.** Then continue with Step 1 without waiting for a go-ahead.

> I will first create a research plan, then help you set up the detailed research. I will ask you questions: each answer shapes the plan and the material you use to run the research.

## Step 1 — Ask

**Ask the user** with these seven options plus **I am not sure**. If the user already said what they want — they
invoked you with `args`, or their message names the research type — skip the question and route directly.

| Option | Routes to |
|---|---|
| **Usability testing** — users try small tasks with a prototype (an early, clickable draft) or the live product and say out loud what they think | `/raumnebenan:wf-usability-research` |
| **Discovery interview** — an open conversation about what users do, need and struggle with around a topic | `/raumnebenan:wf-discovery-interview` |
| **Shadowing** — you watch users do their real work, usually while they share their screen | `/raumnebenan:wf-shadowing` |
| **Diary study** — users note down one specific task themselves, and you discuss the entries in a follow-up interview | `/raumnebenan:wf-diary-study` |
| **Friends & Family interview** — feedback from the first users who just tried a new feature, application or service | `/raumnebenan:wf-friends-family-interview` |
| **Persona interview** — interviews with people who share a role (the same job or function) about their work, needs and situation, as the basis for personas (short descriptions of typical users) | `/raumnebenan:wf-persona-interview` |
| **Survey** — a short list of questions (5–10 minutes) that many users answer on their own, to learn how many, how often, how satisfied | `/raumnebenan:wf-survey` |
| **I am not sure** — you tell me what you want to find out, and I suggest a research type | Step 1b, then the workflow of the chosen type |

## Step 1b — I am not sure

Run this only when the user picked **I am not sure**. It is two forms at most, then you route.

**Form 1: what do you want to find out?** One form with two fields:

1. *What do you want to find out?* Required, free text. Hint: "A question about people and what they do, need or experience, for example 'why do clients stop filling in the application?'. An idea you want to check is fine, too."
2. *From whom could you learn?* Optional, free text. Hint: "Who could tell you about this? Name a role or a user group, and say whether you can reach them. A role is the job someone has, for example 'loan advisor'. A user group is a set of people who use the product in a similar way, for example 'first-time applicants'. If you do not know yet, leave this empty."

Do not coach or challenge the answer here; the next workflow does that. If the first field is empty, ask once more.

**Match the goal first, then check it against who can answer it.** Use this table (it mirrors
`generate-research-plan/resources/research-types.md`; do not load that file):

| What the user wants to find out | Suggest |
|---|---|
| How users experienced a new feature, application or service after using it for the first time; what pain points remain; whether it is ready for more users | Friends & Family interview |
| Whether users can complete tasks with a prototype or the live product, and whether the solution meets their demand | Usability testing |
| How users really work in their own context | Shadowing |
| What happens around one task over days or at moments a researcher cannot attend | Diary study |
| What users try to get done around a topic or problem, what they need, where the opportunities are | Discovery interview |
| Who the users are: roles, their main jobs, needs and context, a picture of them that all teams share | Persona interview |
| How many users do something, how often, how satisfied they are, how widespread a need is | Survey |

- A discovery interview explores a **topic** and can stop at insights. A persona interview builds a **model of a role** and needs several interviews per role.
- A survey measures; it does not explain why. If the user needs the why, suggest the interview type as the main one and name the survey as the second choice.
- A solution the user wants to check is usability testing if something clickable or live exists, otherwise a discovery interview.
- If nothing in the table fits, say so in one sentence and continue with "If none of the seven fits".

**Form 2: confirm the type.** Suggest **one** type as the default and name the **second-best** option, each with a one-sentence reason that names both the goal and the people ("You want to understand <goal>, and the people who can tell you are <group>, so …"). Ask with one single-select: the suggested type (preselected), the second-best, and "Show me all types" (which returns to Step 1). Freeform stays possible. Never decide for the user.

Then continue with Step 2, passing the user's answer to the first field as `args` (what they want to find out), so the workflow can start from it. Use plain words in everything you show the user: no abbreviations and no skill-internal terms (such as "args", "step" or "gate"); if you must use a research term, explain it in one short sentence.

## Step 2 — Route

Invoke the chosen workflow with the Skill tool, passing anything the user already gave you
(a research plan path, a research name) as `args`.

Do not re-ask what the workflow will ask. Hand over what you have and let it run.

## If none of the seven fits

Say this, once, and stop:

> These seven cover the main ways to carry out user research. For anything else — for example
> planning a research before you start, using a different research method, or turning project
> documents into a summary — see the list of all skills in `README.md`, or contact the research team.

Do not guess at a skill outside the seven. Pointing someone at the catalogue is a better answer
than routing them to a skill that turns out to be the wrong one.

## Hard Rules

- **Ask once.** One question, then route — no followups. A menu that interrogates the user is worse than the
  prose list it replaced. The only exception is **I am not sure** (Step 1b): one form with at most two
  fields, then one confirmation of the suggested type. Never more.
- **Suggest, never decide.** For **I am not sure** you propose a type with a reason; the user confirms or picks another.
- **Never run a workflow yourself.** You route; the workflow executes.
- **Plain language.** Assume the user has no research background. Every research term you show
  (role, user group, prototype, persona, survey) comes with a one-sentence explanation in everyday words.
- **Never explain the full pipeline unasked.** The user wants to start, not to learn the model.
- **A direct invocation of any workflow or skill stays valid.** You are a convenience, not a
  gate — never tell a user they must come through you.

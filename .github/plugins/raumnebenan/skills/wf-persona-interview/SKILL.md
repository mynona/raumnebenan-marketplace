---
name: wf-persona-interview
description: >-
  Take a research plan to an executable persona research script. Runs:
  generate-research-plan (if needed) → generate-persona-interview-script. Each step in its own subagent.
  Use when you want to prepare persona interviews for role-based personas, from scratch or from an
  existing persona interview research plan.
compatibility: "GitHub Copilot Chat & Claude"
tags:
  - "user-research"
  - "persona-interview"
  - "research-execution"
  - "workflow"
---

## First output — the plan

**Before any tool call — before reading `dispatch.md`, checking files, or asking anything — print
this plan and note as text, exactly as below.** It needs no lookup: conditional steps are marked,
not resolved. Then continue with the rest of this skill without waiting for a go-ahead.

```
wf-persona-interview — plan
  1  generate-research-plan                 subagent   → research-plan.md                          (skipped if plan exists)
  2  generate-persona-interview-script      subagent   → research-script.md + question-map.html + research-guide.html    generates script, question map and guide from plan

ℹ Each step runs in its own subagent. If a step needs your answer, this workflow asks you
  in the main chat and resumes it with your answer and the details already collected. Use a large context
  window, or run the skills one by one in fresh chats instead:
  /raumnebenan:generate-research-plan → generate-persona-interview-script
```

You run two existing skills in sequence. You add no capability of your own: every step is a skill
that already works standalone, and the research type is preset so it is not asked again.

**Read `../start-research/resources/dispatch.md` now — the dispatch mechanics, the return contract and
the yield protocol are only in that file and are not restated here.**

## Step 0 — Check for a research plan

Look for a `.rn/discovery/research/*/research-plan.md` with `research-type: persona-interview`,
or a path the user gave. If the user gave a path, or exactly one plan exists, skip Step 1 and
start at Step 2 with it.

If no plan exists or several exist, ask the user which one to use.

## Step 1 — generate-research-plan · dispatched

Dispatch it with `research-type: persona-interview` so it does not ask for the research type again. The user provides the research topic and details.

Expect back: a research plan at `.rn/discovery/research/<research-id>/research-plan.md` with
`research-type: persona-interview`. The plan holds the persona interview emails (invitation, reminder, confirmation).

## Step 2 — generate-persona-interview-script · dispatched

Dispatch it. Pass the research plan path from Step 1 (or Step 0), so the skill runs in plan mode and asks only for what the plan does not answer.

Expect back: a research script at `.rn/discovery/research/<research-id>/research-script.md`, and next to it
the question map `question-map.html` and the guide `research-guide.html` (a later version carries the same `-vN` suffix on all three).

## Done

Report:
```
▸ generate-research-plan                … done   <plan-path>
▸ generate-persona-interview-script     … done   <script-path> + <question-map-path> + <guide-path>

Research plan, script, question map and guide are ready for your persona interviews.
The invitation emails are in the research plan.
```

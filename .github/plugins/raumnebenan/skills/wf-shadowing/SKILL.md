---
name: wf-shadowing
description: >-
  Take a research plan to an executable shadowing script. Runs: generate-research-plan (if needed)
  → generate-shadowing-script. Each step in its own subagent. Use when you want to prepare shadowing
  sessions, from scratch or from an existing shadowing research plan.
compatibility: "GitHub Copilot Chat & Claude"
tags:
  - "user-research"
  - "shadowing"
  - "research-execution"
  - "workflow"
---

## First output — the plan

**Before any tool call — before reading `dispatch.md`, checking files, or asking anything — print
this plan and note as text, exactly as below.** It needs no lookup: conditional steps are marked,
not resolved. Then continue with the rest of this skill without waiting for a go-ahead.

```
wf-shadowing — plan
  1  generate-research-plan          subagent   → research-plan.md                          (skipped if plan exists)
  2  generate-shadowing-script       subagent   → post-study-interview-script.md + question-map.html    generates script and journey question map from plan

ℹ Each step runs in its own subagent. If a step needs your answer, this workflow asks you
  in the main chat and resumes it with your answer and the details already collected. Use a large context
  window, or run the skills one by one in fresh chats instead:
  /raumnebenan:generate-research-plan → generate-shadowing-script
```

You run two existing skills in sequence. You add no capability of your own: every step is a skill
that already works standalone, and the research type is preset so it is not asked again.

**Read `../start-research/resources/dispatch.md` now — the dispatch mechanics, the return contract and
the yield protocol are only in that file and are not restated here.**

## Step 0 — Check for a research plan

Look for a `.rn/discovery/research/*/research-plan.md` with `research-type: shadowing`,
or a path the user gave. If the user gave a path, or exactly one plan exists, skip Step 1 and
start at Step 2 with it.

If no plan exists or several exist, ask the user which one to use.

## Step 1 — generate-research-plan · dispatched

Dispatch it with `research-type: shadowing` so it does not ask for the research type again. The user provides the research topic and details.

Expect back: a research plan at `.rn/discovery/research/<research-id>/research-plan.md` with
`research-type: shadowing`. The plan holds the shadowing emails (invitation, reminder, confirmation).

## Step 2 — generate-shadowing-script · dispatched

Dispatch it. Pass the research plan path from Step 1 (or Step 0), so the skill runs in plan mode and asks only for what the plan does not answer. The skill asks the user how they imagine the user journey; the answer is a hypothesis that the user corrects after the shadowing.

Expect back: a post-study interview script at `.rn/discovery/research/<research-id>/post-study-interview-script.md` and next to it
the question map `question-map.html` (a later version carries the same `-vN` suffix on both).

## Done

Report:
```
▸ generate-research-plan          … done   <plan-path>
▸ generate-shadowing-script       … done   <script-path> + <question-map-path>

Research plan, post-study interview script and question map are ready for your shadowing sessions.
The invitation emails are in the research plan.
```

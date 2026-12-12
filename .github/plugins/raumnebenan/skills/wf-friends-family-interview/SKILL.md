---
name: wf-friends-family-interview
description: >-
  Plan a Friends & Family interview. Runs generate-research-plan with the research type preset to
  Friends & Family interview, so the research type is not asked again. A script skill for this
  type does not exist yet.
  Use when you want to prepare a Friends & Family interview.
compatibility: "GitHub Copilot Chat & Claude"
tags:
  - "user-research"
  - "friends-family-interview"
  - "research-execution"
  - "workflow"
---

## First output — the plan

**Before any tool call — before reading `dispatch.md`, checking files, or asking anything — print
this plan and note as text, exactly as below.** It needs no lookup: conditional steps are marked,
not resolved. Then continue with the rest of this skill without waiting for a go-ahead.

```
wf-friends-family-interview — plan
  1  generate-research-plan        subagent   → research-plan.md         (skipped if plan exists)

ℹ If the research-plan step needs your answer, this workflow asks you in the main chat and resumes it with your answer and the interview details already collected.
  Or run the skill directly in a fresh chat instead:
  /raumnebenan:generate-research-plan
```

You run one existing skill. You add no capability of your own: it already works standalone, and
the research type is preset so it is not asked again. There is no script skill for this type yet.

**Read `../start-research/resources/dispatch.md` now — the dispatch mechanics, the return contract and
the yield protocol are only in that file and are not restated here.**

## Step 0 — Check for a research plan

Look for a `.rn/discovery/research/*/research-plan.md` with `research-type: friends-family-interview`,
or a path the user gave. If one exists, report its path under Done and stop; there is nothing else to run.

## Step 1 — generate-research-plan · dispatched

Dispatch it if no plan exists, with `research-type: friends-family-interview` so it does not ask for the research type again. The user provides the research topic and details.

Expect back: a research plan at `.rn/discovery/research/<research-id>/research-plan.md` with
`research-type: friends-family-interview`.

## Done

Report:
```
▸ generate-research-plan        … done   <plan-path>

Research plan is ready for your Friends & Family interviews.
```

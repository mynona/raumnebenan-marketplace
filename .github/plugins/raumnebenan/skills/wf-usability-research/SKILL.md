---
name: wf-usability-research
description: >-
  Take a research plan to an executable research script. Runs:
  generate-research-plan (if needed) → generate-usability-testing-script. Each step in its own subagent.
  Use after generate-research-plan selects Usability testing, or standalone with a research plan path.
compatibility: "GitHub Copilot Chat & Claude"
tags:
  - "user-research"
  - "usability-testing"
  - "research-execution"
  - "workflow"
---

## First output — the plan

**Before any tool call — before reading `dispatch.md`, checking files, or asking anything — print
this plan and note as text, exactly as below.** It needs no lookup: conditional steps are marked,
not resolved. Then continue with the rest of this skill without waiting for a go-ahead.

```
wf-usability-research — plan
  1  generate-research-plan        subagent   → research-plan.md         (skipped if plan exists)
  2  generate-usability-testing-script  subagent   → research-script.md     generates script from plan

ℹ Each step runs in its own subagent. If a step needs your answer, this workflow asks you
  in the main chat and resumes it with your answer and the details already collected. Use a large context
  window, or run the skills one by one in fresh chats instead:
  /raumnebenan:generate-research-plan → generate-usability-testing-script
```

You run two existing skills in sequence. You add no capability of your own: every step is a skill
that already works standalone.

**Read `../start-research/resources/dispatch.md` now — the dispatch mechanics, the return contract and
the yield protocol are only in that file and are not restated here.**

## Step 0 — Check for a research plan

Look for a `.rn/discovery/research/*/research-plan.md` with `research-type: usability-testing`,
or a path the user gave. If the user gave a path, or exactly one plan exists, skip Step 1 and
start at Step 2 with it.

If no plan exists or several exist, ask the user which one to use.

## Step 1 — generate-research-plan · dispatched

Dispatch it with `research-type: usability-testing` so it does not ask for the research type again. The user provides the research topic and details.

Expect back: a research plan at `.rn/discovery/research/<research-id>/research-plan.md` with
`research-type: usability-testing`.

## Step 2 — generate-usability-testing-script · dispatched

Dispatch it. Pass the research plan path from Step 1.

Expect back: a research script at `.rn/discovery/research/<research-id>/research-script.md`.

## Done

Report:
```
▸ generate-research-plan            … done   <plan-path>
▸ generate-usability-testing-script … done   <script-path>

Research script is ready for your moderated usability testing session.
```

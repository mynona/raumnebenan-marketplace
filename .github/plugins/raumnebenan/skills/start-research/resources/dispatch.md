# Dispatch

Shared by all `wf-*` workflows. It covers how a step is run, what comes back, and what happens when a step needs the user.

## Dispatch mechanics

- Run each step as its own subagent, one after another. Start the next step only after the previous one returned.
- The prompt names the skill (`/raumnebenan:<skill>`) and passes only what it needs: the user's input, the file path from the previous step, and `research-type: <value>` where the workflow presets it.
- Never do a step's work in the main session. If the harness has no subagents, run the skill in the main session instead, one step at a time.

## Return contract

A step returns only:

- `status`: `done`, `needs-input` or `failed`
- the path of the saved file
- a summary of at most three lines, including the open gaps the skill listed

It does not return file content. Check that the file exists at the expected path before the next step. If it does not, report the failure and stop.

## Yield protocol

The skills interview the user, and a subagent cannot ask the user directly. When a step needs an answer, it stops and returns `needs-input` with the exact question, its options and its default. The workflow asks the user with the harness's question tool, then resumes the step with the answer. Never answer for the user and never skip a mandatory question.

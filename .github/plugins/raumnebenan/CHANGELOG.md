# Changelog

All notable changes to the `raumnebenan` plugin will be documented in this file.

## 1.0.10
- Add `generate-shadowing-script`: a short interview for the user journey as the observer imagines it (what does the participant do first, then next; the order can be changed), which fills the gaps itself and creates a shadowing script (briefing, observation rules, post-study interview) and a printable question map along the journey with shadowing and empathy map questions. `wf-shadowing` now runs it after `generate-research-plan`.
- `generate-research-plan` asks fewer questions: five rounds instead of six. Subject and learning goal share one form, and the plan name, expected outcomes, participant numbers, language, session length, observers, sender, scheduling window, legal framework to check, confidentiality wording, incentive and risks are proposed and confirmed once in a final check instead of asked. Budget and follow-up actions are no longer asked and stay open details.
- `start-research` opens with a two-sentence intro: plan first, then the detailed research set up through questions.

## 1.0.9
- Add `generate-persona-interview-script`: creates a persona interview script, a printable question map and a facilitator guide from a research plan or a subject, with guidance for analysing interviews and mapping findings to role-based personas and job maps.

## 1.0.8
- Rename the planning skills with a `generate-` prefix: `generate-research-plan`, `generate-workshop-plan`, `generate-opportunity-canvas`, `generate-stakeholder-map`, `generate-usability-testing-script`.
- Add `start-research` and one `wf-*` workflow per research type (usability research, discovery interview, Friends & Family interview, persona interview, shadowing, diary study, survey). Each workflow presets the research type, so `generate-research-plan` no longer asks for it. Only `wf-usability-research` also generates a script; the other workflows end at the research plan.

## 1.0.7
- Add `usability-testing` skill: turns a usability testing research plan (from `plan-research`, or standalone) into an executable research script for a moderated session with a prototype or the live product. Usability testing needs something interactive, so it first asks what is tested and whether a mockup was prepared. With an interactive mockup, live product or test environment it inspects it read-only, derives the scenarios and tasks itself, drafts the questions and asks only the follow-up questions it still needs; without one the user provides the scenarios and tasks and the script marks the mockup as open. Each scenario is challenged until it is a situation with a goal of its own, holds tasks with a purpose, serves a research objective and fits the time. It writes a Markdown script in the proven structure of raumnebenan.de: To do, greetings, why we are doing this, expectation management, confidentiality, warming-up question, prototype briefing, **one table per scenario of the flow** (a situation with its tasks) with Expectation / Usage / Understanding / Value rows, and the **7-second rule** as a standing instruction for the interviewer, overall impression and closing, with the instructions for the interviewer inline (italic). Saves to `.rn-discovery/research/<research-id>/research-script.md`; unknown details are `{detail needed: …}` placeholders. `Update <research-name>` closes placeholders or changes steps and saves a new `-vN` version.

## 1.0.6
- Add `plan-research` skill: plans a user research project following the raumnebenan.de research-preparation method. It first asks which feature, product or service the research is about, then what the team wants to learn (challenged until the learning targets are sharp), then from whom it can learn, and only then proposes and asks which research type to execute (a selection of Friends & Family interview, Usability testing, Shadowing, Diary study, Discovery interview, Persona interview, Survey, proposed from the objectives and participants) and collects participants, stakeholders, timeline, location, confidentiality, budget, risks and team. The plan stays high level: scripts and method detail are left to dedicated skills per type. Saves a Markdown plan with a scheduling table (a fieldwork plan for surveys, kept to 5–10 minutes) and invitation, reminder and confirmation emails that first state why the research matters to the participant and what their input can influence, written for the research, to `.rn-discovery/research/<research-id>/research-plan.md`. Facts, assumptions and open details are tagged. `Update <research-name>` closes open details and saves a new `-vN` version.

## 1.0.5
- Add `plan-workshop` skill: prepares a co-creation workshop with a realistic schedule. It first asks whether the workshop is on-site or remote (online), then the title, goal and deliverables; the user provides the activities in order, the skill provides the timing. Durations are proposed from `resources/timing-guidance.md` (rules of the raumnebenan.de articles plus durations observed in ten real workshop plans): visible start, closing, breaks and buffer, steps that add up per block, and a flow check that each result feeds the next activity. Time-of-day recommendations always apply: start at 10:00 or later so participants can check their regular project work, a lunch break of at least 60 min when the workshop spans 12:00–13:00, and a reminder that people might be tired after 15:30. Saves a Markdown plan (schedule table, timing and flow check, preparation checklist for on-site or remote, facilitation tips with momentum) to `.rn-workshops/<workshop-id>/plan-workshop.md` and a printable HTML with a time-axis visualization like the articles' diagrams, rendered by `scripts/render-workshop-plan.mjs`. `Update <workshop-name>` closes gaps or changes activities and saves a new `-vN` version.

## 1.0.4
- Add `create-okrs` skill: turns an objective into Objectives and Key Results (OKRs) following the raumnebenan.de method. An interview collects the user's metrics (each becomes a key result), then asks for further key results of a different quality when fewer than two exist (suggestions are marked as assumptions), baselines, targets, measurement, quality and business benefit, so every objective gets at least two key results. Saves a Markdown table (objective, key results) to `.rn-discovery/okrs/<objective-id>/okrs.md` with explicit data gaps, no HTML. `Update <objective-name>` closes gaps or improves a saved set (objective, metrics, key results) and saves a new `-vN` version.

## 1.0.3
- Add `five-whys` skill: an interview that asks one "Why?" at a time to reduce uncertainty about a problem, request, requirement or observation. It separates wants from needs, causes from symptoms, and facts from assumptions, and saves a Markdown table of the questions and answers (with kind and evidence per answer, and a root-cause or underlying-need assumption) to `.rn-discovery/five-whys/<id>/`.

## 1.0.2
- Add `stakeholder-map` skill: one interview collects the data for all stakeholder map variations (power/interest matrix, impact radars with positive/negative zones, supporters and opponents, relationship network). Saved to `.rn-stakeholder/<application-id>/` with a printable HTML visualization rendered by `scripts/render-stakeholder-map.mjs`. The power/interest matrix is drawn with numbered dots plus a legend and with names listed per quadrant; the radars use numbered dots plus a legend.

## 1.0.1
- Add `opportunity-canvas` skill with README, Markdown output template, and a printable HTML visualization.

## 1.0.0
- Initial release of the `raumnebenan` plugin.
- Bundles the remote MCP server at `https://www.raumnebenan.de/mcp`.
- Includes `dummy-skill` and `dummy-agent` blueprints for custom extension.

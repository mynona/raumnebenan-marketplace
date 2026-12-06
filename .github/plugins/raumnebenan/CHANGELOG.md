# Changelog

All notable changes to the `raumnebenan` plugin will be documented in this file.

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

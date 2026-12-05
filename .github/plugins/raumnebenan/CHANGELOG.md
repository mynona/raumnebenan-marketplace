# Changelog

All notable changes to the `raumnebenan` plugin will be documented in this file.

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

# Changelog

All notable changes to the `raumnebenan` plugin will be documented in this file.

## 1.0.2
- Add `stakeholder-map` skill: one interview collects the data for all stakeholder map variations (power/interest matrix, impact radars with positive/negative zones, supporters and opponents, relationship network). Saved to `.rn-stakeholder/<application-id>/` with a printable HTML visualization rendered by `scripts/render-stakeholder-map.mjs`. The power/interest matrix is drawn with numbered dots plus a legend and with names listed per quadrant; the radars use numbered dots plus a legend.

## 1.0.1
- Add `opportunity-canvas` skill with README, Markdown output template, and a printable HTML visualization.

## 1.0.0
- Initial release of the `raumnebenan` plugin.
- Bundles the remote MCP server at `https://www.raumnebenan.de/mcp`.
- Includes `dummy-skill` and `dummy-agent` blueprints for custom extension.

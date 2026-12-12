# raumnebenan

The raumnebenan plugin connects compatible agent clients to the product thinking knowledge base at [raumnebenan.de](https://www.raumnebenan.de) through its remote Model Context Protocol (MCP) server.

## Included

- **MCP server**: `https://www.raumnebenan.de/mcp`, configured in [mcp.json](mcp.json).
- **Knowledge tools**: Search and browse product thinking articles, retrieve article content, explore stories, and look up glossary definitions.

- **Skills**:
  - [generate-opportunity-canvas](skills/generate-opportunity-canvas/README.md) — generates an evidence-aware Opportunity Canvas for an existing product.
  - [generate-stakeholder-map](skills/generate-stakeholder-map/README.md) — generates an evidence-aware stakeholder map (all map variations) for an application or service.
  - [five-whys](skills/five-whys/README.md) — reduces uncertainty with the 5 Whys technique: separates wants from needs and causes from symptoms, and ends with a table of the questions and answers.
  - [create-okrs](skills/create-okrs/README.md) — turns an objective into Objectives and Key Results (OKRs) with baselines, targets and explicit data gaps.
  - [generate-workshop-plan](skills/generate-workshop-plan/README.md) — plans a co-creation workshop (on-site or remote) with a realistic schedule, activities that build on each other, a preparation checklist and facilitation tips.
  - [generate-research-plan](skills/generate-research-plan/README.md) — plans a user research project starting from what you want to learn, with a selected research type (Friends & Family interview, usability testing, shadowing, diary study, discovery interview, persona interview, survey), participants, timeline, risks, team and invitation, reminder and confirmation emails that say why the research matters to participants and what their input can change. The research type is asked in round 3, unless a workflow presets it.
  - [generate-usability-testing-script](skills/generate-usability-testing-script/README.md) — turns a usability testing plan into an executable research script that follows the flow of the application: one table per scenario with its tasks and mindset questions, plus the instructions for the interviewer. Tasks are business jobs, never instructions about the interface.
  - [generate-persona-interview-script](skills/generate-persona-interview-script/README.md) — turns a persona interview plan (or just a subject) into a customised one-page question map (printable HTML), the interview script and a guide on how to analyse the interviews and map them to role-based personas and job maps.
  - [generate-shadowing-script](skills/generate-shadowing-script/README.md) — turns a shadowing plan (or just a subject) into a shadowing script (briefing, observation rules, post-study interview) and a printable journey question map with shadowing and empathy map questions, built from a short user-journey interview.
- **Start commands and workflows** (plugin only): see [Start commands and workflows](#start-commands-and-workflows) below.

This package contains no custom agents. Skill and agent blueprints are maintained separately in the [plugin template](../raumnebenan-template/README.md).

## Start commands and workflows

Skills are atomic and work on their own. On top of them the plugin offers two guided layers. They are plugin only, because they dispatch subagents and call sibling skills by plugin name, and they add no capability of their own.

- **Start command** (`/raumnebenan:start-<area>`): asks one question and routes you to the matching workflow. If your message already says what you want, it routes without asking.
- **Workflow** (`wf-<name>`): chains atomic skills in a fixed order, each step in its own subagent, and stops at a defined result or decision gate.

### Start commands

| Start command | Area | Routes to |
|---|---|---|
| `/raumnebenan:start-research` | Research execution | the research workflows below |

### Workflows

| Workflow | Area | Runs | Result |
|---|---|---|---|
| `wf-usability-research` | Research | `generate-research-plan` (skipped if a plan exists), then `generate-usability-testing-script` | research plan and research script |
| `wf-discovery-interview` | Research | `generate-research-plan`, research type preset | research plan (no script skill yet) |
| `wf-friends-family-interview` | Research | `generate-research-plan`, research type preset | research plan (no script skill yet) |
| `wf-persona-interview` | Research | `generate-research-plan` (skipped if a plan exists), then `generate-persona-interview-script` | research plan, research script, question map and guide |
| `wf-shadowing` | Research | `generate-research-plan` → `generate-shadowing-script` | research plan, shadowing script, journey question map |
| `wf-diary-study` | Research | `generate-research-plan`, research type preset | research plan (no script skill yet) |
| `wf-survey` | Research | `generate-research-plan`, research type preset | research plan (no script skill yet) |


## Installation

Install **raumnebenan** from the [raumnebenan marketplace](https://github.com/mynona/raumnebenan-marketplace) using your agent client's plugin manager. For clients that support remote MCP servers directly, configure the endpoint above.

See the [marketplace README](../../../README.md) for client-specific setup instructions.

## Output folders

All default skill outputs live under `.rn/` in the workspace root:

- `.rn/discovery/research/<research-id>/`: research plans, scripts, question maps and guides.
- `.rn/discovery/opportunities/<opportunity-id>/`: opportunity canvases.
- `.rn/discovery/five-whys/<id>/`: 5 Whys tables.
- `.rn/discovery/okrs/<objective-id>/`: OKR sets.
- `.rn/stakeholder/<application-id>/`: stakeholder maps.
- `.rn/workshops/<workshop-id>/`: workshop plans and visualizations.

Explicit output folders supplied by the user still take precedence. To migrate older outputs, move `.rn-discovery/` to `.rn/discovery/`, `.rn-stakeholder/` to `.rn/stakeholder/`, and `.rn-workshops/` to `.rn/workshops/` without overwriting existing files. Move complete topic folders, including every version and companion file, so update commands and workflows can find them.

## MCP approvals and workflow speed

Approvals belong to the agent client, not to skills or plugin configuration. In VS Code, run **Chat: Manage Tool Approval** and select the `raumnebenan` MCP server or its individual knowledge tools. Where offered, **without approval** permits execution without another prompt; **without reviewing result** is a separate choice about reviewing returned content. Prefer approval limited to the knowledge tools you intend to use, rather than global approval of all tools.

The available approval scopes depend on the harness and organization policy. Session permission levels are session-wide, but do not assume that an MCP approval for one call is inherited by every subagent. Skills cannot grant that permission themselves. See [VS Code approvals and permissions](https://code.visualstudio.com/docs/agents/run/approvals).

Workflows fetch the required method articles in the main session before dispatch, batch slugs where supported, and pass the retrieved content and source references to their steps. Steps reuse those articles across resumes and later steps instead of fetching them again. This reduces repeated MCP calls and subagent approval stalls without bypassing the client's approval or content-review controls.

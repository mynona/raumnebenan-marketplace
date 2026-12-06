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
| `wf-persona-interview` | Research | `generate-research-plan`, research type preset | research plan (no script skill yet) |
| `wf-shadowing` | Research | `generate-research-plan`, research type preset | research plan (no script skill yet) |
| `wf-diary-study` | Research | `generate-research-plan`, research type preset | research plan (no script skill yet) |
| `wf-survey` | Research | `generate-research-plan`, research type preset | research plan (no script skill yet) |


## Installation

Install **raumnebenan** from the [raumnebenan marketplace](https://github.com/mynona/raumnebenan-marketplace) using your agent client's plugin manager. For clients that support remote MCP servers directly, configure the endpoint above.

See the [marketplace README](../../../README.md) for client-specific setup instructions.

# raumnebenan Marketplace Plugin

Marketplace repository for **raumnebenan** agent plugins, skills, custom agents, and MCP server connectivity.

Provides product thinking knowledge, frameworks, user research guidelines, and terminology from [raumnebenan.de](https://www.raumnebenan.de).

---

## 🚀 Quick Install Guide

### 💻 1. For VS Code Users (Recommended — Takes 30 seconds)

You can add the `raumnebenan` plugin to GitHub Copilot in VS Code in 3 simple steps:

1. **Open Settings**:  
   Press `Cmd + Shift + P` (Mac) or `Ctrl + Shift + P` (Windows/Linux), type:  
   `Preferences: Open User Settings (JSON)` and press **Enter**.
2. **Add the Marketplace**:  
   Add this entry to your `settings.json`:
   ```json
   "chat.plugins.marketplaces": [
     "https://github.com/mynona/raumnebenan-marketplace.git"
   ]
   ```
   Save the file (`Cmd + S` / `Ctrl + S`).
3. **Install the Plugin**:  
   Press `Cmd + Shift + P` (or `Ctrl + Shift + P`), type:  
   `Chat: Manage Plugins` (or open **Agent Customizations → Plugins**).  
   Find **raumnebenan** and click **Install**.

*That's it! The raumnebenan knowledge base and tools are now active in your Copilot Chat.*

---

### ⚡ 2. For Terminal / GitHub CLI Users

If you use the `gh` command-line tool:

```bash
gh copilot plugin marketplace add https://github.com/mynona/raumnebenan-marketplace.git
gh copilot plugin install raumnebenan
```

---

### 🤖 3. For Claude Users

#### Claude Code CLI:
```bash
claude mcp add raumnebenan https://www.raumnebenan.de/mcp
```
*(Or simply open this repository in Claude Code — it will auto-detect `.mcp.json` automatically).*

#### Claude Desktop:
Add the following to your `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "raumnebenan": {
      "type": "http",
      "url": "https://www.raumnebenan.de/mcp"
    }
  }
}
```

---

## 📦 What's Included

- **MCP Server**: Pre-configured connection to `https://www.raumnebenan.de/mcp` providing:
  - `search_articles`: Search articles on product thinking & agile methods.
  - `get_article_details_by_slugs`: Retrieve full article markdown content.
  - `list_glossary`: Access comprehensive definitions for product management & user research terms.
  - `list_categories` & `get_stories_by_category`: Browse the Product Thinking pillars (foundation, sense, focus, discover, deliver).
- **Skills**:
  - `generate-opportunity-canvas`: Generate an evidence-aware Opportunity Canvas for an existing product, saved to `.rn/discovery/opportunities/<opportunity-id>/`. See [its README](.github/plugins/raumnebenan/skills/generate-opportunity-canvas/README.md).
  - `generate-stakeholder-map`: Generate an evidence-aware stakeholder map (power/interest matrix, impact radars, supporters and opponents, relationship network) for an application or service, saved to `.rn/stakeholder/<application-id>/`. See [its README](.github/plugins/raumnebenan/skills/generate-stakeholder-map/README.md).
  - `five-whys`: Reduce uncertainty about a problem, request, requirement or observation with the 5 Whys technique (wants vs. needs, causes vs. symptoms), saved as a Markdown table to `.rn/discovery/five-whys/<id>/`. See [its README](.github/plugins/raumnebenan/skills/five-whys/README.md).
  - `create-okrs`: Turn an objective into measurable Objectives and Key Results (OKRs) with baselines, targets and explicit data gaps, saved as a Markdown table to `.rn/discovery/okrs/<objective-id>/`. See [its README](.github/plugins/raumnebenan/skills/create-okrs/README.md).
  - `generate-workshop-plan`: Plan a co-creation workshop (on-site or remote) with a realistic, evidence-based schedule, activities that build on each other, a preparation checklist and facilitation tips, saved as Markdown plus a time-axis HTML visualization to `.rn/workshops/<workshop-id>/`. See [its README](.github/plugins/raumnebenan/skills/generate-workshop-plan/README.md).
  - `generate-research-plan`: Plan a user research project starting from what you want to learn: research objectives, a selected research type (Friends & Family interview, usability testing, shadowing, diary study, discovery interview, persona interview, survey), participants, stakeholders, timeline, logistics, confidentiality, risks and team, plus invitation, reminder and confirmation emails that say why the research matters to participants and what their input can change, saved as a Markdown plan to `.rn/discovery/research/<research-id>/`. The research type is asked in round 3, unless a workflow presets it. See [its README](.github/plugins/raumnebenan/skills/generate-research-plan/README.md).
  - `generate-usability-testing-script`: Turn a usability testing research plan into an executable research script that follows the flow of the application: one table per scenario with its tasks and mindset questions (expectation, usage, understanding, value), greetings, expectation management, confidentiality, warming-up question, prototype briefing, closing and the instructions for the interviewer, saved as Markdown to `.rn/discovery/research/<research-id>/research-script.md`. Tasks are business jobs in the participant's words, never instructions about the interface. See [its README](.github/plugins/raumnebenan/skills/generate-usability-testing-script/README.md).
  - `generate-persona-interview-script`: Turn a persona interview research plan (or just a subject) into an executable script for role-based personas: a customised one-page question map as printable HTML (the tested map, only organisation, products, header and language are customised), the interview script and a guide (HTML) that explains how to use the map and how to analyse the interview data and map it to a role-based persona and its job map (jobs-to-be-done). Standalone it first proposes the information it needs; saved to `.rn/discovery/research/<research-id>/`. See [its README](.github/plugins/raumnebenan/skills/generate-persona-interview-script/README.md).
  - `generate-shadowing-script`: Turn a shadowing research plan (or just a subject) into a shadowing script and a journey question map: a short interview for the user journey as you imagine it (what does the participant do first, then next; the order can be changed), gaps filled in as assumptions, then a script with briefing, observation rules and post-study interview, and a printable question map along the journey with shadowing and empathy map questions. See [its README](.github/plugins/raumnebenan/skills/generate-shadowing-script/README.md).
- **Start commands and workflows** (plugin only): `/raumnebenan:start-research` and one `wf-*` workflow per research type. See [Start Commands & Workflows](#-start-commands--workflows).

---

## 🧭 Start Commands & Workflows

Skills are atomic and work on their own, also through the MCP server. On top of them the plugin offers two guided layers. They are plugin only, because they dispatch subagents and call sibling skills by plugin name, so they need an agent client that can run subagents. They add no capability of their own.

| Layer | Naming | What it does |
|---|---|---|
| **Start command** | `/raumnebenan:start-<area>` | Asks one question and routes you to the matching workflow. If your message already says what you want, it routes without asking. |
| **Workflow** | `wf-<name>` | Chains atomic skills in a fixed order, each step in its own subagent, and stops at a defined result or decision gate. |
| **Skill** | `generate-<artifact>` and others | Does one job and can be run directly. |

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

More start commands and workflows will be added per area. To add one, create `skills/start-<area>/` or `skills/wf-<name>/` with a `SKILL.md`, then add a row to the tables above and an entry to the [CHANGELOG](.github/plugins/raumnebenan/CHANGELOG.md).

## 🛠 Repository Structure

```
.
├── .github/
│   ├── CODEOWNERS                           # Code ownership (@mynona)
│   ├── plugin/
│   │   └── marketplace.json                 # Marketplace catalog
│   └── plugins/
│       ├── raumnebenan/                     # The published plugin package
│       │   ├── plugin.json                  # Manifest (Agent Plugins v1.0.0)
│       │   ├── mcp.json                     # MCP server config (https://www.raumnebenan.de/mcp)
│       │   ├── skills/
│       │   │   ├── create-okrs/             # Create OKRs skill (SKILL.md, README.md, templates/)
│       │   │   ├── five-whys/               # Five Whys skill (SKILL.md, README.md, templates/, resources/)
│       │   │   ├── generate-opportunity-canvas/        # Opportunity Canvas skill (SKILL.md, README.md, templates/)
│       │   │   ├── generate-persona-interview-script/  # Persona interview script skill (SKILL.md, README.md, templates/)
│       │   │   ├── generate-research-plan/             # Research plan skill (SKILL.md, README.md, templates/, resources/)
│       │   │   ├── generate-shadowing-script/          # Shadowing script skill (SKILL.md, README.md, templates/, scripts/)
│       │   │   ├── generate-stakeholder-map/           # Stakeholder Map skill (SKILL.md, README.md, templates/, scripts/)
│       │   │   ├── generate-usability-testing-script/  # Usability testing script skill (SKILL.md, README.md, templates/, resources/)
│       │   │   ├── generate-workshop-plan/             # Workshop plan skill (SKILL.md, README.md, templates/, resources/, scripts/)
│       │   │   ├── start-research/                     # Entry point that routes to a research workflow
│       │   │   └── wf-*/                               # One workflow per research type (usability, discovery, F&F, persona, shadowing, diary, survey)
│       │   ├── README.md                    # Package documentation
│       │   └── CHANGELOG.md                 # Version changelog
│       └── raumnebenan-template/            # Offline blueprint reference for skills & agents
│           ├── skills/                      # Skill templates
│           └── com.github.copilot/          # Agent templates
├── .mcp.json                                # MCP config for local workspace & Claude Code
├── LICENSE                                  # MIT license
└── README.md                                # Root documentation
```

---

## 📄 License
MIT License. See [LICENSE](LICENSE) for details.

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
     "https://github.com/mynona/raumnebenan-marketplace"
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
gh copilot plugin marketplace add mynona/raumnebenan-marketplace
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
  - `opportunity-canvas`: Generate an evidence-aware Opportunity Canvas for an existing product, saved to `.rn-discovery/opportunities/<opportunity-id>/`. See [its README](.github/plugins/raumnebenan/skills/opportunity-canvas/  README.md).
  - `stakeholder-map`: Generate an evidence-aware stakeholder map (power/interest matrix, impact radars, supporters and opponents, relationship network) for an application or service, saved to `.rn-stakeholder/<application-id>/`. See [its README](.github/plugins/raumnebenan/skills/stakeholder-map/README.md).
  - `five-whys`: Reduce uncertainty about a problem, request, requirement or observation with the 5 Whys technique (wants vs. needs, causes vs. symptoms), saved as a Markdown table to `.rn-discovery/five-whys/<id>/`. See [its README](.github/plugins/raumnebenan/skills/five-whys/README.md).
  - `create-okrs`: Turn an objective into measurable Objectives and Key Results (OKRs) with baselines, targets and explicit data gaps, saved as a Markdown table to `.rn-discovery/okrs/<objective-id>/`. See [its README](.github/plugins/raumnebenan/skills/create-okrs/README.md).
  - `plan-workshop`: Plan a co-creation workshop (on-site or remote) with a realistic, evidence-based schedule, activities that build on each other, a preparation checklist and facilitation tips, saved as Markdown plus a time-axis HTML visualization to `.rn-workshops/<workshop-id>/`. See [its README](.github/plugins/raumnebenan/skills/plan-workshop/README.md).
  - `plan-research`: Plan a user research project starting from what you want to learn: research objectives, a selected research type (Friends & Family interview, usability testing, shadowing, diary study, discovery interview, persona interview, survey), participants, stakeholders, timeline, logistics, confidentiality, risks and team, plus invitation, reminder and confirmation emails that say why the research matters to participants and what their input can change, saved as a Markdown plan to `.rn-discovery/research/<research-id>/`. See [its README](.github/plugins/raumnebenan/skills/plan-research/README.md).
  - `usability-testing`: Turn a usability testing research plan into an executable research script that follows the flow of the application: one table per scenario with its tasks and mindset questions (expectation, usage, understanding, value), greetings, expectation management, confidentiality, warming-up question, prototype briefing, closing and the instructions for the interviewer, saved as Markdown to `.rn-discovery/research/<research-id>/research-script.md`. See [its README](.github/plugins/raumnebenan/skills/usability-testing/README.md).

---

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
│       │   │   ├── opportunity-canvas/      # Opportunity Canvas skill (SKILL.md, README.md, templates/)
│       │   │   ├── plan-research/           # Plan Research skill (SKILL.md, README.md, templates/, resources/)
│       │   │   ├── plan-workshop/           # Plan Workshop skill (SKILL.md, README.md, templates/, resources/, scripts/)
│       │   │   ├── stakeholder-map/         # Stakeholder Map skill (SKILL.md, README.md, templates/, scripts/)
│       │   │   └── usability-testing/       # Usability Testing skill (SKILL.md, README.md, templates/, resources/)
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

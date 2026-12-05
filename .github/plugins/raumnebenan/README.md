# raumnebenan

The raumnebenan plugin connects compatible agent clients to the product thinking knowledge base at [raumnebenan.de](https://www.raumnebenan.de) through its remote Model Context Protocol (MCP) server.

## Included

- **MCP server**: `https://www.raumnebenan.de/mcp`, configured in [mcp.json](mcp.json).
- **Knowledge tools**: Search and browse product thinking articles, retrieve article content, explore stories, and look up glossary definitions.

- **Skills**: [opportunity-canvas](skills/opportunity-canvas/README.md) — generates an evidence-aware Opportunity Canvas for an existing product. [stakeholder-map](skills/stakeholder-map/README.md) — generates an evidence-aware stakeholder map (all map variations) for an application or service. [five-whys](skills/five-whys/README.md) — reduces uncertainty with the 5 Whys technique: separates wants from needs and causes from symptoms, and ends with a table of the questions and answers.

This package contains no custom agents. Skill and agent blueprints are maintained separately in the [plugin template](../raumnebenan-template/README.md).

## Installation

Install **raumnebenan** from the [raumnebenan marketplace](https://github.com/mynona/raumnebenan-marketplace) using your agent client's plugin manager. For clients that support remote MCP servers directly, configure the endpoint above.

See the [marketplace README](../../../README.md) for client-specific setup instructions.

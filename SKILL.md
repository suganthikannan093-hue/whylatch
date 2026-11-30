# WhyLatch

WhyLatch records the why behind team decisions on Jira and Confluence. Use it before you write code that might contradict a decision the team already made, and whenever someone asks "why did we choose X?".

The Forge app exposes four tools through Atlassian's MCP endpoint (after a site admin enables external MCP access for the install):

`https://mcp.atlassian.com/forge/c586bdf6-b73f-4665-9b80-a34d942d495c`

## When to use the tools

- **find-decisions** — Look up recorded decisions by free text or Jira issue key before you add a library, queue, database, or architecture choice.
- **explain-why** — Answer "why did we choose X?" only from recorded decisions, with citations. If nothing is recorded, say so; do not guess.
- **extract-decisions** — Read a Jira issue or Confluence page thread and propose candidate decisions with source comment refs. This tool saves nothing.
- **save-decision** — Save a decision only after the user has explicitly confirmed the title, options, rationale and status. Never invent a rationale that is not in the thread.

## Rules

1. Check WhyLatch before proposing a change that reverses a named technology or rejected option.
2. Prefer explain-why or find-decisions over summarising Jira comments yourself.
3. If a decision was superseded, report what replaced it.
4. Do not call save-decision unless the user confirmed the record in this conversation.

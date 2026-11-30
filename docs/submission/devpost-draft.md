# WhyLatch — Devpost draft (NOT SUBMITTED)

Do not submit this until Suganthi approves the name, the public repo update, the judge install link, the YouTube video, and the Devpost submit itself. Marketplace listing is a separate approval and is not included here.

**Hackathon:** [Codegeist 2026](https://codegeist2026.devpost.com)  
**Deadline:** 22 Dec 2026, 12:00 pm PT (23 Dec 2026, 1:30 AM IST)  
**Category:** Apps for Software Teams  
**Bonus prizes to claim:** Best Agents (Rovo/Assignable). Optionally Best app with Atlassian MCP if `rovo:mcp` is added before submit (recommended; see below). Teamwork Graph and Marketplace bonuses are not claimed unless a stronger TWG API integration or a Marketplace review ticket is approved later.  
**Repo (current, not yet renamed):** https://github.com/suganthikannan093-hue/decisiontrail  
**Install link:** _pending — needs Forge login, a production deploy, and Distribution set to Sharing_  
**Demo video:** _pending — script in video-script.md; do not publish to YouTube until approved_

## Tagline (elevator)

Latch the why to the work: two Rovo agents capture and cite team decisions across Jira and Confluence, a conflict guard warns the owner when a later comment quietly reverses one, and a health gadget exports the log as ADRs.

## Inspiration

Software teams settle architecture in Jira comments and Confluence pages, then lose the reasoning. Six weeks later nobody remembers why Kafka won over RabbitMQ, a new comment proposes the opposite, and the owner finds out after the change is already in flight. Architecture Decision Records would help, but they live in a side document that almost nobody keeps up to date.

Codegeist's brief is explicit: give teams the context to ship with confidence, including "what's already been decided." WhyLatch makes that decision first-class inside Atlassian, not in a wiki that drifts out of date.

Several Codegeist entries already log decisions from Jira threads. WhyLatch is built for the gap they leave: the why has to live on both Jira and Confluence, survive a quiet reversal in a later comment, stay traceable when it is superseded, and be exportable as a real ADR when a reviewer asks for the paper trail.

## What it does

WhyLatch is a Forge app for Jira (required) and Confluence (optional but recommended). It records what was chosen, the options considered, the rationale, and who owns it, and it links each decision to the issues and pages it affects.

- **Jira Decisions panel.** Add, link, accept, reject or supersede a decision on the issue. A one-click Acme demo seeds a Kafka vs RabbitMQ debate so a judge can try the app in minutes.
- **Two Rovo agents.** **WhyLatch Capture** reads a Jira or Confluence comment thread, proposes structured decisions with source citations, and saves only after the user confirms. **WhyLatch Cite** answers "why did we choose X?" from recorded decisions only, with citations to the decision, its source comments and linked work. If nothing is recorded, it says so and does not guess. The four actions (`extract-decisions`, `save-decision`, `find-decisions`, `explain-why`) are reusable by other agents.
- **Conflict guard.** When a later Jira comment proposes switching to a rejected option, or dropping the chosen one, the app posts a warning that @mentions the owner and flags the issue panel. From the flag, the owner can record a superseding decision or dismiss it. The guard ignores its own comments, so it does not loop.
- **Decision log (Confluence macro).** A live, filterable table of all decisions, or the decisions linked to the current page.
- **Decision trace.** A Jira project page and a Confluence app page show each decision with its issues, pages, and the chain of decisions it replaced.
- **Work links.** A Confluence page that documents a decision becomes a "Decision record" remote link on the related Jira issues, so it shows up in the issue's Links section and in search.
- **Decision health gadget.** A Jira dashboard gadget flags unowned decisions, stale proposals, unlinked records and reversals, and exports the set as Nygard-format ADR markdown.

Everything runs on Atlassian: Forge storage and Jira issue properties, no external egress, no third-party API key.

## How we built it

A single Forge app, TypeScript, UI Kit, and custom entities in Forge storage.

- Jira issue panel, project page, dashboard gadget; Confluence macro, macro config, and global page, all on one installation ID and one store (`app.compatibility`: Jira required, Confluence optional).
- Jira decisions are mirrored to the `decisiontrail` issue property so JQL `issue.property[decisiontrail].count > 0` keeps working, including from Confluence, as the viewing user.
- Two `rovo:agent` modules and four `action` modules. Heuristic capture and conflict detection are deterministic TypeScript; Rovo does the language work. There are no Forge LLM calls.
- A Forge trigger on `avi:jira:commented:issue` runs the conflict guard.
- 54 unit tests cover capture, conflicts, restore, work links, health/ADR export and the manifest schema. `vitest`, `tsc` and `forge lint` are the local gate.

## Challenges we ran into

- One logical app across two products. Jira and Confluence installs originally risked split stores and duplicate Rovo agents. `app.compatibility` plus a shared store, with Jira as the system of record, fixed that.
- Conflict detection without an external model. The guard has to fire on "let's switch to RabbitMQ" without flagging agreeing comments or its own warning. Option-level toward/away patterns, a marker in the posted comment, and a skip for app-authored comments keep it quiet unless a rejected option is proposed again.
- Honest "why" answers. WhyLatch Cite may only speak from `explain-why` facts (ids, dates, rationale, options, links, sources, supersession). If the store has no match, the action tells it to say so and offer capture, never to guess.
- Judge time. A demo seed, a documented ten-minute path, and a health gadget with ADR export exist so a judge does not need a long setup or a Rovo site to see the core product. The agents still need a Rovo-enabled site (`forge site provision` is the supported path).

## Accomplishments that we're proud of

- A working path that other decision-log entries often list as future work: Jira and Confluence together, a live comment-level conflict guard that notifies the owner, trace pages, a health gadget, and ADR export.
- Two specialised Rovo agents, not a single general "decision keeper", with reusable actions and citations on every capture and every "why" answer.
- A judge can go from install to a conflict warning and an ADR export in about ten minutes, including on a site without Rovo.

## What we learned

_[Suganthi: one or two honest sentences in your own voice. For example, what surprised you about keeping capture honest, or about sharing one decision store across Jira and Confluence.]_

## What's next for WhyLatch

- Expose the four existing actions through a `rovo:mcp` module (and a small `SKILL.md`) so coding agents can look up and capture decisions before they write code. This is a small, high-value addition; see the note below.
- A stronger Teamwork Graph integration than remote work links, if the API surface allows it.
- Marketplace listing, only if Suganthi approves it.
- Optional keyword/auto-harvest of explicit "Decision:" comments, without ever saving a decision unless a person confirms.

## Try it (for judges)

You need to be an admin of an Atlassian Cloud site with Jira. Confluence is recommended so the log, trace page and work links can be checked. A free site works for every feature except the Rovo agents.

1. Open the installation link (to be added). Install on **Jira**, then open the same link and install on **Confluence**.
2. Optional seed (idempotent; it never prints your token):

```bash
git clone https://github.com/suganthikannan093-hue/decisiontrail && cd decisiontrail
SITE=https://<your-site>.atlassian.net ATL_EMAIL=<you> ATL_TOKEN=<api token> \
  node --experimental-strip-types scripts/seed-judge.ts
```

3. On the ACME issue "Choose message queue for order events", open the **Decisions** panel and click **Load Acme demo decisions**.
4. Comment: "Ops is stretched thin, let's switch to RabbitMQ for order events." Within about 30 seconds WhyLatch replies and @mentions the owner. In the panel, record a superseding decision or dismiss the flag.
5. Open **Decision trace** from the ACME project sidebar, and insert the **Decision log** macro on the "Order events architecture" page.
6. Add the **Decision health** gadget to a dashboard and click **Export as ADR markdown**.
7. On a Rovo-enabled site (`forge site provision` then `forge install --demo-site`), enable **WhyLatch Capture** and **WhyLatch Cite**. Ask Capture to extract decisions from ACME-1, and ask Cite why the team chose Kafka for order events.

## How it maps to the judging criteria

| Criterion (20% each) | Where it shows up |
|---|---|
| Technological implementation | Multi-product Forge app, shared store, comment trigger, two Rovo agents, 54 passing tests, Runs on Atlassian (no egress). |
| Design | Panel, macro, trace pages, health gadget, onboarding seed, and a documented ten-minute judge path. Not a single hardcoded demo. |
| Potential impact | Stops a software team re-litigating or quietly reversing a decision; ADRs fall out of the same record. |
| Innovation | Live owner-notified conflict guard, a dedicated Cite agent, trace/supersession views, and ADR export — on top of capture, and on both Jira and Confluence. |
| Presentation | Demo video (scripted, not yet filmed) walks the problem, capture, Confluence, cite, guard and ADR export in under 3:30. |

## Built with

Forge, UI Kit, TypeScript, Jira, Confluence, Rovo, Vitest.

## Note on `rovo:mcp` (recommended, not built in this pass)

Codegeist awards a $1,500 Best app with Atlassian MCP bonus to six entries that expose tools with the `rovo:mcp` module. Several already-submitted decision-log apps do this.

The work is small: the four existing actions can be listed as tools on one `rovo:mcp` module (name ≤ 30 characters). A short public `SKILL.md` would help third-party coding agents call them. Judging starts 5 Jan 2027, the same day Atlassian begins requiring `app.rovo` metadata on apps that define `rovo:mcp`, so that metadata should be added at the same time.

**Estimate:** about 1 hour for the manifest, metadata, `SKILL.md` and a schema test; 1–2 hours to deploy and verify on a Rovo site (Rovo Studio custom agent, and optionally an external MCP client if a site admin enables it); 30–45 minutes to add one shot to the demo video. **Total: about 3–4 hours**, blocked on the same Forge login and Rovo-enabled site as the install link. Worth doing for bonus eligibility and parity; not started here because it cannot be verified until that site exists.

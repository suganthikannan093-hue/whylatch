# WhyLatch demo video — script and shot list

**Target length:** 3:20 (hard cap 3:30; Devpost allows up to 5:00 but judges need the whole story early).  
**Status:** a 3:06 local review cut exists (see `video-edit.md`). Narration is the ElevenLabs Katie voice, already cut to picture. Do not publish to YouTube or submit on Devpost until Suganthi explicitly approves that action.

## Voice plan (ElevenLabs, later)

- **Tool:** the connected ElevenLabs plugin, text-to-speech.
- **Voice:** a clear, calm professional English voice at conversational pace (about 145–155 words per minute). Prefer a natural Mid-Atlantic or Indian English stock voice over a clone, unless Suganthi asks to use her own recording.
- **Delivery:** no background music under speech; light, non-branded underscore only in the 8-second open and the closing card if it stays quiet. Burn in short on-screen captions for the product name, agent names, and the conflict-guard moment.
- **Generate only after:** (1) name confirmed, (2) app installed on a Rovo-enabled site, (3) the Acme seed and all six shots below have been captured. Then stitch narration to picture; trim to ≤ 3:30; upload privately first for review.

Full narration (about 490 words at 150 wpm ≈ 3:15): do not synthesise this file yet.

## Storyboard

| Time | Shot | On screen (must show sponsor UI) | Narration |
|---|---|---|---|
| 0:00–0:12 | Title card, then ACME-1 in **Jira** with a long Kafka vs RabbitMQ comment thread. Zoom the last few comments. | "Six weeks after the team picked Kafka for order events, the why is buried in this Jira thread. Nobody wants to be the person who quietly switches it back." |
| 0:12–0:48 | **Rovo** Chat on the same Jira issue. Enable or select **WhyLatch Capture**. Ask: "Capture the decisions from this issue's comments." The agent lists candidates with sources. Confirm and save the accepted Kafka decision (and the superseded RabbitMQ one if shown). Cut to the **Jira Decisions panel**, where the records appear. | "WhyLatch is a Forge app for Jira and Confluence. This is WhyLatch Capture, a Rovo agent. It reads the thread, proposes structured decisions — what was chosen, the options, the rationale, the owner — and it cites the comments. It saves nothing until I confirm. Now those decisions live on the issue, not only in the scrollback." |
| 0:48–1:18 | **Confluence** page "Order events architecture." Insert the **Decision log** macro (All decisions, then This page). Link the Kafka decision to the page if it is not already linked. | "The same record shows up in Confluence. The Decision log macro can list the whole site, or only the decisions linked to this page. The why is latched to the work in both products, from one Forge install and one store." |
| 1:18–1:42 | **Jira** ACME project sidebar → **Decision trace**. Point out the Kafka ← RabbitMQ supersession chain and the linked page. Optionally cut a second of the Confluence Decision trace app page. | "Decision trace, on the Jira project and as a Confluence app page, shows each decision, the issues and pages it affects, and the decision it replaced. When something is superseded, the chain stays visible." |
| 1:42–2:10 | Back in **Rovo** Chat, switch to **WhyLatch Cite**. Ask: "Why did we choose Kafka for order events?" The answer cites the decision id, date, rationale, rejected option, and source comments. | "WhyLatch Cite is a second Rovo agent, built only to answer why. It speaks from recorded decisions, with citations. If nothing is recorded, it says so and offers to capture it. It does not guess." |
| 2:10–2:48 | On ACME-1 in **Jira**, add the comment: "Ops is stretched thin, let's switch to RabbitMQ for order events." Wait for the WhyLatch conflict-guard comment that @mentions the owner. Open the Decisions panel flag. Do not have to supersede; show the two buttons. | "Here is the part a log alone misses. A later comment proposes walking the decision back. WhyLatch's conflict guard, a Forge trigger, posts a warning and mentions the owner. From the flag I can record a superseding decision, or dismiss it. Quiet reversals do not slip through." |
| 2:48–3:12 | **Jira** dashboard → **Decision health** gadget (unowned Avro, one reversal). Click **Export as ADR markdown**. Briefly show the Nygard-style file (status, deciders, options, rationale, sources). | "The Decision health gadget flags unowned, stale, unlinked and reversed decisions, and exports them as architecture decision records. The ADR is a by-product of the work, not a separate chore." |
| 3:12–3:20 | End card: product name, tagline, repo URL, "Runs on Atlassian", "Codegeist 2026 — Apps for Software Teams / Best Agents", install-link placeholder. | "WhyLatch: latch the why to the work. Built on Forge, with Rovo, Jira and Confluence. Try it with the installation link on the Devpost page." |

## Shot list (capture checklist)

Film on a Rovo-enabled Codegeist demo site (`forge site provision`), signed in as the site admin, 1920×1080, 130–150% browser zoom, clean profile, Acme seed already loaded. Hide any personal email beyond what Jira already shows. Never show API tokens, `.env` files, or any employer name.

1. Jira issue ACME-1, comment thread visible (Kafka vs RabbitMQ).
2. Rovo Chat: WhyLatch Capture, extract + confirm, then the Decisions panel with saved records and sources.
3. Confluence: insert Decision log macro; page-scoped view with a linked decision.
4. Jira project page: Decision trace with supersession chain and links. Optional: Confluence Decision trace.
5. Rovo Chat: WhyLatch Cite answers "why did we choose Kafka for order events?" with citations.
6. Jira comment that proposes RabbitMQ; the guard's warning comment and the panel flag (Record / Dismiss).
7. Dashboard gadget Decision health, then ADR markdown export.
8. End card (static graphic or slide).

If Rovo is unavailable on the filming site, shots 2 and 5 cannot be faked; stop and provision a demo site rather than substituting the panel-only flow. The conflict guard, trace, macro, gadget and ADR export can still be filmed without Rovo, but the agents are required for the Best Agents story.

## Recording notes

- Keep the Jira, Confluence and Rovo chrome visible (product switcher, issue key, Rovo agent name) so judges see the sponsor tools.
- Cut dead air while waiting for the comment trigger; a short "about 30 seconds later" caption is fine if the wait is real.
- Do not use a competitor's name on screen or in narration.
- After editing, the first 2:10 should already have shown Jira, Rovo Capture, Confluence, trace and Cite. The guard and ADR are the close, not the first mention of the product.

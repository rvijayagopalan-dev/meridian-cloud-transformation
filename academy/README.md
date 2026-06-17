# Transformation Academy

A self-contained, browser-based **living guide** to enterprise application modernization & cloud transformation — built from this repository's knowledge base. Use it to get ready before a project, to refer to during delivery, and to coach others.

## Open it

No build step. Open [`index.html`](./index.html) in any browser (double-click, or serve the folder):

```bash
# optional local server
python -m http.server -d academy 8080   # then visit http://localhost:8080
```

## Curriculum

| # | Module | Covers |
| - | ------ | ------ |
| 01 | [Foundations](./foundations.html) | Principles, maturity arc, 15 workstreams, layered platform model |
| 02 | [Methodology](./methodology.html) | Phase 0–9 lifecycle, 8R framework, migration waves |
| 03 | [Architecture](./architecture.html) | 10-layer GCP reference architecture, Control Plane, EA-framework alignment |
| 04 | [Governance & Risk](./governance.html) | Patterns/anti-patterns, guardrails, control matrix, ADRs, risk, OKRs |
| 05 | [Agentic Operating Model](./agentic.html) | The 46-agent system, gates, Executive→Execution thread |
| 06 | [Practitioner Playbook](./playbook.html) | Interactive readiness checklist, ARB checklist, failure modes, coaching prompts |

## Notes

- **Progress is saved locally** (browser `localStorage`) — the readiness checklist in Module 06 persists across visits on the same machine.
- **It links back to the source docs** in [`../docs`](../docs) and the [agent definitions](../.claude/agents/README.md), so it stays a front door, not a fork.
- **Living guide** — when the knowledge base changes, update the matching module. Files: `assets/styles.css` (design system), `assets/app.js` (nav + checklist persistence), one HTML page per module.

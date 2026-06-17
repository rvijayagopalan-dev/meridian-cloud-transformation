# Transformation Program Planner

A self-contained, **client-side** app that turns a plain-language modernization request into a structured **Phase 0–9 transformation program** and **validates the workload against any cloud** (AWS · Azure · GCP · multi-cloud).

It is the static, deterministic counterpart to the live agent system: it mirrors the **`planner`** agent (phase/agent DAG + governance gates) and the **`cloud-router`** agent (service equivalence + portability tiers) without an API key or a build step.

## Open it

No build. Open [`index.html`](./index.html) in any browser (double-click, or serve the folder):

```bash
# optional local server
python -m http.server -d app 8080   # then visit http://localhost:8080
```

## What it does

1. **Takes a query** — a workload + drivers + any named technologies (e.g. *"Modernize the Loan Origination platform — exit the data center, refactor the monolith onto Kubernetes, add a RAG assistant, keep Postgres and Kafka."*).
2. **Outputs the program** — all ten phases (Strategy → Continuous Innovation), each with its **owning agents**, **deliverables**, and **governance gates** (`governance-arb`, `policy-guardrail`, `human-in-the-loop`). Phases that map to your detected drivers are flagged as priority.
3. **Infers the 8R strategy** and the transformation drivers from keywords.
4. **Validates for the chosen cloud** — every detected capability mapped to the target cloud's service, with its **portability tier** (T0 portable · T1 abstract-behind-adapter · T2 native lock-in), the **open/portable alternative**, actionable **findings**, and a **landing-zone parity** check.
5. **Exports** the plan as Markdown (mirrors the `planner` agent's structured output).

## How it relates to the live system

This is a **planning aid**, not the run. It derives the program and placement statically from the knowledge base. To actually execute — with live discovery, real assessments, ARB review, and human approval gates — invoke:

```
/modernize "<your goal>"
```

which hands off to the **`transformation-orchestrator`**.

## Source of truth

- Phases & owning agents — [`../docs/ea_phases.md`](../docs/ea_phases.md), [`../.claude/agents/`](../.claude/agents/) (and the `planner` agent).
- Service equivalence & portability tiers — [`../docs/multicloud_service_equivalence.md`](../docs/multicloud_service_equivalence.md) (read by the `cloud-router` agent).

When the knowledge base changes, update the embedded data in [`assets/planner.js`](./assets/planner.js) (`PHASES`, `SERVICES`, `LANDING_ZONE`). The app reuses the Academy's design system (`../academy/assets/styles.css`).

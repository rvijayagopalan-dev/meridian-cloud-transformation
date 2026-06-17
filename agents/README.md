# Agents — Organized by Logical Grouping

A grouped, browsable view of the 47-agent system, foldered by tier and capability band. **This is a derived view.** The canonical source of truth is the flat runtime folder [`../.claude/agents/`](../.claude/agents/README.md) — Claude Code's native layout, where the `/modernize` command and subagent discovery resolve agents. **Edit agents there**, then rebuild this view with [`regenerate.ps1`](./regenerate.ps1).

- **47 agents** · **2 tiers** · **11 groups** · *derived from `.claude/agents/`*
- Rebuild this view: `pwsh -File agents/regenerate.ps1` (re-copies from the flat canonical folder; fails if any agent is unmapped)
- Roster narrative & build sequence: [`../docs/AGENTS.md`](../docs/AGENTS.md)
- Framework alignment (TOGAF/Zachman/DoDAF): [`../docs/ea_framework_alignment.md`](../docs/ea_framework_alignment.md)

## Tier 1 — Enablement (13)

The multi-agent "operating system": how agents think, coordinate, stay safe, and are observed.

| Group | Agents |
| ----- | ------ |
| [`enablement/cognitive/`](./enablement/cognitive/) | planner · critic-evaluator · verifier · consensus |
| [`enablement/knowledge-memory/`](./enablement/knowledge-memory/) | knowledge-rag · memory · ontology |
| [`enablement/mesh-routing/`](./enablement/mesh-routing/) | agent-registry · model-router · cloud-router |
| [`enablement/safety-governance/`](./enablement/safety-governance/) | policy-guardrail · human-in-the-loop |
| [`enablement/observability/`](./enablement/observability/) | agent-observability |

## Tier 2 — Domain (34)

The program work: from executive strategy through provisioned infrastructure and back to the scorecard.

| Group | Agents |
| ----- | ------ |
| [`domain/orchestration-control-plane/`](./domain/orchestration-control-plane/) | transformation-orchestrator · traceability · governance-arb · governance-council |
| [`domain/discovery-assessment/`](./domain/discovery-assessment/) | discovery · business-criticality · technical-debt · cloud-readiness · ai-readiness |
| [`domain/strategy-architecture/`](./domain/strategy-architecture/) | strategy-business-case · business-architecture · enterprise-architecture · data-architecture · requirements-management · rationalization-8r · solution-architecture · adr-authoring · migration-planning |
| [`domain/platform-build/`](./domain/platform-build/) | landing-zone-network · security-zero-trust · compute-gke · developer-platform · data-platform · integration · ai-platform |
| [`domain/operations-finops-compliance/`](./domain/operations-finops-compliance/) | observability-sre · finops · compliance · migration-factory · ai-governance · validation-cutover |
| [`domain/change-value/`](./domain/change-value/) | operating-model · change-management · okr-scorecard |

## Directory tree

```
agents/
├── README.md                         # this index
├── regenerate.ps1                    # rebuilds the grouped view from ../.claude/agents/
├── enablement/                       # Tier 1 — the agent operating system (13)
│   ├── cognitive/                    # plan, critique, verify, reach consensus
│   ├── knowledge-memory/             # RAG, durable memory, shared ontology
│   ├── mesh-routing/                 # agent discovery, model + cloud placement
│   ├── safety-governance/            # policy guardrails, human-in-the-loop
│   └── observability/                # trace + cost metering
└── domain/                           # Tier 2 — the program work (34)
    ├── orchestration-control-plane/  # orchestrator, traceability, ARB, council
    ├── discovery-assessment/         # discovery + the four assessments
    ├── strategy-architecture/        # strategy → EA/data/solution → 8R → migration plan
    ├── platform-build/               # Phase C landing zone, security, compute, data, AI (IaC, gated)
    ├── operations-finops-compliance/ # SRE, FinOps, compliance, migration factory, AI gov, cutover
    └── change-value/                 # operating model, change mgmt, OKR scorecard
```

## Conventions

- Each `.md` is a Claude Code / Agent SDK subagent: YAML frontmatter (`name`, `description`, `tools`, `model`) plus a system prompt with Mission, Operating rules, JSON output contract, and an explicit boundary statement.
- `model: opus` for heavy reasoning (planning, architecture, governance); `model: sonnet` for routing, retrieval, assessment, and build.
- Platform-build and factory/cutover agents carry `Bash` and are **IaC-only and gated** — they emit and apply infrastructure only behind policy-guardrail + human-in-the-loop.
- **Stateless domain agents** — durable state lives in `memory` and the `traceability` graph.
- **Every action passes `policy-guardrail`**; critical actions also pass `human-in-the-loop`. **Every model call passes `model-router`** and emits traces/cost to `agent-observability`. Discovery is via `agent-registry`, never hard-wired.

## Control flow

```text
Goal
  │
  ▼
planner ──reads──► memory, knowledge-rag
  │ assigns tasks (looked up via) agent-registry
  ▼
domain agent ──model call──► model-router
  │ side effect / output
  ▼
policy-guardrail ──require_approval──► human-in-the-loop
  │ allow
  ▼
execute ──spans/cost──► agent-observability ──health──► agent-registry
```

## Executive → Execution flow

```text
transformation-orchestrator
   │ recall ──► memory     context ──► knowledge-rag     lookup ──► agent-registry     plan ──► planner
   ▼
strategy-business-case ──► business-architecture ──► discovery
   (objectives/ROI)          (capabilities/heatmap)     (inventory + dep graph)
   ▼                                                        │
   │                        ┌──────────────────────────────┼──────────────────────────────┐
   │                  business-criticality   technical-debt   cloud-readiness   ai-readiness   (4 assessments)
   │                        └──────────────────────────────┬──────────────────────────────┘
   ▼                                                        ▼
   └──────────────────────────────► rationalization-8r ──► solution-architecture ──► governance-arb
                                          │                      │                       │
   emit lineage at every step ──► traceability                  │            ┌──────────┴───────────┐
                                                                │      governance-arb         governance-council
                                                                ▼            (architecture)    (security/data/ai/finops)
                                              policy-guardrail ──require_approval──► human-in-the-loop
                                                                │ allow
                                                                ▼
                                                        (platform-build agents) ──► observability-sre / finops
                                                                │
                                                       outcomes & KPIs ──► okr-scorecard ──► back to executives
   every model call ──► model-router          every span/cost ──► agent-observability
```

The loop is **closed**: `strategy-business-case` seeds objectives → work executes → `okr-scorecard` traces KPIs back to those objectives.

## EA framework alignment

Phase A + B are mapped to TOGAF, Zachman, and DoDAF. The three agents that closed the cross-framework gaps:

| Agent | TOGAF | Zachman | DoDAF |
| ----- | ----- | ------- | ----- |
| [enterprise-architecture](./domain/strategy-architecture/enterprise-architecture.md) | Preliminary (principles) + Phase D + Phase H | technology rows | StdV (Standards) |
| [data-architecture](./domain/strategy-architecture/data-architecture.md) | Phase C — Data | "What" column | DIV (Data & Information) |
| [requirements-management](./domain/strategy-architecture/requirements-management.md) | ADM central hub | cross-cutting | traces OV/SV |

With platform-build in place, the physical/Builder tier (Zachman "Where"/Network; TOGAF Phase D build; DoDAF SV/SvcV runtime) is covered. See [EA Framework Alignment](../docs/ea_framework_alignment.md).

## Roster status

**Complete.** All 47 agents across the Executive→Execution lifecycle are defined — enablement (incl. `cloud-router` for multi-cloud placement), domain (governance, execution, day-2, framework gap-closers), and platform build. The system spans boardroom strategy to provisioned infrastructure with governance, traceability, and FinOps woven throughout. See [`../docs/AGENTS.md`](../docs/AGENTS.md).

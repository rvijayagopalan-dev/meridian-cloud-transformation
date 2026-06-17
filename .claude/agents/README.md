# Agents — Claude Agent SDK Subagents

The agents implementing the multi-agent system described in [`../../docs/AGENTS.md`](../../docs/AGENTS.md). Two tiers are implemented so far: the **Phase A enablement foundation** (the agent "operating system") and the **Phase B MVP domain slice** (the first end-to-end modernization path).

Each file is a Claude Agent SDK / Claude Code subagent definition: YAML frontmatter (`name`, `description`, `tools`, `model`) plus a system prompt. Drop additional agents into this folder to extend the mesh.

> **This flat folder is canonical** (Claude Code resolves agents from here). A grouped, browsable mirror lives in [`../../agents/`](../../agents/README.md) and is regenerated from this folder — see its regenerate script.

## Phase A — Enablement foundation

| Agent | File | Role |
| ----- | ---- | ---- |
| Planner | [planner.md](./planner.md) | Decomposes goals into a task DAG; assigns owners |
| Critic / Evaluator | [critic-evaluator.md](./critic-evaluator.md) | Independent quality review of agent outputs |
| Verifier | [verifier.md](./verifier.md) | Ground-truth checks (IaC applies, schema validates) |
| Consensus | [consensus.md](./consensus.md) | Reconciles conflicting agent recommendations |
| Knowledge / RAG | [knowledge-rag.md](./knowledge-rag.md) | Grounded enterprise retrieval (Knowledge Plane) |
| Memory | [memory.md](./memory.md) | Working/episodic/semantic state (Memory Plane) |
| Ontology / Semantic | [ontology.md](./ontology.md) | Enterprise ontology + canonical message schema |
| Agent Registry | [agent-registry.md](./agent-registry.md) | Capability catalog + discovery (Agent Mesh) |
| Model Router | [model-router.md](./model-router.md) | Model selection + cost/safety gateway (AI Gateway) |
| Cloud Router | [cloud-router.md](./cloud-router.md) | Workload placement across AWS/Azure/GCP (ADR-051) |
| Policy / Guardrail | [policy-guardrail.md](./policy-guardrail.md) | Real-time policy enforcement; fails closed |
| Human-in-the-Loop | [human-in-the-loop.md](./human-in-the-loop.md) | Routes critical decisions to human approvers |
| Agent Observability | [agent-observability.md](./agent-observability.md) | Traces, SLIs, fleet health |

## Phase B — MVP domain slice

| Agent | File | Role |
| ----- | ---- | ---- |
| Transformation Orchestrator | [transformation-orchestrator.md](./transformation-orchestrator.md) | Master agent; owns a request end to end |
| Discovery | [discovery.md](./discovery.md) | Portfolio inventory + dependency graph |
| Rationalization (8R) | [rationalization-8r.md](./rationalization-8r.md) | Recommends modernization strategy per app |
| Solution Architecture | [solution-architecture.md](./solution-architecture.md) | Target-state design + draft ADRs |
| Governance / ARB | [governance-arb.md](./governance-arb.md) | Reviews and gates designs/decisions |
| Traceability | [traceability.md](./traceability.md) | Persists strategy→outcome lineage to the graph |

## Phase B+ — Executive→Execution gap closers

Added to make the chain runnable from boardroom to build: a head (strategy + business architecture), the four assessment inputs the 8R agent requires, the loop-closer, and domain governance boards.

| Agent | File | Role |
| ----- | ---- | ---- |
| Strategy & Business Case | [strategy-business-case.md](./strategy-business-case.md) | Head of chain — objectives, ROI/TCO, roadmap |
| Business Architecture | [business-architecture.md](./business-architecture.md) | Capability maps, value streams; strategy↔app bridge |
| Enterprise Architecture | [enterprise-architecture.md](./enterprise-architecture.md) | Reference architecture, standards, principles, EA roadmap *(TOGAF Prelim/H, DoDAF StdV)* |
| Data Architecture | [data-architecture.md](./data-architecture.md) | Canonical data models, domains, data products *(TOGAF C-Data, DoDAF DIV)* |
| Requirements Management | [requirements-management.md](./requirements-management.md) | Requirements register + bidirectional traceability *(TOGAF ADM hub)* |
| ADR Authoring | [adr-authoring.md](./adr-authoring.md) | Drafts/maintains ADRs; status & supersession lifecycle |
| Business Criticality | [business-criticality.md](./business-criticality.md) | Value scoring + criticality tier *(8R input)* |
| Technical Debt | [technical-debt.md](./technical-debt.md) | Technical-debt index *(8R input)* |
| Cloud Readiness | [cloud-readiness.md](./cloud-readiness.md) | Cloud/container/data readiness *(8R input)* |
| AI Readiness | [ai-readiness.md](./ai-readiness.md) | AI-enablement readiness *(8R input)* |
| OKR / Scorecard | [okr-scorecard.md](./okr-scorecard.md) | Closes the loop — KPIs→objectives, benefits realization |
| Governance Council | [governance-council.md](./governance-council.md) | Security / Data / AI / FinOps boards (HITL routing targets) |

## Phase B++ — Execution, adoption & day-2 ops

Completes the lifecycle from approved design through go-live and steady-state, plus the people dimension.

| Agent | File | Role |
| ----- | ---- | ---- |
| Operating Model | [operating-model.md](./operating-model.md) | Team topologies, org/RACI, product funding model |
| Change Management | [change-management.md](./change-management.md) | Stakeholders, comms, training, adoption metrics |
| Migration Planning | [migration-planning.md](./migration-planning.md) | Waves, runbooks, cutover & rollback plans |
| Migration Factory | [migration-factory.md](./migration-factory.md) | Executes migrations wave-by-wave under gates |
| Validation & Cutover | [validation-cutover.md](./validation-cutover.md) | Production-readiness exit criteria; go/no-go |
| Observability / SRE | [observability-sre.md](./observability-sre.md) | Workload reliability, SLO/error budgets, MTTR |
| FinOps | [finops.md](./finops.md) | Cost visibility, chargeback, rightsizing, unit economics |
| Compliance | [compliance.md](./compliance.md) | Continuous detective/corrective controls + audit |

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

## Executive→Execution flow (Phase A + B + B+)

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
                                                        (Phase C build agents) ──► observability-sre / finops
                                                                │
                                                       outcomes & KPIs ──► okr-scorecard ──► back to executives
   every model call ──► model-router          every span/cost ──► agent-observability
```

The loop is now **closed**: `strategy-business-case` seeds objectives → work executes → `okr-scorecard` traces KPIs back to those objectives.

## Conventions

- **Stateless domain agents** — durable state lives in `memory` and the `traceability` graph.
- **Every action passes `policy-guardrail`**; critical actions also pass `human-in-the-loop`.
- **Every model call passes `model-router`**; every call emits traces/cost to `agent-observability`.
- **Discovery via `agent-registry`**, never hard-wired invocation.
- `model:` is a default per agent (opus for heavy reasoning, sonnet for routing/retrieval) — `model-router` may override at call time.

## Phase C — Platform build (physical tier)

The build agents that provision infrastructure as code against the approved designs. All are **IaC-only** and pass `verifier` + `policy-guardrail` (and `human-in-the-loop`/relevant `governance-council` board) before any production apply.

| Agent | File | Role |
| ----- | ---- | ---- |
| Landing Zone / Network | [landing-zone-network.md](./landing-zone-network.md) | Org/folder/project, Shared VPC, PSC, Interconnect, DNS, Cloud Armor |
| Security / Zero-Trust | [security-zero-trust.md](./security-zero-trust.md) | IAM, KMS/CMEK, Secret Manager, OPA/Gatekeeper, SCC |
| Compute / GKE | [compute-gke.md](./compute-gke.md) | GKE fleet, multi-cluster, Istio, Cloud Run |
| Developer Platform (IDP) | [developer-platform.md](./developer-platform.md) | Backstage, golden paths, GitOps/ArgoCD, self-service |
| Data Platform | [data-platform.md](./data-platform.md) | Pub/Sub, Dataflow, BigQuery, Dataplex, Looker |
| Integration | [integration.md](./integration.md) | Apigee, Pub/Sub, Eventarc, canonical-model transforms |
| AI Platform | [ai-platform.md](./ai-platform.md) | Vertex AI, Gemini, embeddings, Vector Search, RAG |
| AI Governance | [ai-governance.md](./ai-governance.md) | Runtime model/prompt/output/agent governance |

## EA framework alignment (Phase A + B)

Phase A + B are mapped to TOGAF, Zachman, and DoDAF. The three agents that closed the cross-framework gaps:

| Agent | TOGAF | Zachman | DoDAF |
| ----- | ----- | ------- | ----- |
| [enterprise-architecture](./enterprise-architecture.md) | Preliminary (principles) + Phase D + Phase H | technology rows | StdV (Standards) |
| [data-architecture](./data-architecture.md) | Phase C — Data | "What" column | DIV (Data & Information) |
| [requirements-management](./requirements-management.md) | ADM central hub | cross-cutting | traces OV/SV |

With Phase C built, the physical/Builder tier (Zachman "Where"/Network; TOGAF Phase D build; DoDAF SV/SvcV runtime) is now covered. See [EA Framework Alignment](../../docs/ea_framework_alignment.md).

## Roster status

**Complete.** All 47 agents across the Executive→Execution lifecycle are defined — Phase A (enablement, incl. `cloud-router` for multi-cloud placement), Phase B / B+ / B++ (domain, governance, execution, day-2, framework gap-closers), and Phase C (platform build). The system spans boardroom strategy to provisioned infrastructure with governance, traceability, and FinOps woven throughout. See [`../../docs/AGENTS.md`](../../docs/AGENTS.md).

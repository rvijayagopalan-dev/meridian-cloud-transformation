# Cloud Modernization & Transformation — Agent Roster

> **Version:** 1.0 &nbsp;·&nbsp; **Last updated:** 2026-06-16 &nbsp;·&nbsp; **Status:** Living reference

The agent architecture for an agentic **Cloud Modernization & Transformation** platform — the "Enterprise Brain / Agent Mesh" described across this [knowledge base](./README.md).

Agents fall into two tiers:

- **Domain Agents** — *what the program does* (discovery, rationalization, platform build, FinOps...). Mapped to the 15 workstreams, 10-platform model, and lifecycle phases.
- **Enablement Agents** — *how the agents think, coordinate, and stay safe* (planning, memory, routing, guardrails). These realize the Agent Mesh, Knowledge Plane, Memory Plane, AI Gateway, Model Router, and Policy Engine named in the reference architectures.

```text
                         ┌──────────────────────────────┐
                         │   Transformation Orchestrator │
                         └───────────────┬──────────────┘
                                         │
        ┌────────────────────────────────┼────────────────────────────────┐
        │                                 │                                 │
  EnabYeslement Agents               Domain Agents                    Governance Agents
 (Planner, Memory,         (Discovery, 8R, Architecture,        (ARB, Policy, HITL,
  RAG, Router, Mesh,        Platform Build, FinOps, Ops)         Compliance, Audit)
  Guardrail, Observ.)
```

---

## Tier 1 — Enablement Agents (the multi-agent "operating system")

### Cognitive / Reasoning

| Agent | Responsibility | Doc hook |
| ----- | -------------- | -------- |
| **Planner / Task Decomposition Agent** | Breaks goals into a task DAG; assigns to domain agents | Orchestration |
| **Critic / Evaluator Agent** | Reviews outputs for correctness, hallucination, policy fit | AI guardrails |
| **Verifier / Validation Agent** | Ground-truth checks (Terraform applies? ADR satisfies guardrails?) | Phase 7 |
| **Consensus / Conflict-Resolution Agent** | Reconciles competing proposals (8R vs cost vs risk) | Multi-agent arbitration |

### Knowledge & Memory

| Agent | Responsibility | Doc hook |
| ----- | -------------- | -------- |
| **Knowledge Plane / Retrieval (RAG) Agent** | Serves enterprise context to every agent | Knowledge Plane, Layer 6 |
| **Memory Agent** | Short- + long-term memory: state, decisions, prior runs | Memory Plane |
| **Ontology / Semantic Agent** | Maintains enterprise ontology + canonical inter-agent schema | Program Gaps #9 |
| **Embedding / Indexing Agent** | Keeps vector indexes fresh as inventory/docs change | Vertex Vector Search |

### Mesh & Routing Infrastructure

| Agent | Responsibility | Doc hook |
| ----- | -------------- | -------- |
| **Agent Registry / Discovery Agent** | Catalog of agents + capabilities for discovery/invocation | Agent Mesh |
| **Model Router / AI Gateway Agent** | Selects model per task; enforces cost/safety; central access | AI Gateway, Model Router |
| **Cloud Router / Placement Agent** | Selects target cloud (AWS/Azure/GCP) + portability tier per workload | Multi-Cloud Plan (ADR-051) |
| **Message Bus / Contract Agent** | Typed inter-agent messages (A2A), routing, retries, DLQ | EDA, Pub/Sub |
| **Workflow / Durable-State Agent** | Crash-safe, long-running orchestration (pause/resume, sagas) | Migration runbooks |

### Safety, Identity & Governance Runtime

| Agent | Responsibility | Doc hook |
| ----- | -------------- | -------- |
| **Policy Engine / Guardrail Agent** | Real-time pre/post checks on every action (OPA for agents) | Policy Engine |
| **Human-in-the-Loop / Approval Agent** | Routes critical decisions to humans; captures sign-off | ADR-047 |
| **Agent Identity & AuthZ Agent** | Least-privilege identity per agent (Workload Identity) | Zero Trust, ADR-016 |
| **Prompt Governance / Audit Agent** | Logs prompts/outputs/tool calls for audit + replay | ADR-045 |

### Observability, FinOps & Quality (fleet)

| Agent | Responsibility | Doc hook |
| ----- | -------------- | -------- |
| **Agent Observability / Tracing Agent** | Distributed traces, success rate, latency across agents | Layer 8 |
| **Token / Cost Metering Agent** | Token + GPU cost per agent/task (unit economics) | FinOps |
| **Reliability / Circuit-Breaker Agent** | Detects failing/looping agents; isolates; fails over | SRE, mesh resilience |
| **Feedback / Continuous-Learning Agent** | Outcomes vs predictions; improves prompts/routing | Phase 9 |
| **Eval / Test-Harness Agent** | Regression suite + sandbox simulation before prod | AI eval framework |
| **Data Quality / Lineage Agent** | Validates inputs feeding agents (garbage-in guard) | Data guardrails |

---

## Tier 2 — Domain Agents (the program work)

### Orchestration & Control Plane

| Agent | Responsibility | Maps to |
| ----- | -------------- | ------- |
| **Transformation Orchestrator** | Master agent — routes work, sequences phases, tracks program state | Control Plane, WS1 |
| **Traceability Agent** | Strategy → Capability → App → API → Data → KPI → Outcome lineage | WS15 |
| **Governance / ARB Agent** | Enforces guardrails, runs ARB checklist, manages ADRs/exceptions | Patterns, ADRs |

### Discovery & Assessment

| Agent | Responsibility | Maps to |
| ----- | -------------- | ------- |
| **Portfolio Discovery Agent** | Application/database/dependency inventory + graph | Phase 1, WS3 |
| **Business Criticality Agent** | Scores apps on revenue/CX/compliance/strategic tiers | Phase 1.2 |
| **Technical Debt Agent** | Technical-debt index (code, arch, security, supportability) | Phase 1.3 |
| **Cloud Readiness Agent** | Container/migration/compliance readiness | Phase 1.4 |
| **AI Readiness Agent** | Data quality, API/metadata readiness scoring | Program Gaps #10 |

### Strategy & Architecture

| Agent | Responsibility | Maps to |
| ----- | -------------- | ------- |
| **Rationalization (8R) Agent** | Recommends Retain/Retire/Rehost/Replatform/Refactor/Rearchitect/Rebuild/Replace | Phase 2, WS4 |
| **Business Architecture Agent** | Capability maps, value streams, heatmaps | WS2 |
| **Solution Architecture Agent** | Target-state, reference, and domain architectures | Phase 3, WS5 |
| **ADR Authoring Agent** | Drafts/maintains Architecture Decision Records | ADRs |
| **Migration Planning Agent** | Migration waves, runbooks, cutover/rollback plans | Phase 5 |

### Platform Build (7 GCP platforms)

| Agent | Responsibility | Maps to |
| ----- | -------------- | ------- |
| **Landing Zone / Network Agent** | Shared VPC, PSC, Interconnect, DNS, Cloud Armor (IaC) | Layer 1–2 |
| **Security / Zero-Trust Agent** | IAM, KMS, Secret Manager, policy-as-code | Layer 3, WS10 |
| **Compute / GKE Platform Agent** | GKE fleet, multi-cluster, service mesh, Cloud Run | Layer 4 |
| **Developer Platform (IDP) Agent** | Backstage, golden paths, GitOps (ArgoCD), templates | WS6 |
| **Data Platform Agent** | Pub/Sub, Dataflow, BigQuery, Dataplex, lakehouse/mesh | Layer 5, WS8 |
| **Integration Agent** | Apigee API-first, Eventarc, canonical models | Layer 7, WS9 |
| **AI Platform Agent** | Vertex AI, Gemini, RAG, vector search | Layer 6, WS11 |

### Operations, FinOps & Compliance

| Agent | Responsibility | Maps to |
| ----- | -------------- | ------- |
| **Observability / SRE Agent** | Monitoring, logging, tracing, SLI/SLO, MTTR | Layer 8, Phase 8 |
| **FinOps Agent** | Billing export, chargeback/showback, rightsizing, unit economics | Layer 9, WS14 |
| **Compliance / Continuous Controls Agent** | Detective/corrective controls, audit, policy compliance | Control matrix |
| **Migration Factory Agent** | Executes migration + validation + cutover | Phase 5–7 |
| **AI Governance Agent** | Prompt logging, guardrails, model registry, HITL | WS11 |

### Change & Value

| Agent | Responsibility | Maps to |
| ----- | -------------- | ------- |
| **Change Management & Adoption Agent** | Stakeholder maps, comms, training, adoption metrics | WS13 |
| **OKR / KPI Scorecard Agent** | TMO transformation scorecard, benefits realization | WS14 |

---

## Build Sequence

The enablement foundation must exist before domain agents are reliable.

**Phase A — Foundation (the agent OS):** Planner · Knowledge/RAG · Memory · Agent Registry · Model Router/Gateway · Policy/Guardrail · Human-in-the-Loop · Agent Observability. → *Implemented as subagent definitions in [`../.claude/agents/`](../.claude/agents/README.md).*

**Phase B — MVP domain slice:** Transformation Orchestrator → Portfolio Discovery → Rationalization (8R) → Solution Architecture → Governance/ARB, with the Traceability Agent persisting everything to the knowledge graph. → *Implemented as subagent definitions in [`../.claude/agents/`](../.claude/agents/README.md).*

**Phase B+ — Executive→Execution gap closers:** Strategy & Business Case (chain head) · Business Architecture · the four assessment agents required by 8R (Business Criticality, Technical Debt, Cloud Readiness, AI Readiness) · OKR/Scorecard (closes the loop) · Governance Council (Security/Data/AI/FinOps boards). → *Implemented; closes the gaps identified in the Executive→Execution analysis so the chain runs boardroom-to-build.*

**Phase B++ — Execution, adoption & day-2 (non-blocking completion):** Operating Model · Change Management · Migration Planning · Migration Factory · Validation & Cutover · Observability/SRE · FinOps · Compliance, plus the reasoning-quality enablers Critic/Evaluator · Verifier · Consensus · Ontology. → *Implemented.*

**Phase C — Platform build (physical tier):** the 7 Platform Build agents (landing-zone-network, security-zero-trust, compute-gke, developer-platform, data-platform, integration, ai-platform), plus operational AI Governance and ADR Authoring. → *Implemented; completes the physical tier across TOGAF/Zachman/DoDAF — see [Framework Alignment](./ea_framework_alignment.md).*

**Framework gap-closers (Phase A+B completeness):** Enterprise Architecture · Data Architecture · Requirements Management — added to close TOGAF/Zachman/DoDAF gaps. → *Implemented.*

> **Roster: 47 agents.** The system spans boardroom strategy to provisioned infrastructure, with governance, traceability, and FinOps woven throughout — incl. `cloud-router` for AWS/Azure/GCP placement (see the [Multi-Cloud Plan of Action](./multicloud_plan_of_action.md)). Definitions in [`../.claude/agents/`](../.claude/agents/README.md).

---

## Design Principles

- **Every agent has a least-privilege identity** and speaks the canonical schema from the Ontology Agent.
- **All actions pass the Policy/Guardrail Agent**; critical actions pass Human-in-the-Loop.
- **All agents emit traces + cost metrics** to the Observability and Cost Metering agents.
- **Domain agents are stateless**; state lives in the Memory Agent and Traceability knowledge graph.
- **Agents are discoverable** via the Registry, not hard-wired — enabling the Agent Mesh to evolve.

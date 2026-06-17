# EA Framework Alignment — TOGAF · Zachman · DoDAF

> **Version:** 1.0 &nbsp;·&nbsp; **Last updated:** 2026-06-16 &nbsp;·&nbsp; **Status:** Living reference

This document maps the [agent roster](./AGENTS.md) (implemented in [`../.claude/agents/`](../.claude/agents/README.md)) against the three dominant enterprise-architecture frameworks, and records the gaps that were closed to make **Phase A + B** framework-complete.

Scope:
- **Phase A** — the enablement tier (the agent "operating system").
- **Phase B** — the domain lifecycle (B MVP slice + B+ gap closers + B++ execution/adoption/day-2).
- **Phase C** — platform build (physical tier). *Now built*; owns the physical/Builder rows, the Network/location cells, and DoDAF SV/SvcV runtime.

---

## 1. TOGAF (ADM + Capability Framework)

| TOGAF element | Covered by | Status |
| ------------- | ---------- | ------ |
| Preliminary (principles, governance) | [enterprise-architecture](../.claude/agents/enterprise-architecture.md), [policy-guardrail](../.claude/agents/policy-guardrail.md), [governance-arb](../.claude/agents/governance-arb.md), [operating-model](../.claude/agents/operating-model.md) | 🟢 |
| A — Architecture Vision | [strategy-business-case](../.claude/agents/strategy-business-case.md), [transformation-orchestrator](../.claude/agents/transformation-orchestrator.md) | 🟢 |
| B — Business Architecture | [business-architecture](../.claude/agents/business-architecture.md) | 🟢 |
| C — Data Architecture | [data-architecture](../.claude/agents/data-architecture.md), [ontology](../.claude/agents/ontology.md), [discovery](../.claude/agents/discovery.md) | 🟢 |
| C — Application Architecture | [solution-architecture](../.claude/agents/solution-architecture.md), [discovery](../.claude/agents/discovery.md) | 🟢 |
| D — Technology Architecture | [enterprise-architecture](../.claude/agents/enterprise-architecture.md) (standards), [solution-architecture](../.claude/agents/solution-architecture.md) | 🟡 design ✅; build = Phase C |
| E — Opportunities & Solutions | [rationalization-8r](../.claude/agents/rationalization-8r.md), [migration-planning](../.claude/agents/migration-planning.md) | 🟢 |
| F — Migration Planning | [migration-planning](../.claude/agents/migration-planning.md) | 🟢 |
| G — Implementation Governance | [governance-arb](../.claude/agents/governance-arb.md), [governance-council](../.claude/agents/governance-council.md), [compliance](../.claude/agents/compliance.md), [migration-factory](../.claude/agents/migration-factory.md) | 🟢 |
| H — Architecture Change Management | [enterprise-architecture](../.claude/agents/enterprise-architecture.md) (evolves standards from exceptions) | 🟢 |
| Requirements Management (central hub) | [requirements-management](../.claude/agents/requirements-management.md) | 🟢 |
| Architecture Repository / Continuum | [knowledge-rag](../.claude/agents/knowledge-rag.md), [memory](../.claude/agents/memory.md), [traceability](../.claude/agents/traceability.md) | 🟢 strong |
| Content Metamodel | [ontology](../.claude/agents/ontology.md) | 🟢 |
| Architecture Capability / Board | [governance-arb](../.claude/agents/governance-arb.md), [operating-model](../.claude/agents/operating-model.md), [agent-registry](../.claude/agents/agent-registry.md) | 🟢 |
| Architecture Contracts | [governance-arb](../.claude/agents/governance-arb.md) (exceptions), [human-in-the-loop](../.claude/agents/human-in-the-loop.md) | 🟢 |

**TOGAF verdict:** all ADM phases plus the central Requirements Management hub are owned. Technology-build (Phase D physical) is the only deferred piece → Phase C.

---

## 2. Zachman Framework (perspectives × interrogatives)

### Interrogative columns

| Column | Coverage | Agents |
| ------ | -------- | ------ |
| **Why** (Motivation) | 🟢 | [strategy-business-case](../.claude/agents/strategy-business-case.md), [okr-scorecard](../.claude/agents/okr-scorecard.md) |
| **Who** (People/Org) | 🟢 | [operating-model](../.claude/agents/operating-model.md), [change-management](../.claude/agents/change-management.md), [policy-guardrail](../.claude/agents/policy-guardrail.md) |
| **How** (Process/Function) | 🟢 | [business-architecture](../.claude/agents/business-architecture.md), [solution-architecture](../.claude/agents/solution-architecture.md), [migration-factory](../.claude/agents/migration-factory.md) |
| **What** (Data) | 🟢 | [data-architecture](../.claude/agents/data-architecture.md), [ontology](../.claude/agents/ontology.md), [discovery](../.claude/agents/discovery.md) |
| **When** (Timing) | 🟡 | [migration-planning](../.claude/agents/migration-planning.md) (waves), [planner](../.claude/agents/planner.md) (sequencing) |
| **Where** (Network/Distribution) | 🔴 → Phase C | `landing-zone-network` (planned) |

### Perspective rows

| Row | Coverage |
| --- | -------- |
| Executive (Scope) | 🟢 strategy-business-case, requirements-management |
| Business Management | 🟢 business-architecture, operating-model |
| Architect (Logical) | 🟢 enterprise-architecture, solution-architecture, data-architecture |
| Engineer / Builder (Physical) | 🔴 → Phase C (platform-build agents) |
| Technician / Subcontractor | 🔴 → Phase C |
| Functioning Enterprise | 🟢 observability-sre, finops, compliance |

**Zachman verdict:** five of six columns covered (Why/Who/How/What strong, When partial). The **Where** column and the **Builder/Subcontractor** rows are the physical tier → Phase C.

---

## 3. DoDAF (8 viewpoints)

| Viewpoint | Covered by | Status |
| --------- | ---------- | ------ |
| All (AV) — overview & dictionary | [strategy-business-case](../.claude/agents/strategy-business-case.md) (AV-1), [ontology](../.claude/agents/ontology.md) (AV-2 dictionary) | 🟢 |
| Capability (CV) | [business-architecture](../.claude/agents/business-architecture.md), [strategy-business-case](../.claude/agents/strategy-business-case.md) | 🟢 |
| Operational (OV) | [business-architecture](../.claude/agents/business-architecture.md), [change-management](../.claude/agents/change-management.md) | 🟢 |
| Project (PV) | [migration-planning](../.claude/agents/migration-planning.md), [rationalization-8r](../.claude/agents/rationalization-8r.md), [okr-scorecard](../.claude/agents/okr-scorecard.md) | 🟢 |
| Data & Information (DIV) | [data-architecture](../.claude/agents/data-architecture.md), [ontology](../.claude/agents/ontology.md) | 🟢 |
| Standards (StdV) | [enterprise-architecture](../.claude/agents/enterprise-architecture.md) | 🟢 |
| Systems (SV) | [solution-architecture](../.claude/agents/solution-architecture.md) (design), [compute-gke](../.claude/agents/compute-gke.md) + [landing-zone-network](../.claude/agents/landing-zone-network.md) (build) | 🟢 |
| Services (SvcV) | [solution-architecture](../.claude/agents/solution-architecture.md) (design), [integration](../.claude/agents/integration.md) (build) | 🟢 |

**DoDAF verdict:** all 8 viewpoints owned — AV/CV/OV/PV/DIV/StdV from Phase A+B, SV/SvcV runtime from Phase C.

---

## 4. Gaps closed

The framework comparison surfaced three gaps flagged by **all three** frameworks. Each was closed with a dedicated agent:

| Gap | TOGAF | Zachman | DoDAF | Agent added |
| --- | ----- | ------- | ----- | ----------- |
| Standards / reference-architecture ownership + change mgmt | Preliminary + Phase H | technology rows | StdV | [enterprise-architecture](../.claude/agents/enterprise-architecture.md) |
| Data / Information architecture | Phase C — Data | "What" column | DIV | [data-architecture](../.claude/agents/data-architecture.md) |
| Requirements management | ADM central hub | cross-cutting | traces OV/SV | [requirements-management](../.claude/agents/requirements-management.md) |

---

## 5. Completeness scorecard

| Phase | TOGAF | Zachman | DoDAF |
| ----- | ----- | ------- | ----- |
| **A** (enablement: repository, metamodel, governance) | ~95% | tooling/operations layer | ~90% (AV-2, repository) |
| **B** (domain: Vision→Governance, + Data + Requirements) | ~95% | Why/Who/How/What + Exec–Architect rows | AV/CV/OV/PV/DIV/StdV |
| **C** (platform build: physical tier) | Phase D build ✅ | "Where" column + Builder/Subcontractor rows ✅ | SV/SvcV runtime ✅ |

**Bottom line:** with Phase C built, the agent roster spans **all tiers** of TOGAF, Zachman, and DoDAF — contextual → logical (Phase A+B) through physical/build (Phase C). The Zachman "Where" column and Builder/Subcontractor rows, TOGAF Phase D build, and DoDAF SV/SvcV runtime are owned by the **Phase C platform-build agents** ([landing-zone-network](../.claude/agents/landing-zone-network.md), [security-zero-trust](../.claude/agents/security-zero-trust.md), [compute-gke](../.claude/agents/compute-gke.md), [developer-platform](../.claude/agents/developer-platform.md), [data-platform](../.claude/agents/data-platform.md), [integration](../.claude/agents/integration.md), [ai-platform](../.claude/agents/ai-platform.md)) plus [ai-governance](../.claude/agents/ai-governance.md) and [adr-authoring](../.claude/agents/adr-authoring.md).

See also: [AGENTS.md](./AGENTS.md) · [agent definitions](../.claude/agents/README.md).

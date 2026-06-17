# Cloud Modernization and Transformation Agents

![Platform](https://img.shields.io/badge/Platform-Google%20Cloud-4285F4)
![Domain](https://img.shields.io/badge/Domain-Enterprise%20Architecture-0F9D58)
![Scope](https://img.shields.io/badge/Scope-Modernization%20%26%20AI-DB4437)
![Documents](https://img.shields.io/badge/Documents-18-F4B400)
![Status](https://img.shields.io/badge/Status-Living%20Reference-success)

> **Version:** 1.12 &nbsp;·&nbsp; **Last updated:** 2026-06-17 &nbsp;·&nbsp; **Status:** Living reference

A knowledge base for **Enterprise Application Modernization & Cloud Transformation**, built around a GCP-centric, vendor-neutral reference architecture. The library spans executive strategy (proposals, RFPs, OKRs), enterprise architecture methodology (phases, ADRs, patterns, guardrails), and platform-architect depth (GCP reference architectures, capability matrices, competency models) — plus the [agent roster](./docs/AGENTS.md) to deliver it as a multi-agent agentic system.

It is designed to support **Executive Steering Committees, Transformation Offices, Architecture Review Boards (ARB), Security & Data Governance Councils, FinOps reviews**, and platform-architect enablement.

> All reference documents live in [`./docs`](./docs).
>
> 🎓 **New here? Start with the [Transformation Academy](./academy/index.html)** — a browser-based, practitioner-first living guide (6 modules + an interactive readiness checklist) built from this knowledge base. Use it to start a project, refer during delivery, or coach others.

---

## Quick Start

1. **New here?** Skim this README, then read the [Enterprise Application Modernization Proposal](./docs/Enterprise_Application_Modernization_Proposal.md) for the full program vision.
2. **Pick your lens** using the [Suggested Reading Paths](#suggested-reading-paths) below — content is organized by role.
3. **Building a deliverable?** Jump straight to the relevant doc:
   - Pitching the program → [Proposal](./docs/Enterprise_Application_Modernization_Proposal.md) + [RFP](./docs/ea_rfp_proposal.md)
   - Planning execution → [Phases](./docs/ea_phases.md) + [OKRs/KPIs](./docs/ea_okrs_kpis_metrics.md)
   - Designing the platform → [Reference Architecture](./docs/ea_gcp_reference_architecture.md) + [Deep Dive](./docs/ea_gcp_reference_architecture_deep_dive.md)
   - Governing decisions → [ADRs](./docs/ea_adrs.md) + [Patterns & Guardrails](./docs/ea_patterns_guardrails_grc.md)
   - Building the agentic system → [Agent Roster](./docs/AGENTS.md)
4. **Cross-reference** with the [Core Themes](#core-themes) — the same 7–10 platform model and maturity arc recur throughout.

---

## Transformation Maturity Arc

Every document ladders up to the same end state:

```text
Legacy Estate
      ↓
Cloud Adoption
      ↓
Cloud Native
      ↓
Platform Engineering
      ↓
Data-Driven Enterprise
      ↓
AI-Native Enterprise
      ↓
Autonomous Enterprise
```

Anchored by an **Enterprise Control Plane** and an **Enterprise Brain** (Knowledge Plane + Agent Mesh + Control Plane).

---

## Document Index

### 0. Learn & Operate

| Resource | Purpose |
| -------- | ------- |
| [Transformation Program Planner](./app/index.html) | Client-side app: type a modernization goal, get the Phase 0–9 program (owning agents + gates) and a per-cloud (AWS · Azure · GCP · multi) portability validation. Static counterpart to `/modernize`. See [app/README.md](./app/README.md). |
| [Transformation Academy](./academy/index.html) | Browser-based living curriculum (6 modules + interactive readiness checklist) for starting projects, referring, and coaching. See [academy/README.md](./academy/README.md). |
| [Agent Roster](./docs/AGENTS.md) | Domain + enablement agents to deliver this knowledge base as a multi-agent agentic system, with build sequence and design principles. |
| [Worked Example — Loan Origination](./docs/example_walkthrough.md) | End-to-end trace of the 46-agent system modernizing the Loan Origination platform, with each agent's I/O and gates. |
| [Worked Example — Customer 360 + RAG](./docs/example_walkthrough_customer360.md) | Second trace exercising the data + AI path (data-architecture → data-platform → ai-platform, dual governance boards). |
| [MCP Tool Bindings](./docs/mcp_tool_bindings.md) | Maps MCP servers (`.mcp.json`) to the agents that consume them; how to bind tools and scope permissions. |

### 1. Program & Strategy (Executive)

| Document | Purpose |
| -------- | ------- |
| [Enterprise Application Modernization Proposal](./docs/Enterprise_Application_Modernization_Proposal.md) | Master executive proposal — 15 integrated workstreams, transformation principles, governance model, 10-platform target architecture, risk framework, and target outcomes. |
| [Executive RFP & Proposal](./docs/ea_rfp_proposal.md) | Vendor-facing RFP (EAM-2026-001) — business objectives, scope, target-state vision, required capabilities/deliverables, governance, success metrics, and weighted evaluation criteria. |
| [Program Gaps — What's Still Missing](./docs/enterprise_modernization_program_gaps.md) | 15 commonly-missed areas where modernization programs fail (business architecture, product operating model, change management, traceability, semantic layer, digital twin). |
| [Multi-Cloud Plan of Action — AWS · Azure · GCP](./docs/multicloud_plan_of_action.md) | Strategy **and** repo-evolution plan to extend this KB + agents from GCP-centric to a cloud-agnostic core with AWS/Azure/GCP tracks: service-equivalence map, placement framework, per-cloud landing zones, agent impact, phased roadmap, FinOps & portability. |
| [Multi-Cloud Service Equivalence Map](./docs/multicloud_service_equivalence.md) | The "Rosetta Stone" across AWS/Azure/GCP (compute, data, AI, network, identity, security, IaC, FinOps, integration) with portability tiers — the source of truth the `cloud-router` agent reads for placement. |

### 2. Methodology & Governance

| Document | Purpose |
| -------- | ------- |
| [Modernization Phases](./docs/ea_phases.md) | Execution lifecycle, Phase 0–9 (Strategy → Innovation), the **8R framework**, and per-phase deliverables/KPIs. |
| [Architecture Decision Records (ADRs)](./docs/ea_adrs.md) | 50 ADRs across 11 domains, an ADR meta-model, and the most executive-reviewed decisions. |
| [Patterns, Anti-Patterns, Guardrails & GRC](./docs/ea_patterns_guardrails_grc.md) | 8 modernization patterns, 7 anti-patterns, domain guardrails, risk framework, control matrix, and ARB checklist. |
| [OKRs, KPIs & Metrics](./docs/ea_okrs_kpis_metrics.md) | OKRs/KPIs/metrics across 12 domains, rolled up into a Transformation Management Office (TMO) scorecard. |
| [EA Framework Alignment](./docs/ea_framework_alignment.md) | Maps the agent roster against TOGAF, Zachman, and DoDAF; records the gaps closed for Phase A + B completeness. |

### 3. GCP Reference Architectures

| Document | Purpose |
| -------- | ------- |
| [GCP Reference Architecture](./docs/ea_gcp_reference_architecture.md) | Core 10-layer GCP reference architecture (Cloud Foundation → Enterprise Control Plane) with service mappings. |
| [Reference Architecture — Domains](./docs/ea_gcp_reference_architecture_domains.md) | 7-platform domain architecture + cross-cutting Control Plane, with Zero Trust, RAG, Agent Mesh, and AI governance diagrams. |
| [Reference Architecture — Deep Dive](./docs/ea_gcp_reference_architecture_deep_dive.md) | The 6 competencies that separate senior architects from platform architects (deep GKE, networking, GitOps/IDP, security automation, FinOps, Vertex AI). |
| [Platform Architecture Matrix](./docs/ea_gcp_platform_architecture_matrix.md) | Per-platform capability matrix (ontology + responsibility/issues/mitigation/checklist/best-practices) with sample Terraform/YAML/SQL/Python. |
| [Industry Use Cases](./docs/ea_industry_usecases.md) | 15 GCP business use cases mapped to industries, plus a top-10 list for platform architects. |
| [Platform Architect Competency Model](./docs/ea_gcp_platform_architect_competency_model.md) | 10-level competency model with a capability heatmap and gap analysis. |

---

## Directory Structure

```text
cloud-transformation/
├── README.md                                              # This index (repo root)
│
├── app/                                                   # Client-side Transformation Program Planner
│   ├── index.html                                           # Query → Phase 0–9 program + per-cloud validation
│   └── assets/planner.js                                    # Embedded phase/agent/service data + logic
│
├── academy/                                               # Browser-based living curriculum
│   ├── index.html                                            # Start here
│   ├── foundations · methodology · architecture .html       # Modules 01–03
│   ├── governance · agentic · playbook .html                # Modules 04–06
│   └── assets/ (styles.css, app.js)
│
├── .claude/agents/                                        # CANONICAL — 46 flat agent defs (runtime for /modernize)
│   └── *.md                                                 # Claude Code native layout
│
├── agents/                                                # Grouped, browsable VIEW (derived; rebuilt by regenerate.ps1)
│   ├── README.md                                            # Grouping index
│   ├── regenerate.ps1                                       # Rebuilds this view from .claude/agents/
│   ├── enablement/                                          # Tier 1 — agent operating system (13)
│   │   ├── cognitive · knowledge-memory · mesh-routing
│   │   └── safety-governance · observability
│   └── domain/                                              # Tier 2 — program work (34)
│       ├── orchestration-control-plane · discovery-assessment
│       ├── strategy-architecture · platform-build
│       └── operations-finops-compliance · change-value
│
└── docs/
    ├── AGENTS.md                                           # Multi-agent system roster
    ├── mcp_tool_bindings.md                                # MCP server → agent bindings
    ├── example_walkthrough.md                              # Worked example (Loan Origination)
    ├── example_walkthrough_customer360.md                  # Worked example (Customer 360 + RAG)
    │
    ├── Program & Strategy (Executive)
    │   ├── Enterprise_Application_Modernization_Proposal.md   # Master program proposal
    │   ├── ea_rfp_proposal.md                                 # Vendor-facing RFP (EAM-2026-001)
    │   └── enterprise_modernization_program_gaps.md          # 15 commonly-missed areas
    │
    ├── Methodology & Governance
    │   ├── ea_phases.md                                       # Phase 0–9 lifecycle + 8R framework
    │   ├── ea_adrs.md                                         # 50 ADRs across 11 domains
    │   ├── ea_patterns_guardrails_grc.md                      # Patterns, anti-patterns, controls
    │   ├── ea_okrs_kpis_metrics.md                            # OKRs/KPIs/metrics + TMO scorecard
    │   └── ea_framework_alignment.md                          # TOGAF / Zachman / DoDAF mapping
    │
    └── GCP Reference Architectures
        ├── ea_gcp_reference_architecture.md                   # Core 10-layer architecture
        ├── ea_gcp_reference_architecture_domains.md           # 7-platform domain architecture
        ├── ea_gcp_reference_architecture_deep_dive.md         # 6 platform-architect competencies
        ├── ea_gcp_platform_architecture_matrix.md             # Per-platform capability matrix
        ├── ea_industry_usecases.md                            # 15 GCP industry use cases
        └── ea_gcp_platform_architect_competency_model.md      # 10-level competency model
```

---

## Core Themes

- **Layered platform thinking** — everything reduces to 7–10 platforms unified by an **Enterprise Control Plane**.
- **GCP as the implementation** — GKE, Cloud Run, Shared VPC/PSC, BigQuery, Dataplex, Pub/Sub, Vertex AI/Gemini.
- **Governance & FinOps as first-class** — ARB, policy-as-code, Zero Trust, chargeback, and AI governance throughout.
- **AI-native end state** — modernization is framed as the foundation for an autonomous, AI-enabled enterprise, delivered via the [agent roster](./docs/AGENTS.md).

---

## Suggested Reading Paths

- **Executives / Sponsors:** Proposal → Program Gaps → OKRs/KPIs → RFP.
- **Enterprise Architects:** Phases → ADRs → Patterns & Guardrails → Reference Architecture.
- **Platform Architects:** Reference Architecture → Domains → Deep Dive → Platform Matrix → Competency Model.
- **Industry / Pre-Sales:** Industry Use Cases → Reference Architecture → RFP.
- **Agentic System Builders:** Agent Roster → Reference Architecture (Domains) → Phases.

---

## Maintenance & Contributing

This is a **living reference** — treat it as versioned architecture content, not static docs.

- **Keep the index in sync.** When you add, rename, or remove a document, update the [Document Index](#document-index) and [Directory Structure](#directory-structure), and bump the document count badge.
- **Bump the version & date.** Update the metadata line at the top (`Version` / `Last updated`) on any material change. Use semantic-style increments: patch for typos/links, minor for new sections, major for structural reorganization.
- **Stay vendor-neutral in concepts, GCP-specific in implementation.** Patterns, principles, and governance should remain portable; service mappings name concrete GCP services.
- **Preserve the platform model.** New content should ladder up to the 7–10 platform model, the Enterprise Control Plane, and the maturity arc rather than introduce parallel taxonomies.
- **Cross-link generously.** Reference related documents with relative links so each doc stays navigable on its own.
- **One concern per document.** Keep strategy, methodology, and reference-architecture material in their respective groups.

### Change Log

| Version | Date       | Change                                                                 |
| ------- | ---------- | ---------------------------------------------------------------------- |
| 1.0     | 2026-06-16 | Initial README — index, quick start, directory tree, themes.           |
| 1.1     | 2026-06-16 | Added AGENTS.md (multi-agent roster) and cross-references.             |
| 1.2     | 2026-06-16 | Promoted README to repo root; links now resolve into `./docs`.         |
| 1.3     | 2026-06-16 | Added EA Framework Alignment (TOGAF/Zachman/DoDAF) doc.                 |
| 1.4     | 2026-06-16 | Added worked example walkthrough; Phase C agents complete (46 total).   |
| 1.5     | 2026-06-16 | Added MCP bindings, /modernize command, and Customer 360 walkthrough.   |
| 1.6     | 2026-06-16 | Added the browser-based Transformation Academy (6 modules) under `academy/`. |
| 1.7     | 2026-06-16 | Added `agents/` — 46 agent definitions copied and grouped by tier/capability. |
| 1.8     | 2026-06-17 | Consolidated to a single home: `agents/` is now canonical; `.claude/agents/` is a junction to it (no drift). Folded runtime control-flow/EA-alignment into `agents/README.md`. |
| 1.9     | 2026-06-17 | Made the flat `.claude/agents/` canonical (Claude Code native, git-portable); `agents/` is now a derived grouped view rebuilt by `agents/regenerate.ps1`. Replaced the junction with real files. |
| 1.10    | 2026-06-17 | Added the Multi-Cloud Plan of Action (AWS · Azure · GCP) — strategy + roadmap to take the KB and agents tri-cloud. |
| 1.11    | 2026-06-17 | M0 deliverables: Service Equivalence Map, ADR-051/052 (Multi-Cloud domain), and the `cloud-router` agent (roster now 47). |
| 1.12    | 2026-06-17 | Added the Transformation Program Planner app (`app/`) — query → Phase 0–9 program with agents/gates + per-cloud (AWS · Azure · GCP · multi) portability validation. |

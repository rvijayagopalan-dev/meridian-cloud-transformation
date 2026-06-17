# Common Architecture Decision Records (ADRs)

## Enterprise Application Modernization, Cloud, Data, AI & Platform Engineering

An **ADR (Architecture Decision Record)** captures a significant architectural decision, its context, alternatives, rationale, consequences, risks, and governance approvals.

---

# ADR Meta Model

| Section       | Description                      |
| ------------- | -------------------------------- |
| ADR ID        | Unique Identifier                |
| Title         | Decision Name                    |
| Status        | Proposed / Approved / Superseded |
| Context       | Business & Technical Context     |
| Decision      | Chosen Approach                  |
| Alternatives  | Other Options Considered         |
| Consequences  | Positive & Negative Impacts      |
| Risks         | Known Risks                      |
| Controls      | Mitigations                      |
| Owner         | Decision Authority               |
| Approval Date | Governance Record                |

---

# DOMAIN 1: APPLICATION MODERNIZATION

---

## ADR-001: Modernization Strategy Selection

### Decision

Choose between:

* Retain
* Retire
* Rehost
* Replatform
* Refactor
* Rebuild
* Replace

### Example

```text
Loan Origination Platform

Decision:
Replatform to GKE
```

### Key Drivers

* Cost
* Complexity
* Time-to-market

---

## ADR-002: Monolith vs Microservices

### Decision

```text
Option A: Modular Monolith
Option B: Microservices
```

### Typical Outcome

| Scenario         | Decision         |
| ---------------- | ---------------- |
| Small Team       | Modular Monolith |
| Large Enterprise | Microservices    |

---

## ADR-003: API-First Architecture

### Decision

All new services exposed via APIs.

---

## ADR-004: Event-Driven Architecture Adoption

### Decision

Use Pub/Sub instead of point-to-point integrations.

---

# DOMAIN 2: CLOUD PLATFORM

---

## ADR-005: Cloud Provider Selection

### Options

* AWS
* Azure
* GCP
* Multi-Cloud

### Decision Factors

* Skills
* Cost
* Strategic Alignment

---

## ADR-006: Landing Zone Strategy

### Decision

```text
Shared Services
Production
Non-Production
Security
Data
AI
```

---

## ADR-007: Multi-Account / Multi-Project Strategy

### Decision

Separate environments by project.

---

## ADR-008: Shared VPC Strategy

### Decision

Centralized networking.

---

## ADR-009: Hybrid Connectivity Strategy

### Decision

```text
VPN
vs
Interconnect
```

---

# DOMAIN 3: COMPUTE PLATFORM

---

## ADR-010: Compute Platform Selection

### Decision Matrix

| Workload            | Platform       |
| ------------------- | -------------- |
| APIs                | Cloud Run      |
| Enterprise Services | GKE            |
| Legacy Apps         | Compute Engine |

---

## ADR-011: Kubernetes Adoption

### Decision

Use GKE as enterprise container platform.

---

## ADR-012: Multi-Cluster Strategy

### Decision

```text
Dev
QA
Prod-East
Prod-West
AI
```

---

## ADR-013: Service Mesh Adoption

### Decision

Adopt Istio.

---

## ADR-014: GitOps Strategy

### Decision

Adopt Argo CD.

---

# DOMAIN 4: SECURITY PLATFORM

---

## ADR-015: Identity Strategy

### Decision

Enterprise SSO integration.

---

## ADR-016: IAM Model

### Decision

Role-Based Access Control.

---

## ADR-017: Secrets Management

### Decision

Use Secret Manager.

---

## ADR-018: Encryption Strategy

### Decision

Customer Managed Encryption Keys (CMEK).

---

## ADR-019: Zero Trust Architecture

### Decision

Never trust network location.

---

## ADR-020: Policy-as-Code

### Decision

Use Open Policy Agent and Gatekeeper.

---

# DOMAIN 5: DATA PLATFORM

---

## ADR-021: Lakehouse Strategy

### Decision

```text
Cloud Storage
+
BigQuery
```

---

## ADR-022: Streaming Platform

### Decision

Use Pub/Sub.

---

## ADR-023: ETL Framework

### Decision

Use Dataflow.

---

## ADR-024: Data Governance Platform

### Decision

Use Dataplex.

---

## ADR-025: Data Mesh Adoption

### Decision

Centralized vs Federated ownership.

---

## ADR-026: Master Data Strategy

### Decision

Enterprise MDM approach.

---

# DOMAIN 6: INTEGRATION PLATFORM

---

## ADR-027: API Gateway Selection

### Decision

Use Apigee.

---

## ADR-028: Synchronous vs Asynchronous Integration

### Decision

Prefer Event-Driven.

---

## ADR-029: Canonical Data Model

### Decision

Enterprise canonical model adoption.

---

# DOMAIN 7: OBSERVABILITY

---

## ADR-030: Observability Platform

### Decision

Unified monitoring stack.

---

## ADR-031: Logging Strategy

### Decision

Centralized logging.

---

## ADR-032: SRE Adoption

### Decision

Implement SLI/SLO/Error Budget model.

---

# DOMAIN 8: DEVSECOPS

---

## ADR-033: CI/CD Platform

### Decision

Enterprise standard pipeline.

---

## ADR-034: Infrastructure as Code

### Decision

Use Terraform.

---

## ADR-035: Artifact Management

### Decision

Central artifact repository.

---

## ADR-036: Release Strategy

### Decision

| Option     | Decision  |
| ---------- | --------- |
| Blue-Green | Preferred |
| Canary     | Preferred |
| Big Bang   | Avoid     |

---

# DOMAIN 9: FINOPS

---

## ADR-037: Cost Allocation Strategy

### Decision

```text
Project
 ↓
Cluster
 ↓
Namespace
 ↓
Application
```

---

## ADR-038: Chargeback Model

### Decision

Showback vs Chargeback.

---

## ADR-039: Resource Tagging Standard

### Decision

Mandatory labels.

---

## ADR-040: Capacity Planning Strategy

### Decision

Rightsizing and commitments.

---

# DOMAIN 10: AI PLATFORM

---

## ADR-041: Foundation Model Strategy

### Decision

Use Gemini as enterprise default.

---

## ADR-042: RAG Strategy

### Decision

All enterprise GenAI solutions use RAG.

---

## ADR-043: Vector Database Selection

### Decision

Vertex Vector Search vs external vector store.

---

## ADR-044: AI Gateway Strategy

### Decision

Centralized model access layer.

---

## ADR-045: Prompt Governance

### Decision

Prompt logging and auditing.

---

## ADR-046: Agent Architecture

### Decision

Agent Mesh vs standalone agents.

---

## ADR-047: AI Human-in-the-Loop

### Decision

Mandatory approval for critical workflows.

---

# DOMAIN 11: GOVERNANCE

---

## ADR-048: Architecture Governance Model

### Decision

Architecture Review Board (ARB).

---

## ADR-049: Exception Management

### Decision

Time-bound waivers.

---

## ADR-050: Reference Architecture Compliance

### Decision

All solutions align to enterprise standards.

---

# DOMAIN 12: MULTI-CLOUD

---

## ADR-051: Cloud Selection & Workload Placement

### Status

Proposed

### Context

The estate spans more than one hyperscaler (AWS, Azure, GCP) through M&A, data-residency, best-of-breed services, and resilience requirements. Without an explicit rule, workloads land on whichever cloud was provisioned first, producing accidental sprawl, duplicated guardrails, and unallocatable cost.

### Decision

Adopt an **agnostic core + per-cloud tracks** model and place every workload via an explicit framework, not a default:

1. **Hard constraints** — residency/sovereignty, compliance certs, contractual/exit clauses, committed spend.
2. **Capability fit** — materially better managed service for the workload's core need.
3. **Data gravity** — co-locate with the data and chatty dependencies (egress dominates).
4. **Operational fit** — the owning team's lead cloud.
5. **Resilience** — provider isolation only when the SLO demands it.
6. **Cost** — modeled run cost incl. egress, not sticker compute price.

Each workload gets one **primary** cloud and a **portability tier** (T0 portable · T1 abstracted · T2 native). The decision is recorded as a placement record in the traceability graph.

### Alternatives

* **Single-cloud mandate** — simplest, but cannot satisfy residency / M&A / best-of-breed drivers.
* **Free-for-all multi-cloud** — maximum team autonomy; produces sprawl, inconsistent guardrails, cost blowout.
* **Full abstraction (lowest common denominator)** — maximum portability; discards each cloud's strengths and slows delivery.

### Consequences

* **(+)** Deliberate placement; consistent guardrails; allocatable cost; defensible exit posture.
* **(−)** Requires a maintained service-equivalence map, a CCoE, and the discipline to run the framework every time.

### Risks

Operational surface and run cost multiply; skills spread thin; egress cost blowout; guardrail drift across clouds.

### Controls

CCoE owns the model + framework; guardrail-parity matrix enforced as policy-as-code; FinOps normalized to FOCUS with mandatory tagging; the `cloud-router` agent applies the framework and the ARB ratifies.

### Owner

Cloud Center of Excellence / ARB

### Approval Date

_Pending ARB_

> Full rationale, service map, and roadmap: [Multi-Cloud Plan of Action](./multicloud_plan_of_action.md). Supersedes the single-cloud assumption in **ADR-005 (Cloud Strategy)** where workloads require AWS or Azure.

---

## ADR-052: Multi-Cloud Operating Model & Guardrail Parity

### Status

Proposed

### Decision

Run one operating model across all clouds: a single **CCoE** owning the agnostic capability model and guardrails; **one ARB** with cloud-specialist reviewers and a single decision log; **federated identity** through one IdP brokered into each cloud; **guardrail parity** (the same intent enforced natively per cloud — no public object storage by default, encryption at rest mandatory, no hardcoded secrets, least privilege, mandatory cost tags, IaC-only, centralized immutable logs); and one **control plane** for observability (OpenTelemetry), FinOps (FOCUS), and a workload-to-cloud CMDB.

### Alternatives

Per-cloud independent operating models (fast locally, divergent globally); central team owning all provisioning (bottleneck).

### Consequences

* **(+)** Consistent posture, comparable cost, one pane of glass.
* **(−)** Requires cross-cloud tooling and a funded CCoE; lead-cloud-per-team to avoid shallow skills.

### Owner

Cloud Center of Excellence

### Approval Date

_Pending ARB_

---

# Executive-Level ADRs (Most Frequently Reviewed)

These are the ADRs most commonly reviewed by CIOs, CTOs, Chief Architects, and ARBs:

| ADR     | Topic                   |
| ------- | ----------------------- |
| ADR-001 | Modernization Strategy  |
| ADR-005 | Cloud Strategy          |
| ADR-006 | Landing Zone            |
| ADR-010 | Compute Platform        |
| ADR-011 | Kubernetes Strategy     |
| ADR-019 | Zero Trust              |
| ADR-021 | Lakehouse Strategy      |
| ADR-025 | Data Mesh               |
| ADR-034 | Infrastructure as Code  |
| ADR-037 | Cost Allocation         |
| ADR-041 | AI Model Strategy       |
| ADR-042 | RAG Strategy            |
| ADR-046 | Agent Architecture      |
| ADR-048 | Architecture Governance |
| ADR-051 | Cloud Selection & Placement |

# Enterprise Architect Rule

A good modernization program typically produces:

* **50–100 ADRs** for a medium transformation
* **200–500 ADRs** for a large enterprise modernization
* **1000+ ADRs** across multi-year platform, data, cloud, AI, and governance programs

The most valuable ADRs are not technology choices; they are the strategic decisions that affect **business value, operating model, security posture, platform standardization, data governance, AI governance, and long-term enterprise agility**.

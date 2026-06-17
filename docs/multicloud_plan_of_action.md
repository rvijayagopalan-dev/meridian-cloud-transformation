# Multi-Cloud Plan of Action — AWS · Azure · GCP

> **Version:** 1.0 · **Last updated:** 2026-06-17 · **Status:** Proposed (pending ARB)
> **Scope:** Evolve this transformation knowledge base and its 46-agent system from a GCP-centric program into a **cloud-agnostic core with AWS, Azure, and GCP implementation tracks** — and give the enterprise a strategy and operating model for running across all three.

This document is both a **strategy** (why, placement, governance, FinOps, portability) and a **repo-evolution plan** (what changes in the docs, reference architectures, and agents, in what order).

---

## 1. Executive summary

The current knowledge base assumes a single cloud (GCP). Real enterprises run **two or three** hyperscalers — through acquisition, regulatory data-residency, best-of-breed services, resilience requirements, and negotiating leverage. This plan makes multi-cloud a **deliberate capability**, not accidental sprawl.

The strategy is **"agnostic core, opinionated edges"**:

- **One cloud-agnostic capability model** (compute, data, identity, networking, AI, observability, FinOps) is the contract.
- **Three thin implementation tracks** map each capability to native AWS / Azure / GCP services.
- **One control plane, one operating model, one set of guardrails** spans all three.
- **Workload placement is a decision, not a default** — driven by an explicit framework, not by whoever provisioned first.

> **Guiding principle:** *Portable where it pays, native where it matters.* Avoid lowest-common-denominator architectures that throw away each cloud's strengths; avoid deep lock-in for commodity capabilities.

---

## 2. Drivers and anti-drivers

| Pursue multi-cloud when… | Do **not** go multi-cloud just because… |
| --- | --- |
| Data residency / sovereignty forces a region only one cloud serves well | "Avoiding lock-in" with no concrete exit scenario |
| Resilience target requires provider-level failure isolation | A single team wants a different tool |
| A best-of-breed service is materially better (e.g., a specific AI, data, or analytics capability) | It sounds modern — it doubles operational surface |
| M&A brought an estate on another cloud | You haven't mastered one cloud yet |
| Procurement leverage / committed-spend negotiation | You expect cost savings — multi-cloud usually **raises** run cost |

> **Maturity gate:** Do not start a second cloud until the first has a working landing zone, guardrails, FinOps, and a day-2 operating model. Multi-cloud multiplies whatever discipline (or chaos) you already have.

---

## 3. Current state (GCP-only) — what is cloud-specific today

| Artifact | GCP coupling | Action |
| --- | --- | --- |
| `ea_gcp_reference_architecture.md` (10 layers) | Layer names generic; service choices GCP | Promote to an **abstract capability model**; move GCP services into a track |
| `ea_gcp_reference_architecture_domains.md` (7 platforms) | GKE, Shared VPC, BigQuery, Vertex AI, Dataplex | Re-cast as capability domains + per-cloud service rows |
| `ea_gcp_platform_architecture_matrix.md` | Per-platform GCP capability matrix | Extend matrix with AWS / Azure columns |
| `ea_adrs.md` (50 ADRs) | Several assume GCP (lakehouse, compute, network) | Mark cloud-specific ADRs; add a **cloud-selection ADR** |
| Platform-build agents (7) | `compute-gke`, GCP-only IaC | Split into **cloud-agnostic intent + per-cloud builders** |
| `landing-zone-network` agent | GCP org/folder/Shared VPC | Generalize to a landing-zone intent + 3 implementations |
| `.mcp.json` | `gcp`, `bigquery-finops` servers | Add `aws`, `azure` (and cost equivalents) servers |
| `model-router` / `ai-platform` | Vertex AI / Gemini | Add Bedrock + Azure OpenAI/Foundry routing |

Everything in **Tier 1 enablement** (planner, critic, memory, RAG, registry, guardrail, HITL, observability) and most of **strategy/discovery/governance** is already cloud-neutral — those do not change.

---

## 4. Target architecture — agnostic core + three tracks

```text
                 ┌─────────────────────────────────────────────┐
                 │     CLOUD-AGNOSTIC CAPABILITY MODEL          │
                 │  (the contract every workload designs to)    │
                 │  Compute · Containers · Serverless · Data    │
                 │  Analytics · AI/ML · Network · Identity      │
                 │  Security · Observability · FinOps · Integ.  │
                 └───────────────┬─────────────────────────────┘
                                 │  realized by ↓ (one track per cloud)
        ┌────────────────────────┼────────────────────────┐
        ▼                        ▼                         ▼
   ┌──────────┐            ┌──────────┐              ┌──────────┐
   │   AWS    │            │  Azure   │              │   GCP    │
   │  track   │            │  track   │              │  track   │
   └──────────┘            └──────────┘              └──────────┘
        └────────────────────────┼────────────────────────┘
                                 ▼
        ┌─────────────────────────────────────────────┐
        │  ENTERPRISE CONTROL PLANE (spans all clouds)  │
        │  identity federation · policy-as-code · CMDB  │
        │  unified observability · FinOps · ARB/gov     │
        └─────────────────────────────────────────────┘
```

**Portability tiers** (decide per capability, not globally):

| Tier | Approach | Use for |
| --- | --- | --- |
| **T0 Portable** | Kubernetes + OCI containers, Terraform, OpenTelemetry, open table formats (Iceberg/Delta), Postgres-compatible | Custom apps, anything you may move |
| **T1 Abstracted** | Capability behind an internal interface; per-cloud adapter | Messaging, object storage, secrets, queues |
| **T2 Native** | Use the best native service directly; accept lock-in | Managed AI, serverless data warehouse, analytics |

---

## 5. Service-equivalence map

The Rosetta Stone for the three ecosystems. Used by architects for design and by the `cloud-router` agent for placement.

### Compute & containers
| Capability | AWS | Azure | GCP |
| --- | --- | --- | --- |
| VMs | EC2 | Virtual Machines | Compute Engine |
| Managed Kubernetes | EKS | AKS | GKE |
| Serverless containers | ECS Fargate / App Runner | Container Apps | Cloud Run |
| FaaS | Lambda | Functions | Cloud Functions |
| PaaS app hosting | Elastic Beanstalk | App Service | App Engine |
| Service mesh | App Mesh / Istio | Istio (AKS) / OSM | Anthos Service Mesh / Istio |

### Storage & data
| Capability | AWS | Azure | GCP |
| --- | --- | --- | --- |
| Object storage | S3 | Blob Storage | Cloud Storage |
| Block | EBS | Managed Disks | Persistent Disk |
| File | EFS / FSx | Files / NetApp | Filestore |
| Relational (managed) | RDS / Aurora | Azure SQL / DB for PostgreSQL | Cloud SQL / AlloyDB |
| Distributed SQL | Aurora / DynamoDB | Cosmos DB | Spanner |
| NoSQL / KV | DynamoDB | Cosmos DB | Firestore / Bigtable |
| Data warehouse | Redshift | Synapse / Fabric | BigQuery |
| Lakehouse / catalog | Lake Formation + Glue | Fabric / Purview | BigLake + Dataplex |
| Streaming | Kinesis / MSK | Event Hubs | Pub/Sub |
| Batch ETL | Glue / EMR | Data Factory / Databricks | Dataflow / Dataproc |

### AI / ML
| Capability | AWS | Azure | GCP |
| --- | --- | --- | --- |
| ML platform | SageMaker | Azure ML | Vertex AI |
| Foundation-model API | Bedrock | Azure OpenAI / AI Foundry | Vertex (Gemini) |
| Vector search | OpenSearch / Aurora pgvector | AI Search | Vertex Vector Search / AlloyDB |
| Doc AI / OCR | Textract | Document Intelligence | Document AI |

> **Claude availability:** Anthropic Claude runs first-party (Claude API / Claude Platform on AWS), and via **Amazon Bedrock**, **Google Vertex AI**, and **Microsoft Foundry** — so the agent system's own LLM layer is portable across all three. Note Managed Agents and Anthropic server-side tools are first-party / Claude-Platform-on-AWS only; on Bedrock/Vertex/Foundry use Claude API + tool use.

### Networking & edge
| Capability | AWS | Azure | GCP |
| --- | --- | --- | --- |
| Virtual network | VPC | VNet | VPC |
| Hub topology | Transit Gateway | Virtual WAN | Network Connectivity Center |
| Private service access | PrivateLink | Private Link | Private Service Connect |
| Global LB / CDN | CloudFront / ALB | Front Door / App Gateway | Cloud Load Balancing / CDN |
| DNS | Route 53 | Azure DNS | Cloud DNS |
| WAF / DDoS | WAF / Shield | WAF / DDoS Protection | Cloud Armor |
| Hybrid link | Direct Connect | ExpressRoute | Cloud Interconnect |

### Identity, security, governance
| Capability | AWS | Azure | GCP |
| --- | --- | --- | --- |
| IAM | IAM / IAM Identity Center | Entra ID + RBAC | Cloud IAM |
| Workload identity | IAM Roles / IRSA | Managed Identities / Workload ID | Workload Identity |
| Secrets | Secrets Manager | Key Vault | Secret Manager |
| Key management | KMS / CloudHSM | Key Vault / Managed HSM | Cloud KMS / HSM |
| Org guardrails | Organizations + SCPs / Control Tower | Management Groups + Azure Policy | Org Policy + folders |
| Posture / CSPM | Security Hub / GuardDuty | Defender for Cloud | Security Command Center |
| Policy-as-code | SCPs + OPA/Cedar | Azure Policy + OPA | Org Policy + OPA/Gatekeeper |

### Platform engineering, IaC & ops
| Capability | AWS | Azure | GCP | Portable choice |
| --- | --- | --- | --- | --- |
| IaC | CloudFormation/CDK | Bicep/ARM | Deployment Manager | **Terraform / OpenTofu** |
| CI/CD | CodePipeline | Azure DevOps / GitHub | Cloud Build | **GitHub Actions / GitLab + ArgoCD** |
| Observability | CloudWatch / X-Ray | Monitor / App Insights | Cloud Operations | **OpenTelemetry + Grafana/Datadog** |
| Cost / FinOps | Cost Explorer / CUR | Cost Management | Billing / BigQuery export | **FOCUS spec + one aggregator** |
| Landing zone | Control Tower / LZA | Azure Landing Zones (CAF) | Cloud Foundation Fabric | Internal LZ module set |

---

## 6. Workload placement decision framework

Run every in-scope workload (or new initiative) through this. Owned by the **`cloud-router`** agent and ratified by the ARB.

1. **Constraints first (hard filters)** — data residency/sovereignty, compliance certifications, contractual/exit clauses, existing committed spend.
2. **Capability fit** — does one cloud have a materially better managed service for the workload's core need?
3. **Gravity** — where do this workload's data and chatty dependencies already live? (egress and latency dominate cost/perf.)
4. **Operational fit** — which cloud does the owning team already run well?
5. **Resilience** — does the SLO require provider isolation (active/active across clouds) or is in-region multi-AZ enough? (Most don't need cross-cloud HA — it's expensive.)
6. **Cost** — model run cost incl. **egress**, not sticker compute price.

Output: a **placement record** (chosen cloud, tier T0/T1/T2, rationale, rejected alternatives) persisted to the traceability graph — exactly the ADR/lineage pattern already in the repo.

> **Default:** one **primary** cloud per workload. Cross-cloud *within a single app* is the exception (justified by resilience or a unique service), never the default.

---

## 7. Per-cloud landing zones & guardrails

A workload cannot land until its cloud's landing zone exists. Each track delivers the same **eight capabilities**, implemented natively:

| LZ capability | AWS | Azure | GCP |
| --- | --- | --- | --- |
| Org hierarchy | Organizations / OUs (Control Tower) | Management Groups (CAF) | Org + folders |
| Account/subscription/project vending | Account Factory | Subscription vending | Project factory |
| Network baseline | Transit Gateway hub | Virtual WAN hub | Shared VPC + NCC |
| Identity baseline | IAM Identity Center + federation | Entra ID + PIM | Cloud Identity + Workload ID |
| Guardrails | SCPs + Config | Azure Policy | Org Policy |
| Security baseline | Security Hub / GuardDuty | Defender for Cloud | SCC |
| Logging baseline | CloudTrail → central | Diagnostic settings → LA | Cloud Logging sinks |
| FinOps baseline | CUR + tags/budgets | Cost Mgmt + tags | Billing export + labels |

**Cross-cloud guardrail parity** (the same intent enforced three ways): no public object storage by default · encryption at rest mandatory (CMEK/CMK) · no hardcoded secrets · least-privilege IAM · mandatory cost-allocation tags/labels · IaC-only changes · centralized, immutable logs.

---

## 8. Operating model & governance

- **Cloud Center of Excellence (CCoE)** owns the agnostic capability model, the guardrail set, and the placement framework — one body, all three clouds.
- **One ARB** with cloud-specialist reviewers; a single decision log; cloud-specific addenda where needed.
- **Federated identity** as the backbone — one IdP, brokered into each cloud (Entra ID and/or Okta are common brokers; each cloud federates to it).
- **Skills** — name a **lead cloud** per team to avoid shallow expertise spread across three; rotate/upskill deliberately.
- **Unified control plane** — one CMDB/registry of workloads-to-cloud, one observability pane (OTel), one FinOps aggregator (FOCUS).

---

## 9. Agent system & knowledge-base impact

### 9.1 New agents
| Agent | Tier / group | Role |
| --- | --- | --- |
| `cloud-router` | enablement / mesh-routing | Applies the §6 placement framework; emits a placement record. Distinct from `model-router` (which picks LLMs). |
| `landing-zone-aws` · `landing-zone-azure` · `landing-zone-gcp` | domain / platform-build | Per-cloud landing-zone builders (the eight §7 capabilities), behind the generalized intent. |
| `finops-multicloud` *(or extend `finops`)* | domain / operations | Normalizes AWS/Azure/GCP cost to the FOCUS spec; cross-cloud showback. |

### 9.2 Agents that change
| Agent(s) | Change |
| --- | --- |
| `landing-zone-network` | Generalize to **landing-zone intent**; delegate to the three per-cloud builders. |
| `compute-gke` | Rename/generalize to **`compute-containers`** with EKS/AKS/GKE adapters (Kubernetes-portable core). |
| `security-zero-trust`, `data-platform`, `integration`, `ai-platform`, `developer-platform` | Add AWS/Azure service adapters; keep the agnostic intent + JSON contract identical. |
| `ai-platform`, `model-router` | Route to Bedrock / Azure OpenAI / Vertex in addition to first-party Claude. |
| `solution-architecture`, `enterprise-architecture` | Consume the service-equivalence map + placement output; cite the chosen cloud. |
| `adr-authoring` | Add a **cloud-selection ADR** template. |
| `finops`, `observability-sre`, `compliance` | Become cloud-aware (per-cloud data sources, unified output). |

### 9.3 Docs that change / get created
| Doc | Action |
| --- | --- |
| **`multicloud_service_equivalence.md`** | New — the full §5 map as a living reference (single source for agents). |
| **`ea_reference_architecture.md`** | New — promote the 10-layer model to a cloud-agnostic capability model. |
| `ea_gcp_reference_architecture*.md` | Re-scope as the **GCP track**; add sibling AWS/Azure track docs as built. |
| `ea_gcp_platform_architecture_matrix.md` | Add AWS + Azure columns. |
| `ea_adrs.md` | Tag cloud-specific ADRs; add cloud-selection ADR. |
| `.mcp.json` | Add `aws`, `azure` MCP servers + cost equivalents. |
| `AGENTS.md`, `agents/` + `.claude/agents/` | Add the new agents; rerun `agents/regenerate.ps1`. |

> **Design rule preserved:** agnostic **intent + JSON contract** stays identical across clouds; only the **adapter** that emits IaC differs. This keeps the orchestration, guardrail, and traceability layers untouched.

---

## 10. Phased roadmap

| Phase | Goal | Key outputs | Exit criteria |
| --- | --- | --- | --- |
| **M0 — Foundations** (wks 1–3) | Decide & document the agnostic model | Capability model, service-equivalence map, placement framework, cloud-selection ADR | ARB-approved model + framework |
| **M1 — Control plane** (wks 3–8) | One pane across clouds | Federated identity, OTel observability, FOCUS FinOps, workload CMDB, parity guardrails | Guardrails enforced on ≥1 cloud; unified dashboards live |
| **M2 — Second cloud LZ** (wks 6–14) | Stand up the next-priority cloud's landing zone | `landing-zone-<cloud>` builder + LZ live; `cloud-router` agent operational | LZ passes guardrail parity; a pilot workload lands |
| **M3 — Agent generalization** (parallel from M1) | Make builders cloud-aware | `compute-containers`, adapter updates, model-router multi-provider, regenerated agents | Same intent provisions on 2 clouds via adapters |
| **M4 — Pilot workloads** (wks 12–20) | Prove placement end-to-end | 1–2 workloads per non-primary cloud via the full agent chain | Strategy→scorecard trace on a non-GCP cloud |
| **M5 — Scale & optimize** (ongoing) | Steady-state multi-cloud | Third cloud (if justified), cross-cloud FinOps optimization, portability tests | FinOps unit economics tracked across clouds |

**Sequencing rule:** strategy/foundations (M0–M1) before any second-cloud build; never run two new-cloud LZ builds concurrently with an immature CCoE.

---

## 11. RACI (summary)

| Activity | CCoE | ARB | Platform teams | Security | FinOps | Cloud-router agent |
| --- | --- | --- | --- | --- | --- | --- |
| Agnostic capability model | **A/R** | C | C | C | C | I |
| Service-equivalence map | **R** | C | C | I | I | **uses** |
| Placement decisions | C | **A** | R | C | C | **R** |
| Landing zones | C | C | **R** | **A** | C | I |
| Guardrail parity | C | A | R | **R** | I | I |
| Cross-cloud FinOps | C | I | I | I | **A/R** | I |

---

## 12. FinOps across three clouds

- **Normalize to FOCUS** (FinOps Open Cost & Usage Spec) so AWS CUR, Azure Cost Management, and GCP billing export are comparable in one model.
- **Tag/label parity** is mandatory and enforced at the landing-zone level — untagged spend is unallocatable spend.
- **Egress is the silent killer** — model and monitor cross-cloud and internet egress explicitly; it often dwarfs compute deltas.
- **Commitment management per cloud** (Savings Plans / Reserved Instances · Reservations / savings plans · CUDs) — don't strand commitments by moving workloads casually.
- **One showback/chargeback** view across clouds; unit-economics metric (cost per transaction/customer) independent of provider.

---

## 13. Portability & exit strategy

- **Document an exit per workload at design time** (which tier T0/T1/T2, estimated effort to move, data-egress cost). An untested exit plan is a wish.
- **Prefer portable substrates** for anything you might move: Kubernetes, Terraform/OpenTofu, OTel, Iceberg/Delta open table formats, Postgres-compatible engines.
- **Periodic portability drills** for T0 workloads (the only way exit claims stay true).
- **Avoid accidental lock-in** in commodity areas (queues, object storage, secrets) via the T1 adapter pattern; **accept deliberate lock-in** for T2 native services where the value is real.

---

## 14. Risks & mitigations

| Risk | Likelihood | Mitigation |
| --- | --- | --- |
| Operational surface & cost multiply | High | Agnostic core + automation; lead-cloud per team; FinOps from day one |
| Lowest-common-denominator architecture | Med | Portability **tiers** — native where it matters |
| Shallow, spread-thin skills | High | CCoE + lead-cloud model; deliberate upskilling |
| Inconsistent guardrails across clouds | High | Guardrail-parity matrix + policy-as-code per cloud |
| Egress cost blowout | Med | Data-gravity placement rule; egress modeling/monitoring |
| Identity sprawl | Med | One IdP federated into all clouds |
| Agent divergence per cloud | Med | Identical intent + JSON contract; only adapters differ |

---

## 15. Decisions needed before M0 closes

1. **Primary cloud** (likely GCP, given current estate) and the **priority order** for clouds 2 and 3.
2. **Identity broker** (Entra ID, Okta, or other) for federation.
3. **Portable substrate commitments** (Terraform vs OpenTofu; observability backend; table format).
4. **FinOps aggregator** (build on FOCUS vs a platform like CloudHealth/Cloudability/native).
5. **How far to generalize the agents now** vs after the second cloud has a real workload (recommend: build `cloud-router` + generalize `landing-zone` and `compute` in M1–M3; defer the rest until a workload demands it).

---

## 16. Success metrics

| Metric | Target |
| --- | --- |
| Guardrail parity across active clouds | 100% of the parity set |
| Workloads with a recorded placement decision | 100% of in-scope |
| Unallocatable (untagged) spend | < 2% |
| Time to vend a compliant account/subscription/project | < 1 day (any cloud) |
| Workloads with a documented (and, for T0, tested) exit plan | 100% T0/T1 |
| Same intent provisions on N clouds via adapters | ≥ 2 by M4, 3 by M5 |

---

### Related
- Agnostic source model: [`ea_gcp_reference_architecture.md`](./ea_gcp_reference_architecture.md) (to be promoted) · platforms: [`ea_gcp_reference_architecture_domains.md`](./ea_gcp_reference_architecture_domains.md)
- Agent roster: [`AGENTS.md`](./AGENTS.md) · definitions: [`../agents/README.md`](../agents/README.md)
- Decisions: [`ea_adrs.md`](./ea_adrs.md) · guardrails: [`ea_patterns_guardrails_grc.md`](./ea_patterns_guardrails_grc.md) · value: [`ea_okrs_kpis_metrics.md`](./ea_okrs_kpis_metrics.md)

# Worked Example — Modernizing the Loan Origination Platform

> **Version:** 1.0 &nbsp;·&nbsp; **Last updated:** 2026-06-16 &nbsp;·&nbsp; **Status:** Living reference

A concrete end-to-end trace of the [agent roster](../.claude/agents/README.md) handling one initiative: *"Modernize the Loan Origination platform to reduce time-to-market and technical debt."* Each step shows the invoked agent and a representative input → output (matching the agent's declared JSON contract), the gates that fire, and the lineage that accumulates in `traceability`.

This is illustrative — values are sample data, not a live run — but every message conforms to the agents' actual output schemas.

---

## Goal in

```
User → transformation-orchestrator:
"Modernize the Loan Origination platform — cut time-to-market, reduce technical debt."
```

The orchestrator recalls prior context (`memory`), pulls enterprise context (`knowledge-rag`), and asks `planner` for a plan.

---

## Step 0 — Plan (planner)

```json
{ "goal":"Modernize Loan Origination",
  "open_questions":[],
  "tasks":[
    {"id":"T1","owner_agent":"strategy-business-case","depends_on":[]},
    {"id":"T2","owner_agent":"business-architecture","depends_on":["T1"]},
    {"id":"T3","owner_agent":"requirements-management","depends_on":["T1"]},
    {"id":"T4","owner_agent":"discovery","depends_on":[]},
    {"id":"T5","owner_agent":"business-criticality","depends_on":["T4"]},
    {"id":"T6","owner_agent":"technical-debt","depends_on":["T4"]},
    {"id":"T7","owner_agent":"cloud-readiness","depends_on":["T4"]},
    {"id":"T8","owner_agent":"ai-readiness","depends_on":["T4"]},
    {"id":"T9","owner_agent":"rationalization-8r","depends_on":["T5","T6","T7","T8"]},
    {"id":"T10","owner_agent":"solution-architecture","depends_on":["T9","T3"]},
    {"id":"T11","owner_agent":"governance-arb","depends_on":["T10"]},
    {"id":"T12","owner_agent":"migration-planning","depends_on":["T11"]},
    {"id":"T13","owner_agent":"compute-gke","depends_on":["T11"]},
    {"id":"T14","owner_agent":"migration-factory","depends_on":["T12","T13"]},
    {"id":"T15","owner_agent":"validation-cutover","depends_on":["T14"]},
    {"id":"T16","owner_agent":"okr-scorecard","depends_on":["T15"]}],
  "critical_path":["T4","T5","T9","T10","T11","T12","T14","T15","T16"] }
```

T4 (discovery) and T1 (strategy) run in parallel; the four assessments fan out from T4.

---

## Step 1 — Strategy head (strategy-business-case)

```json
{ "strategic_objectives":[
   {"id":"obj:ttm","type":"business","statement":"Reduce loan time-to-market 40%","kpi":"time-to-market","owner":"CLO"},
   {"id":"obj:debt","type":"technology","statement":"Cut Lending technical debt 50%","kpi":"tech-debt-index","owner":"CTO"}],
  "business_case":{"roi":"31%","tco_reduction":"22%","payback_months":16},
  "investment_model":"product-funded" }
```
→ `traceability` records `Strategy`/`Objective` nodes `obj:ttm`, `obj:debt`.

## Step 2 — Capabilities + requirements (business-architecture, requirements-management)

```json
// business-architecture
{ "capabilities":[{"id":"cap:loan-origination","objectives":["obj:ttm"],"apps":["app:loan-origination"],"heat":"high"}] }
```
```json
// requirements-management
{ "requirements":[
   {"id":"req:001","type":"non-functional","statement":"99.95% availability","priority":"Must","objective":"obj:ttm","acceptance":"SLO met 30d"},
   {"id":"req:002","type":"functional","statement":"Self-service rate decisioning API","priority":"Must","objective":"obj:ttm"}],
  "gaps":[] }
```

---

## Step 3 — Discovery + assessments (parallel)

```json
// discovery
{ "applications":[{"name":"Loan Origination","owner":"Lending","technology":"Java 8","database":"Oracle","deps":["Identity","Fraud"],"confidence":"high"}],
  "dependency_graph":{"nodes":["app:loan-origination","app:identity","app:fraud"],"edges":[["loan→identity"],["loan→fraud"]]} }
```

| Agent | Output (key fields) |
|---|---|
| business-criticality | `tier: Tier 1`, weighted `4.6` |
| technical-debt | `index: 67`, band `high` — Java 8 EOL, 3 CVEs |
| cloud-readiness | `score: 0.6` — blockers: Oracle→Cloud SQL, container refactor |
| ai-readiness | `0.64` band medium — missing metadata catalog |

→ each writes its score as an attribute on `app:loan-origination` via `traceability`.

---

## Step 4 — Rationalization (rationalization-8r)

Consumes the four assessments:

```json
{ "recommendations":[
  {"app":"Loan Origination","strategy":"Replatform","drivers":["TTM","cost","Tier-1 risk"],
   "rejected":["Rebuild: too slow for TTM","Rehost: preserves debt"],
   "wave":"Wave 2","confidence":"high"}],
  "anti_pattern_flags":[] }
```
*(If cost-vs-agility had conflicted, `consensus` would arbitrate using `obj:ttm` priority.)*

---

## Step 5 — Architecture + ADRs (solution-architecture → critic-evaluator)

```json
// solution-architecture
{ "target_architecture":{"layers":[
    {"layer":"Compute","service":"GKE","rationale":"Tier-1 microservices"},
    {"layer":"Data","service":"Cloud SQL + BigQuery","rationale":"Oracle migration + analytics"},
    {"layer":"Integration","service":"Apigee","rationale":"rate-decisioning API"}],
   "pattern":"Strangler Fig"},
  "draft_adrs":[{"title":"Compute Platform Selection","decision":"GKE","alternatives":["Cloud Run"],"consequences":"...","risks":"..."}],
  "cross_cutting":{"security":"Workload Identity + CMEK","observability":"SLO dashboards","finops":"team+app labels"} }
```
`critic-evaluator` → `verdict: accept` (security, FinOps, observability all present; grounded in ADR-010/011). `adr-authoring` formalizes `ADR-051`.

---

## Step 6 — Governance gate (governance-arb + council)

```json
// governance-arb
{ "decision":"approved",
  "checklist":[{"item":"Security: Zero Trust","status":"pass"},{"item":"Data: migration strategy","status":"pass"},
               {"item":"FinOps: cost model","status":"pass"}],
  "required_remediation":[] }
```
Data migration (Oracle→Cloud SQL, contains PII) → routed to `governance-council` **data board** → `approved` with CMEK compensating control. Decision recorded to `traceability`.

---

## Step 7 — Migration plan (migration-planning)

```json
{ "waves":[{"wave":"Wave 2","apps":["Loan Origination"],"depends_on":["Identity","Fraud migrated"],"exit_criteria":["SLO 99.95%","0 high CVEs"]}],
  "runbooks":[{"app":"Loan Origination","steps":["containerize","migrate Oracle→Cloud SQL","deploy to GKE","shift traffic"],"window":"6h"}],
  "rollback":{"triggers":["error rate >2%","data reconciliation fail"],"steps":["revert traffic","restore DB snapshot"]} }
```

---

## Step 8 — Build the platform (compute-gke) — *gated*

```json
{ "change":"create","scope":"gke-fleet + istio",
  "plan":{"clusters":1,"add":15,"destroy":0},
  "verification":"pass",                       // verifier ran terraform plan/validate
  "gate":{"guardrail":"allow","approval":"granted"},  // policy-guardrail → human-in-the-loop
  "status":"applied","resources":["gke://prod-east/lending"] }
```
Every model call went through `model-router`; spans/cost emitted to `agent-observability` and `finops`.

---

## Step 9 — Execute migration (migration-factory) — *gated*

```json
{ "wave":"Wave 2","app":"Loan Origination","status":"cutover",
  "steps_completed":["containerize","db-migrate","deploy","traffic-shift"],
  "verification":"pass","evidence":["smoke tests green","data reconciled"] }
```
Production change → `policy-guardrail allow` + `human-in-the-loop` approval obtained before cutover; rollback plan in hand.

---

## Step 10 — Go/no-go (validation-cutover)

```json
{ "app":"Loan Origination",
  "validation":[{"area":"performance","result":"pass","evidence":"p95 310ms @ 2x"},
                {"area":"security","result":"pass","evidence":"0 high findings"},
                {"area":"DR","result":"pass","evidence":"failover tested"}],
  "exit_criteria":{"business_signoff":true,"performance":true,"security":true,"ops_ready":true},
  "decision":"go" }
```

---

## Step 11 — Close the loop (okr-scorecard)

```json
{ "objective_realization":[
   {"objective":"obj:ttm","target_benefit":"-40% TTM","realized":"-37%","status":"on-track"},
   {"objective":"obj:debt","target_benefit":"-50% debt","realized":"-44%","status":"on-track"}],
  "scorecard":[{"domain":"Application Modernization","kpi":"% portfolio modernized","actual":"+1 Tier-1","status":"on-track"}] }
```
KPIs trace back through `traceability` to the original objectives → executives see realized value. **Loop closed.**

---

## What the trace demonstrates

| Concern | How it shows up |
|---|---|
| **Executive→Execution thread** | `obj:ttm` (Step 1) → drives architecture (Step 5) → realized KPI (Step 11) |
| **Enablement plumbing** | planner, memory, knowledge-rag, model-router, agent-observability used throughout |
| **Gates** | every production change passed `verifier` + `policy-guardrail` + `human-in-the-loop` / `governance-council` |
| **Quality** | `critic-evaluator` accepted the architecture; `consensus` stands by for conflicts |
| **Traceability** | every step emitted nodes/edges, so impact and lineage are queryable end to end |

See [AGENTS.md](./AGENTS.md) · [agent definitions](../.claude/agents/README.md) · [EA Framework Alignment](./ea_framework_alignment.md).

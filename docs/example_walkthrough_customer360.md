# Worked Example — Customer 360 + RAG Knowledge Assistant

> **Version:** 1.0 &nbsp;·&nbsp; **Last updated:** 2026-06-16 &nbsp;·&nbsp; **Status:** Living reference

A second end-to-end trace, chosen to exercise the **data and AI** path that the [Loan Origination walkthrough](./example_walkthrough.md) only touched lightly: *"Build a Customer 360 platform and a RAG knowledge assistant so support agents get unified customer context and grounded answers."*

This stresses [data-architecture](../.claude/agents/data-architecture.md) → [data-platform](../.claude/agents/data-platform.md) → [ai-platform](../.claude/agents/ai-platform.md), with [ai-governance](../.claude/agents/ai-governance.md) gating the AI layer. Values are illustrative; messages match each agent's JSON contract.

---

## Goal in

```
User → transformation-orchestrator:
"Build Customer 360 + a RAG knowledge assistant for support — unified customer context, grounded answers."
```

---

## Step 1 — Strategy + capabilities

```json
// strategy-business-case
{ "strategic_objectives":[
   {"id":"obj:cx","type":"business","statement":"Cut support handle time 30%","kpi":"avg-handle-time","owner":"VP Support"},
   {"id":"obj:ai","type":"business","statement":"80% of answers grounded & cited","kpi":"rag-accuracy","owner":"CDO"}] }
```
```json
// business-architecture
{ "capabilities":[
   {"id":"cap:cust360","name":"Customer Insight","objectives":["obj:cx"],"apps":["app:crm","app:support","app:billing"]},
   {"id":"cap:knowledge","name":"Enterprise Knowledge Access","objectives":["obj:ai"]}] }
```

## Step 2 — Discovery + AI readiness

```json
// discovery
{ "applications":[
   {"name":"CRM","database":"Salesforce","confidence":"high"},
   {"name":"Support","database":"Zendesk"},
   {"name":"Billing","database":"Oracle"}],
  "dependency_graph":{"nodes":["app:crm","app:support","app:billing"],"edges":[]} }
```
```json
// ai-readiness
{ "assessments":[
   {"app":"Support","scores":{"data_quality":3,"api":4,"metadata":2,"security":4,"governance":3},
    "ai_readiness":0.62,"band":"medium","missing_enablers":["metadata catalog","PII classification"]}] }
```

## Step 3 — Information architecture (data-architecture)

The pivotal step this scenario adds:

```json
{ "data_domains":[
   {"domain":"Customer","owner":"Customer Team","products":["customer-360"]},
   {"domain":"Knowledge","owner":"Support Enablement","products":["kb-corpus"]}],
  "data_products":[
   {"name":"customer-360","classification":"PII","schema_ref":"canonical/customer@2",
    "lineage":["sfdc→bq","zendesk→bq","oracle→bq"],"consumers":["support-ui","rag-assistant"]},
   {"name":"kb-corpus","classification":"internal","schema_ref":"canonical/document@1","consumers":["rag-assistant"]}],
  "mdm_strategy":"golden customer record keyed on MDM customer_id",
  "violations":[] }
```
→ schema validated by [ontology](../.claude/agents/ontology.md); domains/products + lineage emitted to [traceability](../.claude/agents/traceability.md).

## Step 4 — Architecture + governance

```json
// solution-architecture
{ "target_architecture":{"layers":[
    {"layer":"Data","service":"BigQuery + Dataplex","rationale":"Customer 360 lakehouse + governance"},
    {"layer":"Integration","service":"Pub/Sub + Dataflow","rationale":"CDC from CRM/Support/Billing"},
    {"layer":"AI","service":"Vertex AI + Vector Search + Gemini","rationale":"RAG assistant"}],
   "pattern":"Data Lakehouse + RAG"},
  "draft_adrs":[{"title":"Vector Store Selection","decision":"Vertex Vector Search","alternatives":["external store"]}] }
```
```json
// governance-arb  → routes data + AI concerns to councils
{ "decision":"approved",
  "checklist":[{"item":"Data: classification + lineage","status":"pass"},{"item":"AI: model risk","status":"pass"}] }
```
PII in customer-360 → [governance-council](../.claude/agents/governance-council.md) **data board** approves with masking + CMEK. RAG assistant → **AI board** approves with grounding + human-review thresholds. [adr-authoring](../.claude/agents/adr-authoring.md) formalizes `ADR-052`.

## Step 5 — Build the data platform (data-platform) — *gated*

```json
{ "change":"create","scope":"bq + dataflow + dataplex",
  "data_products":["customer-360","kb-corpus"],
  "plan":{"add":14,"destroy":0},"verification":"pass",
  "gate":{"guardrail":"allow","approval":"granted","board":"data"},"status":"applied" }
```
CDC pipelines (Pub/Sub→Dataflow→BigQuery) build the golden customer record; Dataplex catalogs + tags PII; lineage registered to `traceability`.

## Step 6 — Build the AI platform (ai-platform) — *gated*

```json
{ "change":"create","scope":"vertex + vector-search + rag",
  "ai_assets":["customer-kb-index","support-rag-endpoint"],
  "plan":{"add":9,"destroy":0},"verification":"pass",
  "gate":{"guardrail":"allow","approval":"granted","board":"ai"},"status":"applied" }
```
Embedding pipeline indexes `kb-corpus`; RAG retrieval wired to Gemini via the gateway; built on the governed `customer-360` / `kb-corpus` products — never raw data.

## Step 7 — Runtime AI governance (ai-governance)

```json
{ "subject":"support-rag-endpoint",
  "checks":{"model_approved":true,"rag_grounded":true,"hallucination_rate":0.04,"pii_leak":false,"bias_assessed":true},
  "decision":"allow","audit_ref":"aig-2026-0612" }
```
Every query: approved model only (via [model-router](../.claude/agents/model-router.md)), RAG grounding enforced, outputs safety-checked, prompts/outputs logged for audit.

## Step 8 — Close the loop (okr-scorecard)

```json
{ "objective_realization":[
   {"objective":"obj:cx","target_benefit":"-30% handle time","realized":"-26%","status":"on-track"},
   {"objective":"obj:ai","target_benefit":"80% grounded","realized":"83%","status":"on-track"}],
  "scorecard":[{"domain":"AI","kpi":"RAG accuracy","actual":"91%","status":"on-track"},
               {"domain":"Data","kpi":"catalog coverage","actual":"100%","status":"on-track"}] }
```

---

## What this trace adds over the loan example

| Concern | Where it shows up |
|---|---|
| **Information architecture** | `data-architecture` designs canonical models, domains, data products + lineage before any platform is built (Step 3) |
| **Data → AI dependency** | `ai-platform` builds only on governed `customer-360` / `kb-corpus` products (Steps 5–6) |
| **Two governance boards** | data board (PII) and AI board (model/grounding) both gate, alongside the architecture ARB (Step 4) |
| **Runtime AI governance** | `ai-governance` enforces grounding, safety, and audit on every query (Step 7) |
| **AI KPIs close the loop** | RAG accuracy and grounding trace back to `obj:ai` (Step 8) |

See also: [Loan Origination walkthrough](./example_walkthrough.md) · [AGENTS.md](./AGENTS.md) · [agent definitions](../.claude/agents/README.md).

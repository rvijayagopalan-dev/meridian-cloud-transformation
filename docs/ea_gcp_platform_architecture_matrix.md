# Enterprise GCP Platform Architect Master Matrix

This format is suitable for:

* Enterprise Architecture
* Platform Architecture
* Architecture Review Boards
* Capability Maps
* Governance Frameworks
* Interview Preparation
* Reference Architecture Documentation

---

# 1. NETWORK PLATFORM

## Ontology

```text
Network Platform
 ├── Connectivity
 │     ├── Shared VPC
 │     ├── VPN
 │     └── Interconnect
 │
 ├── Traffic Management
 │     ├── Load Balancer
 │     ├── DNS
 │     └── Routing
 │
 └── Service Connectivity
       ├── PSC
       ├── Private APIs
       └── Service Discovery
```

| Component               | Responsibility         | Common Issues         | Mitigation                 | Checklist                                    | Best Practices                         | Example                 |
| ----------------------- | ---------------------- | --------------------- | -------------------------- | -------------------------------------------- | -------------------------------------- | ----------------------- |
| Shared VPC              | Centralized networking | VPC sprawl            | Host/Service Project model | □ Shared VPC □ Firewall Rules □ Segmentation | Central networking team ownership      | Shared VPC Architecture |
| Private Service Connect | Private service access | Public exposure       | Private endpoints          | □ Private APIs □ DNS □ Routing               | Eliminate public access where possible | PSC Endpoint            |
| Cloud Interconnect      | Hybrid connectivity    | Latency, outages      | HA Interconnect            | □ Dual Links □ DR □ Monitoring               | Dual-region connectivity               | Dedicated Interconnect  |
| Load Balancer           | Traffic distribution   | Single point failure  | Multi-region LB            | □ SSL □ Health Checks                        | Global LB first                        | Global HTTP LB          |
| Cloud DNS               | Name resolution        | DNS misconfigurations | Central DNS governance     | □ Zones □ Policies                           | Split-horizon DNS                      | Private DNS             |

### Sample Code

```hcl
resource "google_compute_shared_vpc_host_project" "host" {
  project = "network-host-project"
}
```

---

# 2. SECURITY PLATFORM

## Ontology

```text
Security Platform
 ├── Identity
 │     ├── IAM
 │     ├── RBAC
 │     └── Federation
 │
 ├── Protection
 │     ├── KMS
 │     ├── Secret Manager
 │     └── mTLS
 │
 └── Governance
       ├── OPA
       ├── Org Policies
       └── Audit Logs
```

| Component      | Responsibility               | Common Issues         | Mitigation               | Checklist                    | Best Practices               | Example          |
| -------------- | ---------------------------- | --------------------- | ------------------------ | ---------------------------- | ---------------------------- | ---------------- |
| IAM            | Authentication/Authorization | Excessive permissions | Least privilege          | □ RBAC □ Groups □ SA Review  | Role-based access            | Custom IAM Roles |
| KMS            | Encryption                   | Key sprawl            | Key lifecycle management | □ Rotation □ HSM □ Audit     | Customer-managed keys        | CMEK             |
| Policy-as-Code | Governance                   | Drift                 | Automated validation     | □ OPA □ Gatekeeper           | Git-managed policies         | OPA              |
| Zero Trust     | Secure access                | Over-trust            | Identity-based access    | □ MFA □ Context-Aware Access | Never trust network location | BeyondCorp       |

### Sample Code

```yaml
apiVersion: constraints.gatekeeper.sh/v1beta1
kind: K8sRequiredLabels
metadata:
  name: required-labels
```

---

# 3. COMPUTE PLATFORM

## Ontology

```text
Compute Platform
 ├── Virtual Machines
 │     └── Compute Engine
 │
 ├── Containers
 │     ├── GKE
 │     ├── Pods
 │     └── Service Mesh
 │
 └── Serverless
       ├── Cloud Run
       └── Functions
```

| Component      | Responsibility                | Common Issues      | Mitigation            | Checklist              | Best Practices         | Example            |
| -------------- | ----------------------------- | ------------------ | --------------------- | ---------------------- | ---------------------- | ------------------ |
| GKE            | Enterprise container platform | Cluster complexity | Platform engineering  | □ HPA □ PDB □ GitOps   | Multi-cluster strategy | GKE Fleet          |
| Cloud Run      | Serverless APIs               | Cold starts        | Min instances         | □ IAM □ Autoscaling    | API workloads          | Cloud Run Services |
| Compute Engine | Legacy workloads              | VM sprawl          | Modernization roadmap | □ Patch Mgmt □ Backups | Use only when needed   | VM Instances       |

### Sample Code

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: customer-api
```

---

# 4. STORAGE PLATFORM

## Ontology

```text
Storage Platform
 ├── Object
 │     └── Cloud Storage
 │
 ├── Operational
 │     ├── Cloud SQL
 │     └── Spanner
 │
 └── Analytical
       └── BigQuery
```

| Component     | Responsibility | Common Issues   | Mitigation        | Checklist                | Best Practices           | Example        |
| ------------- | -------------- | --------------- | ----------------- | ------------------------ | ------------------------ | -------------- |
| Cloud Storage | Data lake      | Lifecycle costs | Tiering           | □ Lifecycle □ Encryption | Hot/Warm/Cold tiers      | Data Lake      |
| Spanner       | Global OLTP    | Cost            | Capacity planning | □ HA □ DR                | Use for global workloads | Global DB      |
| BigQuery      | Analytics      | Cost overruns   | Partitioning      | □ Partition □ Cluster    | Query optimization       | Data Warehouse |

### Sample Code

```sql
CREATE TABLE customer
(
 customer_id STRING,
 created_date DATE
)
PARTITION BY created_date;
```

---

# 5. DATA PLATFORM

## Ontology

```text
Data Platform
 ├── Ingestion
 │     ├── Pub/Sub
 │     └── CDC
 │
 ├── Processing
 │     ├── Dataflow
 │     └── Dataproc
 │
 └── Governance
       ├── Dataplex
       └── Looker
```

| Component | Responsibility  | Common Issues        | Mitigation            | Checklist              | Best Practices            | Example          |
| --------- | --------------- | -------------------- | --------------------- | ---------------------- | ------------------------- | ---------------- |
| Pub/Sub   | Event ingestion | Message backlog      | Autoscaling consumers | □ DLQ □ Retry          | Event-driven architecture | Streaming        |
| Dataflow  | ETL/Streaming   | Cost spikes          | Autoscaling           | □ Monitoring □ Scaling | Apache Beam standards     | ETL Pipeline     |
| Dataplex  | Governance      | Data silos           | Metadata management   | □ Catalog □ Lineage    | Data products             | Governance Layer |
| Looker    | BI              | Metric inconsistency | Semantic layer        | □ Certified Metrics    | Business glossary         | Dashboards       |

### Sample Code

```python
p = beam.Pipeline()
(p
 | beam.io.ReadFromPubSub(...)
 | beam.Map(transform))
```

---

# 6. FINOPS PLATFORM

## Ontology

```text
FinOps
 ├── Visibility
 │     ├── Billing Export
 │     └── Dashboards
 │
 ├── Allocation
 │     ├── Chargeback
 │     └── Showback
 │
 └── Optimization
       ├── Rightsizing
       └── Forecasting
```

| Component         | Responsibility      | Common Issues    | Mitigation       | Checklist                      | Best Practices    | Example            |
| ----------------- | ------------------- | ---------------- | ---------------- | ------------------------------ | ----------------- | ------------------ |
| Cost Intelligence | Visibility          | Unknown spend    | BigQuery exports | □ Cost Dashboards              | Daily visibility  | Cost Lakehouse     |
| Chargeback        | Team accountability | Ownership gaps   | Tagging strategy | □ Labels □ Projects            | Cost ownership    | Chargeback Reports |
| Optimization      | Cost reduction      | Overprovisioning | Rightsizing      | □ Idle Resources □ Commitments | Continuous FinOps | Savings Plan       |

### Sample Code

```sql
SELECT
 project_id,
 SUM(cost)
FROM billing_export
GROUP BY project_id;
```

---

# 7. AI PLATFORM

## Ontology

```text
AI Platform
 ├── Models
 │     ├── Gemini
 │     ├── Vertex AI
 │     └── Fine-Tuning
 │
 ├── Knowledge
 │     ├── RAG
 │     ├── Embeddings
 │     └── Vector Search
 │
 └── Agents
       ├── Agent Mesh
       ├── Memory Plane
       └── Knowledge Plane
```

| Component  | Responsibility      | Common Issues     | Mitigation        | Checklist                  | Best Practices            | Example           |
| ---------- | ------------------- | ----------------- | ----------------- | -------------------------- | ------------------------- | ----------------- |
| Vertex AI  | ML Platform         | Model sprawl      | Model registry    | □ MLOps □ Governance       | Central AI platform       | Vertex Endpoints  |
| Gemini     | Foundation Models   | Hallucinations    | RAG               | □ Guardrails □ Evaluation  | Enterprise AI Gateway     | LLM Apps          |
| RAG        | Context enrichment  | Retrieval quality | Metadata strategy | □ Chunking □ Embeddings    | Domain-specific retrieval | Enterprise Search |
| Agent Mesh | Agent orchestration | Agent chaos       | Governance        | □ Registry □ Observability | Agent lifecycle mgmt      | Enterprise Brain  |

### Sample Code

```python
response = model.generate_content(
    "Summarize customer sentiment"
)
```

---

# Cross-Domain Enterprise Control Plane Ontology

```text
Enterprise Control Plane
│
├── Network Governance
├── Security Governance
├── Compute Governance
├── Data Governance
├── FinOps Governance
├── AI Governance
│
├── Identity
├── Policy
├── Observability
├── Compliance
├── Risk
├── Audit
│
└── Enterprise Architecture
      ├── Standards
      ├── Guardrails
      ├── Reference Architectures
      ├── Capability Maps
      └── Roadmaps
```

# Platform Architect Level-10 Review Checklist

| Domain        | Success Criteria                      |
| ------------- | ------------------------------------- |
| Network       | Shared VPC, PSC, Hybrid Connectivity  |
| Security      | Zero Trust, Policy-as-Code            |
| Compute       | GKE Platform Engineering              |
| Storage       | Multi-tier Storage Strategy           |
| Data          | Governed Data Products                |
| FinOps        | Chargeback + Optimization             |
| AI            | Governed RAG + Agent Platform         |
| Control Plane | Unified Governance Across All Domains |

This matrix is effectively the **Enterprise GCP Platform Architecture Capability Model** that can serve as the foundation for BRDs, capability maps, operating models, reference architectures, governance frameworks, and platform architecture interview preparation.

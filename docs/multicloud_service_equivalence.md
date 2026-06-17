# Multi-Cloud Service Equivalence Map — AWS · Azure · GCP

> **Version:** 1.0 · **Last updated:** 2026-06-17 · **Status:** Living reference
> **Role:** The canonical "Rosetta Stone" across the three ecosystems. Architects use it for design; the **`cloud-router`** agent reads it to apply the [placement framework](./multicloud_plan_of_action.md#6-workload-placement-decision-framework); `solution-architecture` / `enterprise-architecture` cite it when selecting services.

## How to read this

- **Equivalence is approximate.** Services rarely map 1:1 — match on *capability*, then validate the specific feature you need (limits, SLAs, regions, certifications).
- **Portability tier** (per the plan): **T0** portable (open substrate) · **T1** abstracted behind an internal interface + adapter · **T2** native, accept lock-in for real value.
- **Portable choice** column = the open/cross-cloud option to use when a workload is T0/T1.
- When in doubt for a regulated or residency-bound workload, **constraints win** over capability fit.

---

## 1. Compute & containers

| Capability | Tier | AWS | Azure | GCP | Portable choice |
| --- | --- | --- | --- | --- | --- |
| Virtual machines | T1 | EC2 | Virtual Machines | Compute Engine | — |
| Autoscaling groups | T1 | EC2 Auto Scaling | VM Scale Sets | Managed Instance Groups | — |
| Managed Kubernetes | T0 | EKS | AKS | GKE | **Kubernetes + OCI images** |
| Serverless containers | T1 | ECS Fargate / App Runner | Container Apps | Cloud Run | Knative / Cloud Run-compatible |
| FaaS | T2 | Lambda | Functions | Cloud Functions | — (or Knative eventing) |
| PaaS app hosting | T2 | Elastic Beanstalk | App Service | App Engine | — |
| Batch compute | T1 | AWS Batch | Azure Batch | Batch / Dataproc | — |
| Service mesh | T0 | App Mesh / Istio | Istio (AKS) / OSM | Anthos Service Mesh | **Istio** |
| Edge / WASM compute | T2 | Lambda@Edge / CloudFront Functions | Front Door rules | Cloud Run + LB | — |

## 2. Storage

| Capability | Tier | AWS | Azure | GCP | Portable choice |
| --- | --- | --- | --- | --- | --- |
| Object storage | T1 | S3 | Blob Storage | Cloud Storage | S3-API + adapter |
| Block storage | T1 | EBS | Managed Disks | Persistent Disk | CSI driver |
| File storage | T1 | EFS / FSx | Files / NetApp Files | Filestore | NFS |
| Archive / cold | T1 | S3 Glacier | Blob Archive | Archive Storage | — |

## 3. Databases & data stores

| Capability | Tier | AWS | Azure | GCP | Portable choice |
| --- | --- | --- | --- | --- | --- |
| Relational (managed) | T1 | RDS / Aurora | Azure SQL / DB for PostgreSQL | Cloud SQL / AlloyDB | **PostgreSQL-compatible** |
| Distributed / NewSQL | T2 | Aurora / DynamoDB | Cosmos DB | Spanner | — |
| NoSQL document | T2 | DynamoDB | Cosmos DB | Firestore | MongoDB-API |
| Wide-column | T2 | Keyspaces | Cosmos DB (Cassandra) | Bigtable | Cassandra-API |
| In-memory cache | T1 | ElastiCache | Cache for Redis | Memorystore | **Redis** |
| Graph | T2 | Neptune | Cosmos DB (Gremlin) | — (partner) | Neo4j / Gremlin |
| Search | T0 | OpenSearch | AI Search / Elastic | — (Elastic on GKE) | **OpenSearch / Elasticsearch** |

## 4. Analytics & data platform

| Capability | Tier | AWS | Azure | GCP | Portable choice |
| --- | --- | --- | --- | --- | --- |
| Data warehouse | T2 | Redshift | Synapse / Fabric | BigQuery | — |
| Lakehouse | T0 | Lake Formation + Glue | Fabric / Databricks | BigLake | **Databricks / open table formats** |
| Open table format | T0 | Iceberg on S3 | Delta / Iceberg | Iceberg on GCS | **Apache Iceberg / Delta** |
| Streaming ingest | T1 | Kinesis / MSK | Event Hubs | Pub/Sub | **Kafka (MSK/Confluent)** |
| Batch ETL | T0 | Glue / EMR | Data Factory / Databricks | Dataflow / Dataproc | **Spark / Beam** |
| Data catalog / governance | T1 | Glue Catalog / DataZone | Purview | Dataplex | — |
| BI / visualization | T1 | QuickSight | Power BI | Looker | — |

## 5. AI / ML

| Capability | Tier | AWS | Azure | GCP | Portable choice |
| --- | --- | --- | --- | --- | --- |
| ML platform | T1 | SageMaker | Azure ML | Vertex AI | **Kubeflow / MLflow** |
| Foundation-model API | T2 | Bedrock | Azure OpenAI / AI Foundry | Vertex (Gemini) | — |
| **Claude access** | T1 | Bedrock *(or Claude Platform on AWS)* | Microsoft Foundry | Vertex AI | **Claude API (first-party)** |
| Vector search | T1 | OpenSearch / Aurora pgvector | AI Search | Vertex Vector Search / AlloyDB | **pgvector** |
| Doc AI / OCR | T2 | Textract | Document Intelligence | Document AI | — |
| Speech / vision | T2 | Transcribe / Rekognition | Speech / Vision | Speech-to-Text / Vision AI | — |

> **Claude portability:** the agent system's own LLM layer runs on all three clouds. Managed Agents and Anthropic server-side tools are **first-party / Claude-Platform-on-AWS only**; on Bedrock, Vertex, and Foundry use **Claude API + tool use**. Pin model IDs (e.g. `claude-opus-4-8`) via the `model-router`, which abstracts the provider.

## 6. Networking & content delivery

| Capability | Tier | AWS | Azure | GCP | Portable choice |
| --- | --- | --- | --- | --- | --- |
| Virtual network | T1 | VPC | VNet | VPC | — |
| Hub-spoke / transit | T1 | Transit Gateway | Virtual WAN | Network Connectivity Center | — |
| Private service access | T1 | PrivateLink | Private Link | Private Service Connect | — |
| Global LB | T1 | ALB/NLB + Global Accelerator | Front Door / App Gateway | Cloud Load Balancing | — |
| CDN | T1 | CloudFront | Azure CDN / Front Door | Cloud CDN | — |
| DNS | T1 | Route 53 | Azure DNS | Cloud DNS | — |
| WAF / DDoS | T1 | WAF / Shield | WAF / DDoS Protection | Cloud Armor | — |
| Hybrid connectivity | T1 | Direct Connect | ExpressRoute | Cloud Interconnect | — |
| API management | T1 | API Gateway | API Management | Apigee | **Apigee / Kong (portable)** |

## 7. Identity & access

| Capability | Tier | AWS | Azure | GCP | Portable choice |
| --- | --- | --- | --- | --- | --- |
| IAM | T1 | IAM / IAM Identity Center | Entra ID + RBAC | Cloud IAM | — |
| Workload identity | T0 | IAM Roles / IRSA | Managed Identities / Workload ID | Workload Identity | **SPIFFE/SPIRE** |
| Directory / SSO | T1 | IAM Identity Center | Entra ID | Cloud Identity | **federated IdP (Entra/Okta)** |
| Privileged access | T1 | IAM + sessions | Entra PIM | IAM + PAM | — |

## 8. Security & governance

| Capability | Tier | AWS | Azure | GCP | Portable choice |
| --- | --- | --- | --- | --- | --- |
| Secrets | T1 | Secrets Manager | Key Vault | Secret Manager | **Vault** |
| Key management | T1 | KMS / CloudHSM | Key Vault / Managed HSM | Cloud KMS / HSM | — |
| Org guardrails | T1 | Organizations + SCPs / Control Tower | Management Groups + Azure Policy | Org Policy + folders | — |
| Policy-as-code | T0 | SCPs / Cedar + OPA | Azure Policy + OPA | Org Policy + OPA/Gatekeeper | **OPA / Gatekeeper** |
| CSPM / posture | T1 | Security Hub / GuardDuty | Defender for Cloud | Security Command Center | **Wiz / Prisma (3rd-party)** |
| Audit logging | T1 | CloudTrail | Activity Log / Diagnostic | Cloud Audit Logs | — |

## 9. Platform engineering & operations

| Capability | Tier | AWS | Azure | GCP | Portable choice |
| --- | --- | --- | --- | --- | --- |
| IaC | T0 | CloudFormation / CDK | Bicep / ARM | Deployment Manager | **Terraform / OpenTofu** |
| CI/CD | T0 | CodePipeline / CodeBuild | Azure DevOps / GitHub | Cloud Build | **GitHub Actions / GitLab** |
| GitOps | T0 | — | — | Config Sync | **ArgoCD / Flux** |
| Developer portal (IDP) | T0 | — | — | — | **Backstage** |
| Observability | T0 | CloudWatch / X-Ray | Monitor / App Insights | Cloud Operations | **OpenTelemetry + Grafana** |
| Logging aggregation | T0 | CloudWatch Logs | Log Analytics | Cloud Logging | **OTel → Loki/Elastic** |
| Incident / on-call | T1 | — | — | — | **PagerDuty / Opsgenie** |

## 10. FinOps

| Capability | Tier | AWS | Azure | GCP | Portable choice |
| --- | --- | --- | --- | --- | --- |
| Cost data export | T1 | CUR | Cost Management export | Billing → BigQuery | **FOCUS spec** |
| Budgets / alerts | T1 | Budgets | Budgets | Budgets | — |
| Commitments | T1 | Savings Plans / RIs | Reservations / savings plans | CUDs | — |
| Cost aggregation | T0 | Cost Explorer | Cost Management | Billing reports | **CloudHealth / Cloudability / FOCUS-on-warehouse** |
| Tagging / labeling | T1 | Tags | Tags | Labels | enforced at landing-zone |

## 11. Messaging & integration

| Capability | Tier | AWS | Azure | GCP | Portable choice |
| --- | --- | --- | --- | --- | --- |
| Pub/sub messaging | T1 | SNS / EventBridge | Event Grid / Service Bus | Pub/Sub | **Kafka / NATS** |
| Queue | T1 | SQS | Storage Queues / Service Bus | Cloud Tasks / Pub/Sub | **RabbitMQ / SQS-API** |
| Event bus | T1 | EventBridge | Event Grid | Eventarc | **CloudEvents** |
| Workflow orchestration | T1 | Step Functions | Logic Apps / Durable Functions | Workflows | **Temporal / Airflow** |
| ETL/iPaaS | T1 | AppFlow | Logic Apps | Application Integration | — |

---

## Landing-zone capability parity

Each cloud's landing zone must deliver the same eight capabilities (detail in the [plan, §7](./multicloud_plan_of_action.md#7-per-cloud-landing-zones--guardrails)):

| LZ capability | AWS | Azure | GCP |
| --- | --- | --- | --- |
| Org hierarchy | Organizations / OUs (Control Tower) | Management Groups (CAF) | Org + folders |
| Account/sub/project vending | Account Factory | Subscription vending | Project factory |
| Network baseline | Transit Gateway hub | Virtual WAN hub | Shared VPC + NCC |
| Identity baseline | IAM Identity Center + federation | Entra ID + PIM | Cloud Identity + Workload ID |
| Guardrails | SCPs + Config | Azure Policy | Org Policy |
| Security baseline | Security Hub / GuardDuty | Defender for Cloud | SCC |
| Logging baseline | CloudTrail → central | Diagnostic → Log Analytics | Logging sinks |
| FinOps baseline | CUR + tags/budgets | Cost Mgmt + tags | Billing export + labels |

---

## Maintenance

This is a **living reference** — cloud services change monthly.

- Update a row when a service is renamed, deprecated, or a materially better equivalent ships.
- Keep the **portable-choice** column honest: only list it if a real T0/T1 path exists.
- The `cloud-router` and architecture agents treat this file as the source of truth — changes here propagate to placement decisions, so review edits like an ADR.
- Related: [Multi-Cloud Plan of Action](./multicloud_plan_of_action.md) · [ADR-051 Cloud Selection & Placement](./ea_adrs.md) · [`cloud-router` agent](../agents/enablement/mesh-routing/cloud-router.md)

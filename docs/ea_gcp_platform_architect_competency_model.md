# GCP Platform Architect – Complete Competency Model

A **GCP Platform Architect** is not just a cloud architect or Kubernetes architect.

The role sits at the intersection of:

```text
Enterprise Architecture
        +
Cloud Architecture
        +
Platform Engineering
        +
Security
        +
Data & AI
        +
Operations
        +
Governance
```

The architect's mission is to build and govern a **self-service enterprise platform** that enables hundreds of teams to deliver applications, data products, and AI solutions safely and efficiently.

---

# Level 1: GCP Core Foundation

## Must Know

| Domain     | Services                                          |
| ---------- | ------------------------------------------------- |
| Compute    | Compute Engine, GKE, Cloud Run, Cloud Functions   |
| Storage    | Cloud Storage, Filestore, Persistent Disks        |
| Networking | VPC, Shared VPC, VPN, Interconnect, Load Balancer |
| Security   | IAM, KMS, Secret Manager                          |
| Monitoring | Cloud Monitoring, Cloud Logging                   |
| Identity   | IAM, Workload Identity                            |

### Architect Expectations

* Design landing zones
* Design multi-project structures
* Design networking topology
* Design IAM hierarchy
* Design cloud migration strategies

---

# Level 2: Enterprise GCP Networking

This is where many architects struggle.

## Must Know

| Area                    | Topics                |
| ----------------------- | --------------------- |
| Shared VPC              | Host/Service Projects |
| Private Service Connect | Private Connectivity  |
| Hybrid Connectivity     | VPN & Interconnect    |
| DNS                     | Cloud DNS             |
| Security                | Firewall Rules        |
| Load Balancing          | Global & Regional     |
| Zero Trust              | Identity-based access |

### Interview Topics

* Multi-region design
* Shared VPC strategy
* Hybrid architecture
* East-West traffic
* North-South traffic

---

# Level 3: Kubernetes & Platform Engineering

## Core Areas

| Domain       | Topics               |
| ------------ | -------------------- |
| GKE          | Standard & Autopilot |
| Deployments  | Stateless workloads  |
| StatefulSets | Databases            |
| Service Mesh | Istio                |
| Autoscaling  | HPA, VPA             |
| GitOps       | ArgoCD               |
| Packaging    | Helm                 |
| Security     | Network Policies     |

### Platform Engineering

| Capability | Tool              |
| ---------- | ----------------- |
| IDP        | Backstage         |
| GitOps     | Argo CD           |
| Policy     | Open Policy Agent |
| IaC        | Terraform         |

### Expected Outcome

Build an Internal Developer Platform (IDP).

---

# Level 4: Enterprise Security Architecture

A Platform Architect owns platform security.

## Security Domains

| Area       | Technologies       |
| ---------- | ------------------ |
| Identity   | IAM                |
| Access     | RBAC               |
| Encryption | KMS                |
| Secrets    | Secret Manager     |
| Runtime    | Container Security |
| Network    | Service Mesh       |
| Compliance | Audit Logs         |

### Security Checklist

```text
□ Zero Trust
□ Workload Identity
□ RBAC
□ mTLS
□ Network Policies
□ Image Scanning
□ Vulnerability Management
□ Compliance Controls
```

---

# Level 5: Data Platform Architecture

Given your strong data architecture background, this is a major differentiator.

## Core Services

| Area       | GCP Service   |
| ---------- | ------------- |
| Data Lake  | Cloud Storage |
| Warehouse  | BigQuery      |
| Streaming  | Pub/Sub       |
| ETL        | Dataflow      |
| Spark      | Dataproc      |
| Workflow   | Composer      |
| Governance | Dataplex      |

### Architect Responsibilities

* Data platform blueprint
* Data governance
* Lakehouse strategy
* Data mesh strategy
* Data product operating model

---

# Level 6: AI Platform Architecture

This is increasingly expected in 2026.

## Core Services

| Domain            | Services                |
| ----------------- | ----------------------- |
| ML Platform       | Vertex AI               |
| Foundation Models | Gemini                  |
| Search            | Vertex AI Search        |
| Vector Search     | Vertex AI Vector Search |
| MLOps             | Vertex Pipelines        |
| Agents            | Agent Frameworks        |

### Enterprise AI Platform

```text
Enterprise Knowledge Layer
         ↓
RAG
         ↓
Vertex AI
         ↓
Agents
         ↓
Business Applications
```

This aligns closely with your Enterprise Brain, Knowledge Plane, and Agent Mesh work.

---

# Level 7: Platform Operations

## Day-2 Operations

| Area         | Responsibilities  |
| ------------ | ----------------- |
| Availability | SLA Management    |
| Capacity     | Scaling           |
| Reliability  | SRE               |
| DR           | Backup & Recovery |
| Cost         | FinOps            |
| Monitoring   | Observability     |

### SRE Knowledge

* SLI
* SLO
* SLA
* Error Budgets
* Incident Management

---

# Level 8: Governance & Control Plane

This is where Enterprise Architects become Platform Architects.

## Governance Areas

| Area                    | Capability     |
| ----------------------- | -------------- |
| Cloud Governance        | Landing Zones  |
| Security Governance     | Policy as Code |
| Architecture Governance | Standards      |
| Cost Governance         | FinOps         |
| Data Governance         | Dataplex       |
| AI Governance           | Model Controls |

### Key Concepts

* Guardrails
* Policy-as-Code
* Architecture-as-Code
* Continuous Compliance
* Platform Standards

---

# Level 9: FinOps & Platform Economics

Many architects miss this.

## Questions Executives Ask

* How much does the platform cost?
* Which team consumes resources?
* What is cost per application?
* What is cost per transaction?

### Must Know

| Area           | Topics          |
| -------------- | --------------- |
| Chargeback     | Team Billing    |
| Showback       | Cost Visibility |
| Budgeting      | Controls        |
| Optimization   | Rightsizing     |
| Unit Economics | Cost per API    |

---

# Level 10: Enterprise Platform Strategy

This is the Chief Architect level.

## Strategic Questions

| Question                  | Example                |
| ------------------------- | ---------------------- |
| Why GCP?                  | Business Alignment     |
| Why Kubernetes?           | Platform Strategy      |
| Why AI Platform?          | Competitive Advantage  |
| Why Data Mesh?            | Scale                  |
| Why Platform Engineering? | Developer Productivity |

### Executive Deliverables

* Platform Vision
* Platform Roadmap
* Capability Map
* Operating Model
* Reference Architecture
* Governance Framework
* Investment Strategy

---

# GCP Platform Architect Capability Heatmap

| Capability              | Importance |
| ----------------------- | ---------- |
| GCP Core Services       | ⭐⭐⭐⭐⭐      |
| Networking              | ⭐⭐⭐⭐⭐      |
| GKE                     | ⭐⭐⭐⭐⭐      |
| Security                | ⭐⭐⭐⭐⭐      |
| Terraform               | ⭐⭐⭐⭐⭐      |
| GitOps                  | ⭐⭐⭐⭐       |
| Data Platform           | ⭐⭐⭐⭐⭐      |
| AI Platform             | ⭐⭐⭐⭐⭐      |
| FinOps                  | ⭐⭐⭐⭐       |
| Governance              | ⭐⭐⭐⭐⭐      |
| SRE                     | ⭐⭐⭐⭐       |
| Enterprise Architecture | ⭐⭐⭐⭐⭐      |

---

# For Your Background

Based on your experience with Costco modernization, Mastercard, Fannie Mae, healthcare, BFSI, data platforms, enterprise governance, and AI operating models, your strongest gaps to close for a dedicated GCP Platform Architect role are likely:

1. Deep GKE operations (multi-cluster, service mesh, platform engineering).
2. GCP networking mastery (Shared VPC, Private Service Connect, Interconnect).
3. GitOps and Internal Developer Platforms.
4. GCP-native security controls and policy automation.
5. FinOps and platform product management.
6. Vertex AI platform architecture and enterprise AI governance.

Your existing strengths already cover much of:

* Enterprise Architecture
* Data Architecture
* Cloud Strategy
* Governance
* AI/Agentic Architecture
* Executive communication

The fastest path is to evolve from **Enterprise Architect → Cloud Platform Architect → GCP Platform Architect → Enterprise Platform Chief Architect** by building a complete reference architecture around **Landing Zone + GKE Platform + Data Platform + AI Platform + Governance Control Plane**.

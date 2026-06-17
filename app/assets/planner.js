/* Transformation Program Planner — deterministic, client-side.
 * Mirrors the `planner` (Phase 0–9 DAG + gates) and `cloud-router`
 * (service equivalence + portability validation) agents from this KB.
 * No build step, no API key — pure rule-based logic over embedded data
 * derived from docs/ea_phases.md and docs/multicloud_service_equivalence.md.
 */

/* ----------------------------------------------------------------------
 * 1. Program model — the Phase 0–9 lifecycle with owning agents & gates
 * -------------------------------------------------------------------- */
const PHASES = [
  { n: 0, name: "Strategy, Vision & Business Alignment",
    goal: "Tie modernization to business outcomes before touching technology.",
    agents: ["strategy-business-case", "business-architecture", "operating-model"],
    deliverables: ["Business case (ROI/TCO)", "Modernization charter", "Transformation vision", "Executive roadmap"],
    tag: "strategy" },
  { n: 1, name: "Portfolio Discovery & Assessment",
    goal: "Build the inventory, dependency graph, and the four assessment scores.",
    agents: ["discovery", "business-criticality", "technical-debt", "cloud-readiness", "ai-readiness"],
    deliverables: ["Application/database inventory", "Dependency graph", "Criticality + debt + cloud + AI scores"],
    tag: "discovery" },
  { n: 2, name: "Application Rationalization & Strategy Selection",
    goal: "Assign an 8R strategy per application from the assessment inputs.",
    agents: ["rationalization-8r"],
    deliverables: ["8R decision per app", "Migration-wave assignment", "Rationale + drivers"],
    tag: "rationalize" },
  { n: 3, name: "Architecture Decision Framework",
    goal: "Design the target state and capture the decisions as ADRs.",
    agents: ["solution-architecture", "enterprise-architecture", "adr-authoring"],
    deliverables: ["Target-state architecture", "ADRs", "Capability→platform mapping"],
    gate: "governance-arb", tag: "architecture" },
  { n: 4, name: "Platform Foundation",
    goal: "Stand up the landing zone and the 7–10 platforms via IaC.",
    agents: ["landing-zone-network", "security-zero-trust", "compute-gke", "developer-platform",
             "data-platform", "integration", "ai-platform"],
    deliverables: ["Landing zone + network", "Zero-Trust security baseline", "Compute/data/integration/AI platforms"],
    gate: "policy-guardrail", tag: "platform" },
  { n: 5, name: "Migration Factory",
    goal: "Move workloads wave by wave with runbooks, validation, rollback.",
    agents: ["migration-planning", "migration-factory"],
    deliverables: ["Migration waves + runbooks", "Cutover/rollback plans", "Executed rehost/replatform"],
    gate: "human-in-the-loop", tag: "migrate" },
  { n: 6, name: "Modernization Factory",
    goal: "Refactor / rearchitect / rebuild the workloads that warrant it.",
    agents: ["solution-architecture", "data-platform", "ai-platform", "developer-platform"],
    deliverables: ["Refactored services", "Event-driven / API-first decomposition", "Data + AI products"],
    tag: "modernize" },
  { n: 7, name: "Validation & Cutover",
    goal: "Enforce production-readiness exit criteria, then sign off go-live.",
    agents: ["validation-cutover", "verifier"],
    deliverables: ["Functional/security/perf/DR validation", "Cutover sign-off", "Rollback readiness"],
    gate: "human-in-the-loop", tag: "cutover" },
  { n: 8, name: "Operations & Optimization",
    goal: "Run day-2: reliability, cost, and continuous compliance.",
    agents: ["observability-sre", "finops", "compliance"],
    deliverables: ["SLI/SLO + error budgets", "Chargeback + rightsizing", "Continuous controls + audit evidence"],
    tag: "operate" },
  { n: 9, name: "Continuous Innovation",
    goal: "Govern AI, prove benefits, and drive adoption — close the loop.",
    agents: ["ai-governance", "okr-scorecard", "change-management"],
    deliverables: ["AI runtime governance", "TMO scorecard vs objectives", "Adoption + benefits realization"],
    tag: "innovate" },
];

/* Cross-cutting agents that wrap every run (not phase-bound). */
const CROSSCUTTING = {
  control: ["transformation-orchestrator", "planner", "consensus"],
  knowledge: ["knowledge-rag", "memory", "traceability", "ontology"],
  governance: ["policy-guardrail", "governance-arb", "human-in-the-loop", "governance-council", "critic-evaluator"],
  mesh: ["agent-registry", "model-router", "agent-observability"],
};

/* ----------------------------------------------------------------------
 * 2. Drivers — keyword groups detected in the query, each emphasising phases
 * -------------------------------------------------------------------- */
const DRIVERS = [
  { id: "cost",  label: "Cost reduction / TCO",      kw: ["cost", "tco", "spend", "savings", "cheaper", "budget", "rightsiz", "optimi"], phases: [0, 8] },
  { id: "exit",  label: "Data-center exit",          kw: ["data center", "datacenter", "data-center", "exit", "decommission", "lift and shift", "lift-and-shift", "vacate"], phases: [4, 5] },
  { id: "ai",    label: "AI enablement",             kw: ["ai", "ml", "genai", "gen ai", "rag", "llm", "agent", "vector", "embedding", "vertex", "bedrock", "model"], phases: [1, 6, 9] },
  { id: "debt",  label: "Technical-debt reduction",  kw: ["legacy", "technical debt", "tech debt", "monolith", "mainframe", "modernize", "refactor", "rearchitect", "rewrite"], phases: [2, 6] },
  { id: "data",  label: "Data / analytics platform", kw: ["data", "analytics", "warehouse", "lakehouse", "bigquery", "etl", "pipeline", "reporting", "bi"], phases: [4, 6] },
  { id: "scale", label: "Scale / resilience",        kw: ["scale", "resilien", "reliab", "uptime", "availab", "performance", "latency", "kubernetes", "container", "microservice"], phases: [4, 7, 8] },
  { id: "comp",  label: "Compliance / security",     kw: ["compliance", "security", "regulat", "audit", "zero trust", "zero-trust", "pci", "hipaa", "gdpr", "soc2", "residency", "sovereign"], phases: [3, 8] },
];

/* ----------------------------------------------------------------------
 * 3. 8R strategy hints — first keyword match wins, else default
 * -------------------------------------------------------------------- */
const R_STRATEGIES = [
  { r: "Retire",     kw: ["retire", "decommission", "sunset", "shut down"],            why: "Workload has no ongoing business value." },
  { r: "Retain",     kw: ["retain", "as-is", "as is", "do not migrate", "leave in place"], why: "Constraints or low ROI mean keep where it is, for now." },
  { r: "Rehost",     kw: ["lift and shift", "lift-and-shift", "rehost", "vm", "exit"],  why: "Speed-first move; data-center exit with minimal change." },
  { r: "Replatform", kw: ["replatform", "managed", "containerize", "container", "kubernetes", "cloud sql", "rds"], why: "Light optimisation (managed DB/runtime) without rewriting." },
  { r: "Refactor",   kw: ["refactor", "microservice", "decompose", "api-first"],        why: "Restructure code for cloud-native operability." },
  { r: "Rearchitect",kw: ["rearchitect", "event-driven", "serverless", "re-architect"], why: "Materially change the architecture for scale/agility." },
  { r: "Rebuild",    kw: ["rebuild", "rewrite", "greenfield", "from scratch"],          why: "Rebuild on cloud-native primitives; legacy beyond repair." },
  { r: "Replace",    kw: ["replace", "saas", "buy", "cots", "off the shelf"],           why: "Swap for SaaS/COTS; differentiation isn't here." },
];

/* ----------------------------------------------------------------------
 * 4. Service equivalence — the cloud-router's "Rosetta Stone" subset.
 *    tier: T0 portable · T1 abstract-behind-adapter · T2 native lock-in
 * -------------------------------------------------------------------- */
const SERVICES = [
  // compute
  { cat: "Compute", cap: "Managed Kubernetes", tier: "T0", aws: "EKS", azure: "AKS", gcp: "GKE", portable: "Kubernetes + OCI images", kw: ["kubernetes", "k8s", "eks", "aks", "gke", "container orchestration"] },
  { cat: "Compute", cap: "Serverless containers", tier: "T1", aws: "ECS Fargate / App Runner", azure: "Container Apps", gcp: "Cloud Run", portable: "Knative / Cloud Run-compatible", kw: ["fargate", "cloud run", "container apps", "serverless container"] },
  { cat: "Compute", cap: "FaaS", tier: "T2", aws: "Lambda", azure: "Functions", gcp: "Cloud Functions", portable: "— (Knative eventing)", kw: ["lambda", "azure functions", "cloud functions", "faas", "serverless function"] },
  { cat: "Compute", cap: "Virtual machines", tier: "T1", aws: "EC2", azure: "Virtual Machines", gcp: "Compute Engine", portable: "—", kw: ["ec2", "vm", "virtual machine", "compute engine"] },
  // storage / db
  { cat: "Data", cap: "Object storage", tier: "T1", aws: "S3", azure: "Blob Storage", gcp: "Cloud Storage", portable: "S3-API + adapter", kw: ["s3", "blob", "object storage", "bucket", "cloud storage"] },
  { cat: "Data", cap: "Relational (managed)", tier: "T1", aws: "RDS / Aurora", azure: "Azure SQL / DB for PostgreSQL", gcp: "Cloud SQL / AlloyDB", portable: "PostgreSQL-compatible", kw: ["rds", "aurora", "cloud sql", "postgres", "postgresql", "mysql", "relational", "sql database"] },
  { cat: "Data", cap: "Distributed / NewSQL", tier: "T2", aws: "Aurora / DynamoDB", azure: "Cosmos DB", gcp: "Spanner", portable: "—", kw: ["spanner", "cosmos", "dynamodb", "newsql", "distributed sql"] },
  { cat: "Data", cap: "In-memory cache", tier: "T1", aws: "ElastiCache", azure: "Cache for Redis", gcp: "Memorystore", portable: "Redis", kw: ["redis", "elasticache", "memorystore", "cache"] },
  { cat: "Data", cap: "Data warehouse", tier: "T2", aws: "Redshift", azure: "Synapse / Fabric", gcp: "BigQuery", portable: "—", kw: ["redshift", "synapse", "bigquery", "warehouse", "data warehouse"] },
  { cat: "Data", cap: "Streaming ingest", tier: "T1", aws: "Kinesis / MSK", azure: "Event Hubs", gcp: "Pub/Sub", portable: "Kafka (MSK/Confluent)", kw: ["kafka", "kinesis", "event hubs", "pub/sub", "pubsub", "streaming"] },
  { cat: "Data", cap: "Batch ETL", tier: "T0", aws: "Glue / EMR", azure: "Data Factory / Databricks", gcp: "Dataflow / Dataproc", portable: "Spark / Beam", kw: ["etl", "glue", "dataflow", "dataproc", "spark", "databricks", "data factory"] },
  // AI
  { cat: "AI", cap: "ML platform", tier: "T1", aws: "SageMaker", azure: "Azure ML", gcp: "Vertex AI", portable: "Kubeflow / MLflow", kw: ["sagemaker", "azure ml", "vertex", "ml platform", "training", "mlops"] },
  { cat: "AI", cap: "Foundation-model API", tier: "T2", aws: "Bedrock", azure: "Azure OpenAI / AI Foundry", gcp: "Vertex (Gemini)", portable: "Claude API (first-party), pin model id via model-router", kw: ["bedrock", "openai", "gemini", "foundation model", "llm", "genai", "gen ai"] },
  { cat: "AI", cap: "Vector search", tier: "T1", aws: "OpenSearch / Aurora pgvector", azure: "AI Search", gcp: "Vertex Vector Search / AlloyDB", portable: "pgvector", kw: ["vector", "pgvector", "vector search", "rag", "embedding", "semantic search"] },
  // network
  { cat: "Network", cap: "Global load balancer", tier: "T1", aws: "ALB/NLB + Global Accelerator", azure: "Front Door / App Gateway", gcp: "Cloud Load Balancing", portable: "—", kw: ["load balancer", "alb", "nlb", "front door", "app gateway"] },
  { cat: "Network", cap: "CDN", tier: "T1", aws: "CloudFront", azure: "Azure CDN / Front Door", gcp: "Cloud CDN", portable: "—", kw: ["cdn", "cloudfront", "content delivery"] },
  { cat: "Network", cap: "API management", tier: "T1", aws: "API Gateway", azure: "API Management", gcp: "Apigee", portable: "Apigee / Kong (portable)", kw: ["api gateway", "apigee", "api management", "kong", "api-first"] },
  { cat: "Network", cap: "WAF / DDoS", tier: "T1", aws: "WAF / Shield", azure: "WAF / DDoS Protection", gcp: "Cloud Armor", portable: "—", kw: ["waf", "ddos", "shield", "cloud armor", "firewall"] },
  // identity / security
  { cat: "Identity", cap: "Workload identity", tier: "T0", aws: "IAM Roles / IRSA", azure: "Managed Identities / Workload ID", gcp: "Workload Identity", portable: "SPIFFE/SPIRE", kw: ["workload identity", "irsa", "spiffe", "managed identity"] },
  { cat: "Identity", cap: "Directory / SSO", tier: "T1", aws: "IAM Identity Center", azure: "Entra ID", gcp: "Cloud Identity", portable: "federated IdP (Entra/Okta)", kw: ["sso", "entra", "active directory", "okta", "directory", "identity center"] },
  { cat: "Security", cap: "Secrets", tier: "T1", aws: "Secrets Manager", azure: "Key Vault", gcp: "Secret Manager", portable: "Vault", kw: ["secrets", "key vault", "secret manager", "vault"] },
  { cat: "Security", cap: "Key management", tier: "T1", aws: "KMS / CloudHSM", azure: "Key Vault / Managed HSM", gcp: "Cloud KMS / HSM", portable: "—", kw: ["kms", "encryption", "hsm", "cmek", "key management"] },
  { cat: "Security", cap: "Policy-as-code", tier: "T0", aws: "SCPs / Cedar + OPA", azure: "Azure Policy + OPA", gcp: "Org Policy + OPA/Gatekeeper", portable: "OPA / Gatekeeper", kw: ["policy-as-code", "opa", "gatekeeper", "guardrail", "scp", "org policy"] },
  { cat: "Security", cap: "CSPM / posture", tier: "T1", aws: "Security Hub / GuardDuty", azure: "Defender for Cloud", gcp: "Security Command Center", portable: "Wiz / Prisma (3rd-party)", kw: ["cspm", "security hub", "guardduty", "defender", "security command", "posture"] },
  // platform eng
  { cat: "Platform", cap: "IaC", tier: "T0", aws: "CloudFormation / CDK", azure: "Bicep / ARM", gcp: "Deployment Manager", portable: "Terraform / OpenTofu", kw: ["terraform", "iac", "cloudformation", "bicep", "infrastructure as code", "opentofu"] },
  { cat: "Platform", cap: "CI/CD", tier: "T0", aws: "CodePipeline / CodeBuild", azure: "Azure DevOps / GitHub", gcp: "Cloud Build", portable: "GitHub Actions / GitLab", kw: ["ci/cd", "cicd", "pipeline", "codepipeline", "cloud build", "github actions", "gitlab"] },
  { cat: "Platform", cap: "GitOps", tier: "T0", aws: "—", azure: "—", gcp: "Config Sync", portable: "ArgoCD / Flux", kw: ["gitops", "argocd", "flux", "config sync"] },
  { cat: "Platform", cap: "Observability", tier: "T0", aws: "CloudWatch / X-Ray", azure: "Monitor / App Insights", gcp: "Cloud Operations", portable: "OpenTelemetry + Grafana", kw: ["observability", "cloudwatch", "monitoring", "grafana", "opentelemetry", "tracing", "logging"] },
  // integration
  { cat: "Integration", cap: "Pub/sub messaging", tier: "T1", aws: "SNS / EventBridge", azure: "Event Grid / Service Bus", gcp: "Pub/Sub", portable: "Kafka / NATS", kw: ["sns", "eventbridge", "service bus", "messaging", "event grid"] },
  { cat: "Integration", cap: "Workflow orchestration", tier: "T1", aws: "Step Functions", azure: "Logic Apps / Durable Functions", gcp: "Workflows", portable: "Temporal / Airflow", kw: ["step functions", "logic apps", "workflow", "temporal", "airflow", "orchestration"] },
  // finops
  { cat: "FinOps", cap: "Cost data export", tier: "T1", aws: "CUR", azure: "Cost Management export", gcp: "Billing → BigQuery", portable: "FOCUS spec", kw: ["cost export", "cur", "billing export", "focus", "chargeback", "showback"] },
];

/* The eight landing-zone capabilities every cloud must deliver at parity. */
const LANDING_ZONE = [
  { cap: "Org hierarchy", aws: "Organizations / OUs (Control Tower)", azure: "Management Groups (CAF)", gcp: "Org + folders" },
  { cap: "Account/sub/project vending", aws: "Account Factory", azure: "Subscription vending", gcp: "Project factory" },
  { cap: "Network baseline", aws: "Transit Gateway hub", azure: "Virtual WAN hub", gcp: "Shared VPC + NCC" },
  { cap: "Identity baseline", aws: "IAM Identity Center + federation", azure: "Entra ID + PIM", gcp: "Cloud Identity + Workload ID" },
  { cap: "Guardrails", aws: "SCPs + Config", azure: "Azure Policy", gcp: "Org Policy" },
  { cap: "Security baseline", aws: "Security Hub / GuardDuty", azure: "Defender for Cloud", gcp: "SCC" },
  { cap: "Logging baseline", aws: "CloudTrail → central", azure: "Diagnostic → Log Analytics", gcp: "Logging sinks" },
  { cap: "FinOps baseline", aws: "CUR + tags/budgets", azure: "Cost Mgmt + tags", gcp: "Billing export + labels" },
];

const CLOUDS = { aws: "AWS", azure: "Azure", gcp: "GCP", multi: "Multi-cloud" };
const TIER_META = {
  T0: { cls: "g", label: "T0 portable", verb: "Portable substrate — stays cloud-agnostic." },
  T1: { cls: "y", label: "T1 abstract", verb: "Abstract behind an internal interface + adapter." },
  T2: { cls: "r", label: "T2 native",  verb: "Native; accept lock-in only for real value." },
};

/* ----------------------------------------------------------------------
 * 5. Analysis — turn a free-text query into a structured plan input
 * -------------------------------------------------------------------- */
function analyze(query) {
  const q = (query || "").toLowerCase();
  const hits = (kws) => kws.some((k) => q.includes(k));

  const drivers = DRIVERS.filter((d) => hits(d.kw));
  const services = SERVICES.filter((s) => hits(s.kw));

  // Score each 8R by keyword-hit count; most-hit wins, else default Replatform.
  let rStrategy = R_STRATEGIES
    .map((r) => ({ r, score: r.kw.filter((k) => q.includes(k)).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)[0]?.r;
  if (!rStrategy) rStrategy = { r: "Replatform", why: "Default when no explicit signal — move to managed services, optimise lightly. Confirm via the four assessments in Phase 1." };

  // Workload name: leading clause, stripped of the action verb and cut at
  // the first connector word or punctuation (dash, comma, semicolon, period).
  let workload = (query || "").trim();
  workload = workload.replace(/^(modernize|migrate|move|transform|rationali[sz]e|assess|reduce|re-?architect|rebuild|replatform|rehost|replace|refactor|retire|retain)\s+/i, "");
  workload = workload.replace(/\s+\b(to|onto|into|for|on|using|with|by|across|that)\b.*$/i, "");
  workload = workload.split(/[—–\-;,.]/)[0].trim();
  if (!workload || workload.length < 3) workload = "the target workload";

  const emphasised = new Set();
  drivers.forEach((d) => d.phases.forEach((p) => emphasised.add(p)));

  return { query, drivers, services, rStrategy, workload, emphasised };
}

/* ----------------------------------------------------------------------
 * 6. Rendering
 * -------------------------------------------------------------------- */
function el(html) { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstChild; }
function chip(text, cls) { return `<span class="t ${cls || ""}">${text}</span>`; }
function esc(s) { return String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c])); }

function renderSummary(a, cloud) {
  const drv = a.drivers.length
    ? a.drivers.map((d) => chip(d.label)).join("")
    : chip("General modernization", "");
  return `
    <div class="eyebrow">Interpreted request</div>
    <h2 style="margin-top:4px">${esc(a.workload)}</h2>
    <div class="tags">${chip("Target: " + CLOUDS[cloud], "g")}${chip("Likely 8R: " + a.rStrategy.r, "")}</div>
    <p class="muted" style="margin:6px 0 0">${esc(a.rStrategy.why)}</p>
    <div style="margin-top:12px"><b style="font-size:13px">Detected drivers</b><div class="tags">${drv}</div></div>
  `;
}

function renderProgram(a) {
  const items = PHASES.map((p) => {
    const hot = a.emphasised.has(p.n);
    const agents = p.agents.map((x) => `<code>${x}</code>`).join(" ");
    const gate = p.gate ? `<div class="tags" style="margin-top:8px">${chip("⛬ gate: " + p.gate, "r")}</div>` : "";
    const flag = hot ? `<span class="t g" style="margin-left:8px">priority for this goal</span>` : "";
    return `
      <li${hot ? ' class="hot"' : ""}>
        <b>Phase ${p.n} — ${esc(p.name)}${flag}</b>
        <span class="muted">${esc(p.goal)}</span>
        <div style="margin-top:6px"><b style="font-size:12.5px">Owning agents</b><br>${agents}</div>
        <div style="margin-top:6px"><b style="font-size:12.5px">Deliverables</b> <span class="muted">${p.deliverables.map(esc).join(" · ")}</span></div>
        ${gate}
      </li>`;
  }).join("");
  return `<ol class="steps program">${items}</ol>`;
}

function renderValidation(a, cloud) {
  // Which services to validate: detected ones, else a representative core set.
  let rows = a.services;
  let scoped = true;
  if (rows.length === 0) {
    scoped = false;
    const coreCaps = ["Managed Kubernetes", "Relational (managed)", "Object storage", "Workload identity", "Secrets", "IaC", "Observability"];
    rows = SERVICES.filter((s) => coreCaps.includes(s.cap));
  }

  const table = rows.map((s) => {
    const t = TIER_META[s.tier];
    const target = cloud === "multi" ? (s.portable !== "—" ? s.portable : "no portable option") : s[cloud];
    return `<tr>
      <td><b>${esc(s.cap)}</b><br><span class="muted" style="font-size:12px">${s.cat}</span></td>
      <td>${chip(t.label, t.cls)}</td>
      <td>${esc(target)}</td>
      <td class="muted">${esc(s.portable)}</td>
    </tr>`;
  }).join("");

  // Findings
  const findings = [];
  if (cloud === "multi") {
    const t2 = rows.filter((s) => s.tier === "T2" && s.portable === "—");
    if (t2.length) findings.push({ cls: "warn", label: "Lock-in blocks multi-cloud", body: `No portable equivalent for: ${t2.map((s) => s.cap).join(", ")}. Either accept single-cloud for these, or redesign onto a portable substrate before committing to multi-cloud.` });
    const t1 = rows.filter((s) => s.tier === "T1" && s.portable !== "—");
    if (t1.length) findings.push({ cls: "note", label: "Abstract these (T1)", body: `Place an internal interface + adapter in front of: ${t1.map((s) => s.cap).join(", ")}. Use the portable choice so a second cloud is a swap, not a rewrite.` });
    const t0 = rows.filter((s) => s.tier === "T0");
    if (t0.length) findings.push({ cls: "tip", label: "Already portable (T0)", body: `${t0.map((s) => s.cap).join(", ")} run on an open substrate — keep them that way and they carry across clouds for free.` });
  } else {
    const t2 = rows.filter((s) => s.tier === "T2");
    if (t2.length) findings.push({ cls: "warn", label: "Native lock-in on " + CLOUDS[cloud], body: `${t2.map((s) => `${s.cap} (${s[cloud]})`).join(", ")} are T2 — high value but hard to leave. Justify each in an ADR; record the exit cost.` });
    findings.push({ cls: "tip", label: "Standardise the portable layer", body: `Wherever a portable choice exists, prefer it even on a single cloud — it keeps the ` + CLOUDS[cloud] + ` build optionable later.` });
  }
  if (a.drivers.some((d) => d.id === "comp")) {
    findings.push({ cls: "warn", label: "Residency / sovereignty constraint detected", body: "Constraints win over capability fit. Pin region + data-residency before service selection, and route the decision through the governance-council (Data/Security board)." });
  }
  if (a.drivers.some((d) => d.id === "ai")) {
    findings.push({ cls: "note", label: "Keep the model layer portable", body: "Foundation-model APIs are T2 per cloud. Pin model IDs (e.g. claude-opus-4-8) behind the model-router so the provider is swappable across Bedrock / Vertex / Foundry." });
  }

  const findHtml = findings.map((f) => `
    <div class="callout ${f.cls}"><div class="label">${esc(f.label)}</div>${esc(f.body)}</div>`).join("");

  const scopeNote = scoped
    ? `<p class="muted">Validating the ${rows.length} service(s) detected in your request against <b>${CLOUDS[cloud]}</b>.</p>`
    : `<p class="muted">No specific services named — showing a representative core-capability check against <b>${CLOUDS[cloud]}</b>. Name technologies in your query (e.g. "Kafka", "Spanner", "RAG") for a targeted validation.</p>`;

  const lz = LANDING_ZONE.map((c) => `<tr><td><b>${esc(c.cap)}</b></td><td>${esc(cloud === "multi" ? "all three at parity" : c[cloud])}</td></tr>`).join("");

  return `
    ${scopeNote}
    <table>
      <thead><tr><th>Capability</th><th>Portability</th><th>${cloud === "multi" ? "Portable target" : CLOUDS[cloud] + " service"}</th><th>Portable choice</th></tr></thead>
      <tbody>${table}</tbody>
    </table>
    <h3>Findings</h3>
    ${findHtml}
    <h3>Landing-zone parity check</h3>
    <p class="muted">Phase 4 must deliver these eight baseline capabilities before any workload lands.</p>
    <table><thead><tr><th>Landing-zone capability</th><th>${cloud === "multi" ? "Requirement" : CLOUDS[cloud]}</th></tr></thead><tbody>${lz}</tbody></table>
  `;
}

/* Markdown export mirroring the planner agent's structured output. */
function toMarkdown(a, cloud) {
  const lines = [];
  lines.push(`# Transformation Program — ${a.workload}`);
  lines.push("");
  lines.push(`- **Target cloud:** ${CLOUDS[cloud]}`);
  lines.push(`- **Likely 8R strategy:** ${a.rStrategy.r} — ${a.rStrategy.why}`);
  lines.push(`- **Drivers:** ${a.drivers.length ? a.drivers.map((d) => d.label).join(", ") : "general modernization"}`);
  lines.push("");
  lines.push("## Program steps (Phase 0–9)");
  PHASES.forEach((p) => {
    lines.push(`\n### Phase ${p.n} — ${p.name}${a.emphasised.has(p.n) ? " *(priority)*" : ""}`);
    lines.push(`${p.goal}`);
    lines.push(`- Owning agents: ${p.agents.join(", ")}`);
    lines.push(`- Deliverables: ${p.deliverables.join("; ")}`);
    if (p.gate) lines.push(`- Gate: ${p.gate}`);
  });
  const rows = a.services.length ? a.services : SERVICES.filter((s) => ["Managed Kubernetes", "Relational (managed)", "Object storage", "Workload identity", "Secrets", "IaC", "Observability"].includes(s.cap));
  lines.push(`\n## Cloud validation (${CLOUDS[cloud]})`);
  rows.forEach((s) => {
    const target = cloud === "multi" ? s.portable : s[cloud];
    lines.push(`- ${s.cap} [${s.tier}] → ${target}  (portable: ${s.portable})`);
  });
  return lines.join("\n");
}

/* ----------------------------------------------------------------------
 * 7. Wire-up
 * -------------------------------------------------------------------- */
let lastAnalysis = null, lastCloud = "gcp";

function run() {
  const query = document.getElementById("q").value;
  const cloud = document.querySelector('input[name="cloud"]:checked').value;
  if (!query.trim()) { document.getElementById("q").focus(); return; }
  const a = analyze(query);
  lastAnalysis = a; lastCloud = cloud;

  document.getElementById("summary").innerHTML = renderSummary(a, cloud);
  document.getElementById("program").innerHTML = renderProgram(a);
  document.getElementById("validation").innerHTML = renderValidation(a, cloud);
  document.getElementById("results").style.display = "block";
  document.getElementById("results").scrollIntoView({ behavior: "smooth", block: "start" });
}

function copyMd() {
  if (!lastAnalysis) return;
  const md = toMarkdown(lastAnalysis, lastCloud);
  navigator.clipboard.writeText(md).then(() => {
    const b = document.getElementById("copyBtn");
    const old = b.textContent; b.textContent = "Copied ✓";
    setTimeout(() => (b.textContent = old), 1600);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("go").addEventListener("click", run);
  document.getElementById("copyBtn").addEventListener("click", copyMd);
  document.getElementById("q").addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") run();
  });
  document.querySelectorAll("[data-example]").forEach((b) =>
    b.addEventListener("click", () => { document.getElementById("q").value = b.dataset.example; run(); }));
});

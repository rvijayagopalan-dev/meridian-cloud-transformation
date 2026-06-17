# MCP Tool Bindings

> **Version:** 1.0 &nbsp;·&nbsp; **Last updated:** 2026-06-16 &nbsp;·&nbsp; **Status:** Living reference

The [agent definitions](../.claude/agents/README.md) use only built-in tools (`Read`, `Grep`, `Glob`, `Bash`) so they load and run as-is. To make them act on **real enterprise systems**, bind MCP servers. This document maps each MCP server (declared in [`../.mcp.json`](../.mcp.json)) to the agents that consume it.

> ⚠️ The URLs in `.mcp.json` are placeholders (`REPLACE-ME.example.com`). Point them at your real endpoints and supply the referenced env vars before running against live infrastructure. Secrets come from environment variables — never hardcode them.

## Server → agent map

| MCP server | Purpose | Primary consumers |
| ---------- | ------- | ----------------- |
| `knowledge-graph` | Read/write the traceability knowledge graph (nodes + edges) | [traceability](../.claude/agents/traceability.md), [knowledge-rag](../.claude/agents/knowledge-rag.md), [memory](../.claude/agents/memory.md), [requirements-management](../.claude/agents/requirements-management.md) |
| `vector-store` | Embeddings + semantic retrieval | [knowledge-rag](../.claude/agents/knowledge-rag.md), [ai-platform](../.claude/agents/ai-platform.md), [ai-governance](../.claude/agents/ai-governance.md) |
| `terraform` | `plan`/`validate`/`apply` IaC | all 7 platform-build agents, [verifier](../.claude/agents/verifier.md) |
| `gcp` | GCP resource inventory + provisioning | [discovery](../.claude/agents/discovery.md), [landing-zone-network](../.claude/agents/landing-zone-network.md), [compute-gke](../.claude/agents/compute-gke.md), [security-zero-trust](../.claude/agents/security-zero-trust.md) |
| `bigquery-finops` | Billing export + cost analytics | [finops](../.claude/agents/finops.md), [okr-scorecard](../.claude/agents/okr-scorecard.md), [data-platform](../.claude/agents/data-platform.md) |
| `github` | Repos, branches, PRs (GitOps) | [developer-platform](../.claude/agents/developer-platform.md), [migration-factory](../.claude/agents/migration-factory.md), [adr-authoring](../.claude/agents/adr-authoring.md) |
| `ticketing` | Work items, approvals, audit trail | [transformation-orchestrator](../.claude/agents/transformation-orchestrator.md), [human-in-the-loop](../.claude/agents/human-in-the-loop.md), [change-management](../.claude/agents/change-management.md) |

## How to bind a server to an agent

Add the MCP tool names to an agent's `tools:` frontmatter. MCP tools follow the naming convention `mcp__<server>__<tool>`. Example for the traceability agent:

```yaml
---
name: traceability
tools: Read, Write, Grep, Glob, mcp__knowledge-graph__upsert_node, mcp__knowledge-graph__upsert_edge, mcp__knowledge-graph__query
model: sonnet
---
```

Keep the built-in tools — the MCP tools are additive. Only grant each agent the tools it actually needs (least privilege; mirrors what [agent-identity](../.claude/agents/agent-registry.md) and [policy-guardrail](../.claude/agents/policy-guardrail.md) enforce conceptually).

## Permissions

Pre-allow the read-only MCP calls in `.claude/settings.json` to reduce prompts; require approval for write/apply calls (provisioning, PRs, graph writes) so they flow through the same human-gate the agents describe. Example shape:

```json
{
  "permissions": {
    "allow": [
      "mcp__knowledge-graph__query",
      "mcp__gcp__list_*",
      "mcp__bigquery-finops__query"
    ],
    "ask": [
      "mcp__terraform__apply",
      "mcp__github__create_pull_request",
      "mcp__knowledge-graph__upsert_*"
    ]
  }
}
```

## Notes

- **Self-hosted vs hosted servers** — `terraform`, `gcp`, and `github` here run as local stdio servers (`command`/`args`); `knowledge-graph`, `vector-store`, `bigquery-finops`, and `ticketing` are remote HTTP servers. Adjust to your deployment.
- **Credentials** — the build agents (Terraform/GCP) rely on `GOOGLE_APPLICATION_CREDENTIALS`; scope that service account minimally and per environment, consistent with [security-zero-trust](../.claude/agents/security-zero-trust.md).
- **Verification** — [verifier](../.claude/agents/verifier.md) needs the `terraform` server to run real `plan`/`validate` rather than reasoning about IaC.

See also: [AGENTS.md](./AGENTS.md) · [agent definitions](../.claude/agents/README.md) · [worked example](./example_walkthrough.md).

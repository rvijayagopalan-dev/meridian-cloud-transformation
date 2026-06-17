<#
  Regenerates the grouped, browsable agent view (this folder) from the canonical
  flat runtime folder at ../.claude/agents/.

  Canonical source of truth = ..\.claude\agents (flat).
  This script is the only thing that should write the grouped subfolders below.

  Usage (from anywhere):
      pwsh -File <repo>\agents\regenerate.ps1
  or from this folder:
      .\regenerate.ps1
#>

$ErrorActionPreference = 'Stop'
$here   = $PSScriptRoot
$source = Resolve-Path (Join-Path $here '..\.claude\agents')

# group -> agent names (without .md). Edit here when adding/moving agents.
$groups = [ordered]@{
  'enablement\cognitive'                  = 'planner','critic-evaluator','verifier','consensus'
  'enablement\knowledge-memory'           = 'knowledge-rag','memory','ontology'
  'enablement\mesh-routing'               = 'agent-registry','model-router','cloud-router'
  'enablement\safety-governance'          = 'policy-guardrail','human-in-the-loop'
  'enablement\observability'              = 'agent-observability'
  'domain\orchestration-control-plane'    = 'transformation-orchestrator','traceability','governance-arb','governance-council'
  'domain\discovery-assessment'           = 'discovery','business-criticality','technical-debt','cloud-readiness','ai-readiness'
  'domain\strategy-architecture'          = 'strategy-business-case','business-architecture','enterprise-architecture','data-architecture','requirements-management','rationalization-8r','solution-architecture','adr-authoring','migration-planning'
  'domain\platform-build'                 = 'landing-zone-network','security-zero-trust','compute-gke','developer-platform','data-platform','integration','ai-platform'
  'domain\operations-finops-compliance'   = 'observability-sre','finops','compliance','migration-factory','ai-governance','validation-cutover'
  'domain\change-value'                   = 'operating-model','change-management','okr-scorecard'
}

# wipe and rebuild only the two tier roots; leave README.md and this script alone
foreach ($tier in 'enablement','domain') {
  $p = Join-Path $here $tier
  if (Test-Path $p) { Remove-Item $p -Recurse -Force }
}

$count = 0
foreach ($g in $groups.Keys) {
  $dst = Join-Path $here $g
  New-Item -ItemType Directory -Force -Path $dst | Out-Null
  foreach ($name in $groups[$g]) {
    $src = Join-Path $source "$name.md"
    if (-not (Test-Path $src)) { throw "Missing source agent: $src" }
    Copy-Item $src $dst
    $count++
  }
}

# verify nothing in source was left unmapped
$mapped = ($groups.Values | ForEach-Object { $_ }) | Sort-Object -Unique
$actual = Get-ChildItem -Path $source -Filter *.md |
          Where-Object { $_.Name -ne 'README.md' } |
          ForEach-Object { $_.BaseName } | Sort-Object -Unique
$unmapped = $actual | Where-Object { $_ -notin $mapped }
if ($unmapped) { throw "Unmapped agents in source (add them to a group): $($unmapped -join ', ')" }

Write-Host "Regenerated grouped view: $count agents across $($groups.Count) groups."

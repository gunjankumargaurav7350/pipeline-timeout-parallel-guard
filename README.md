# Pipeline Parallel Job & Timeout Limit Automation

Prevents a single hung Terraform/Docker job from holding a parallel runner slot for the 6-hour default timeout by enforcing explicit `timeout-minutes` / `timeoutInMinutes` in PRs and cancelling stuck runtime jobs.

![Architecture & Pipeline Flow](./docs/architecture-pipeline-flow.svg)

## Run Locally
```powershell
node tests/test-timeout-guard.js
node scripts/check-yaml-timeouts.js .github/workflows/timeout-guard.yml
./scripts/Stop-HungPipelineJobs.ps1 -DryRun
```

- [High-Level Design (HLD)](./docs/HLD.md)
- [Low-Level Design (LLD)](./docs/LLD.md)

# Parallel Job Time-Limit & Hung Pipeline Guard

Static + runtime CI guardrail that verifies every GitHub Actions / Azure Pipelines YAML declares explicit `timeout-minutes` / `timeoutInMinutes` limits and cancels hung in-progress builds before they exhaust self-hosted parallel agent slots.

## Repository Layout

```text
.
├── .github/workflows/timeout-guard.yml
├── azure-pipelines.yml
├── docs/
│   ├── HLD.md
│   ├── LLD.md
│   └── architecture-pipeline-flow.svg
├── scripts/
│   ├── Stop-HungPipelineJobs.ps1
│   └── check-yaml-timeouts.js
└── tests/
    └── test-timeout-guard.js
```

![Architecture & Pipeline Flow](./docs/architecture-pipeline-flow.svg)

## Prerequisites

- **Node.js** `20+`
- **PowerShell** `7+` (or Windows PowerShell `5.1`)

## Step-by-Step Execution Guide

1. **Clone the repository**
   ```bash
   git clone https://github.com/gunjankumargaurav7350/pipeline-timeout-parallel-guard.git
   cd pipeline-timeout-parallel-guard
   ```

2. **Check syntax and run unit tests**
   ```bash
   node --check scripts/check-yaml-timeouts.js
   node tests/test-timeout-guard.js
   ```

3. **Lint any GitHub Actions or Azure DevOps YAML for missing/excessive timeouts**
   ```bash
   node scripts/check-yaml-timeouts.js .github/workflows/timeout-guard.yml
   node scripts/check-yaml-timeouts.js azure-pipelines.yml
   ```

4. **Test the hung-job cancellation guard in Dry-Run mode**
   ```powershell
   ./scripts/Stop-HungPipelineJobs.ps1 -MaxRuntimeMinutes 45 -DryRun
   ```

5. **Run the hung-job guard Live**
   ```powershell
   ./scripts/Stop-HungPipelineJobs.ps1 -MaxRuntimeMinutes 45
   ```

6. **Run in CI/CD**
   - [.github/workflows/timeout-guard.yml](./.github/workflows/timeout-guard.yml) and [azure-pipelines.yml](./azure-pipelines.yml) enforce timeout compliance on every push and pull request.

## Design Docs
- [High-Level Design (HLD)](./docs/HLD.md)
- [Low-Level Design (LLD)](./docs/LLD.md)

# Low-Level Design — Parallel Job Time Limit Automation

- `scripts/check-yaml-timeouts.js`: Parses workflow YAML for `timeout-minutes:`, rejecting missing or oversized timeouts.
- `scripts/Stop-HungPipelineJobs.ps1`: Evaluates running job elapsed minutes against `-MaxRuntimeMinutes` and cancels hung runs to free parallel concurrency.

```mermaid
sequenceDiagram
    autonumber
    participant PR as Workflow PR
    participant CI as timeout-guard.yml (15m)
    participant JS as check-yaml-timeouts.js
    participant PS as Stop-HungPipelineJobs.ps1
    PR->>CI: Validate pipeline YAML
    CI->>JS: Verify timeout-minutes <= 60
    CI->>PS: Dry-run hung job sweep
```

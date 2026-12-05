# High-Level Design — Parallel Job Time Limit Automation

![Architecture & Pipeline Flow](./architecture-pipeline-flow.svg)

```mermaid
flowchart LR
    PR["Pipeline YAML PR"] --> LINT["check-yaml-timeouts.js (<= 60m)"]
    RUN["Active Parallel Jobs"] --> WATCH["Stop-HungPipelineJobs.ps1 (> 45m)"]
    WATCH --> FREE["Cancel Hung Job & Free Runner Slot"]
```

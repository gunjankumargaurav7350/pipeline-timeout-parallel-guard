[CmdletBinding()]
param(
    [int]$MaxRuntimeMinutes = 45,
    [switch]$DryRun
)
Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$sampleRunningJobs = @(
    @{ id = 9001; pipeline = "tf-plan-uat"; elapsedMinutes = 62 },
    @{ id = 9002; pipeline = "unit-tests"; elapsedMinutes = 4 }
)

foreach ($job in $sampleRunningJobs) {
    if ($job.elapsedMinutes -gt $MaxRuntimeMinutes) {
        Write-Host "[HUNG] Job $($job.id) ($($job.pipeline)) running $($job.elapsedMinutes)m > $MaxRuntimeMinutes`m limit. Action: Cancel (DryRun=$DryRun)."
    } else {
        Write-Host "[OK] Job $($job.id) ($($job.pipeline)) within limit ($($job.elapsedMinutes)m)."
    }
}

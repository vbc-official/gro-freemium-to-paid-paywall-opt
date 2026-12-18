<#
.SYNOPSIS
PowerShell runner for standalone skill repository gro-freemium-to-paid-paywall-opt.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/gro-freemium-to-paid-paywall-opt'
)

$ErrorActionPreference = 'Stop'
$SkillId = '337'
$SkillSlug = 'gro-freemium-to-paid-paywall-opt'
$RepoUrl = 'https://github.com/vbc-official/gro-freemium-to-paid-paywall-opt.git'

$RequiredInputs = @(
    @{ Field = 'Free vs. Paid Feature Usage Data'; Detail = 'Feature adoption rates, usage distributions (p50, p75, p90), and correlation with paid upgrades.' },
    @{ Field = 'Current Conversion Funnel'; Detail = 'Free-to-Trial, Trial-to-Paid, and Free-to-Paid conversion rates by cohort and acquisition source.' },
    @{ Field = 'Pricing & Tier Structure'; Detail = 'Current plan names, price points, billing intervals (monthly/annual), and gated limits.' },
    @{ Field = 'Retention & Support Feedback'; Detail = 'D30 free-user retention rate and top cancellation or upgrade-hesitation survey responses.' }
)
$Checklist = @(
    'Usage percentile audit and recommended free-tier quota thresholds.',
    'Feature-gating matrix (Free vs. Pro vs. Team).',
    'Contextual paywall UI copy and trigger-timing specification.',
    'Reverse-trial email/in-app lifecycle sequence.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Optimizing Freemium Limits, Trial Prompts, and Upgrade Paywalls'
            Category = 'Growth, Paid Ads & CRO'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}

<#
.SYNOPSIS
PowerShell runner for standalone skill repository sal-voice-of-customer-product-bridge.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/sal-voice-of-customer-product-bridge'
)

$ErrorActionPreference = 'Stop'
$SkillId = '372'
$SkillSlug = 'sal-voice-of-customer-product-bridge'
$RepoUrl = 'https://github.com/vbc-official/sal-voice-of-customer-product-bridge.git'

$RequiredInputs = @(
    @{ Field = 'CRM Closed-Lost & Churn Data'; Detail = 'Deals lost and accounts churned with product-gap tags and associated ARR.' },
    @{ Field = 'Support & CS Feedback Tags'; Detail = 'Categorized feature requests, workaround friction, and bug themes from tickets/QBRs.' },
    @{ Field = 'Customer Segment Weights'; Detail = 'ICP tier and strategic segment tags so non-ICP noise does not skew roadmap.' },
    @{ Field = 'Product Planning Cadence'; Detail = 'Quarterly roadmap review dates and Product Manager domain owners.' }
)
$Checklist = @(
    'Unified VoC intake schema capturing Problem, Workaround, ICP Tier, and ARR.',
    'ARR-weighted Top 10 Product Gap & Friction dashboard.',
    'Quarterly VoC Executive Synthesis deck with customer call clips.',
    'Closed-loop release notification workflow for Sales, CS, and requesting customers.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Quantifying Support and Sales Feedback for Product Prioritization'
            Category = 'Sales, CRM & Customer Success'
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

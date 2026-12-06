[CmdletBinding()]
param()
$ErrorActionPreference = 'Stop'
$project = Split-Path -Parent $PSScriptRoot
$source = Join-Path $project '.design/logo-design'
foreach ($file in @('SKILL.md','assets/library/catalog.json','scripts/svg_audit.py','scripts/concept_sheet.py','TRADEMARKS.md')) {
    if (-not (Test-Path -LiteralPath (Join-Path $source $file) -PathType Leaf)) {
        throw "Missing logo-design resource: $file. Restore the pinned skill from the project."
    }
}
$entry = Join-Path $project '.agents/skills/logo-design/SKILL.md'
$expected = [IO.File]::ReadAllText((Join-Path $PSScriptRoot 'logo-design-entry.md'))
if (Test-Path -LiteralPath $entry -PathType Leaf) {
    if (([IO.File]::ReadAllText($entry).Replace([Environment]::NewLine, [string][char]10)).TrimEnd() -ne ($expected.Replace([Environment]::NewLine, [string][char]10)).TrimEnd()) {
        throw "The existing logo-design entry differs. Its contents were preserved."
    }
} else {
    [void][IO.Directory]::CreateDirectory((Split-Path -Parent $entry))
    [IO.File]::WriteAllText($entry, $expected, [Text.UTF8Encoding]::new($false))
}
Write-Host 'Verified the logo-design project entry and its bundled resources.'

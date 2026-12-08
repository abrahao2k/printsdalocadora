$ErrorActionPreference = 'Stop'

$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$imagesFolder = Join-Path $projectRoot 'imagens'
$catalogPath = Join-Path $imagesFolder 'catalogo.json'

$entries = @(
    Get-ChildItem -LiteralPath $imagesFolder -File -Filter '*.png' |
    Sort-Object Name |
    ForEach-Object {
        if ($_.BaseName -match '^(\d+)[ _-]+(.+)$') {
            $jsonFile = ConvertTo-Json -InputObject $_.Name -Compress
            $jsonNumber = ConvertTo-Json -InputObject $Matches[1] -Compress
            $jsonTitle = ConvertTo-Json -InputObject $_.BaseName -Compress
            '  {"file": ' + $jsonFile + ', "number": ' + $jsonNumber + ', "title": ' + $jsonTitle + '}'
        }
    }
)

if ($entries.Count -eq 0) {
    throw "No numbered PNG comics were found in $imagesFolder"
}

$json = "[`n" + ($entries -join ",`n") + "`n]"
Set-Content -LiteralPath $catalogPath -Value $json -Encoding utf8
Write-Host "Wrote $($entries.Count) comics to $catalogPath"

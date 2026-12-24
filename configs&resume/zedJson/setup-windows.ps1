# Run from PowerShell after cloning this repository on Windows.
$ErrorActionPreference = "Stop"
$zedDir = Join-Path $env:APPDATA "Zed"
New-Item -ItemType Directory -Force -Path $zedDir | Out-Null

foreach ($name in @("settings.json", "keymap.json", "sql-formatter.json")) {
  $target = Join-Path $zedDir $name
  if (Test-Path $target) {
    throw "$target already exists. Back it up or merge it manually before rerunning."
  }
}

$settings = Get-Content -Raw (Join-Path $PSScriptRoot "settings.json")
$settings = $settings -replace '/home/t/\.local/share/zed/languages/ruff/[^"]+/ruff', 'ruff'
$sqlConfig = (Join-Path $zedDir "sql-formatter.json").Replace('\', '/')
$settings = $settings.Replace('/home/t/.config/zed/sql-formatter.json', $sqlConfig)
$settings = $settings.Replace('$BUFFER_PATH', '{buffer_path}')
$keymap = (Get-Content -Raw (Join-Path $PSScriptRoot "keymap.json")).Replace('"cmd-', '"secondary-')

$utf8 = New-Object System.Text.UTF8Encoding $false
[System.IO.File]::WriteAllText((Join-Path $zedDir "settings.json"), $settings, $utf8)
[System.IO.File]::WriteAllText((Join-Path $zedDir "keymap.json"), $keymap, $utf8)
Copy-Item (Join-Path $PSScriptRoot "sql-formatter.json") $zedDir
Write-Host "Zed files installed in $zedDir. Install the extensions and formatter tools listed in README.md."

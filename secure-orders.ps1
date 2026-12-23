# Applies secure_order_tracking.sql using SUPABASE_ACCESS_TOKEN (User env var).
# Run:  powershell -ExecutionPolicy Bypass -File .\secure-orders.ps1
$ErrorActionPreference = "Stop"
$sb = [Environment]::GetEnvironmentVariable("SUPABASE_ACCESS_TOKEN", "User")
if (-not $sb) { throw "SUPABASE_ACCESS_TOKEN is not set." }
$sql  = [IO.File]::ReadAllText((Join-Path $PSScriptRoot "secure_order_tracking.sql"), [Text.Encoding]::UTF8)
$body = @{ query = $sql } | ConvertTo-Json -Compress
Invoke-RestMethod -Method Post -Uri "https://api.supabase.com/v1/projects/jscqbthvvzmxjqcfkssx/database/query" `
  -Headers @{ Authorization = "Bearer $sb" } -ContentType "application/json; charset=utf-8" `
  -Body ([Text.Encoding]::UTF8.GetBytes($body)) | Out-Null
Write-Host "Done: orders and payments are no longer publicly readable."

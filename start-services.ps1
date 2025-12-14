$services = @("discovery-service", "gateway-service", "compte-service", "transaction-service", "reporting-service")
$root = Get-Location

foreach ($service in $services) {
    $itemPath = Join-Path $root $service
    if (Test-Path $itemPath) {
        Write-Host "Starting $service..."
        Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$itemPath'; mvn spring-boot:run"
    }
    else {
        Write-Error "Directory $service not found!"
    }
}

Write-Host "All services launch commands issued."

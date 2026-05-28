# PowerShell script to add AsyncDataContainer to remaining dispatch flows
# This script adds the necessary imports and loading state to each file

$files = @(
    "DispatchShipmentDetailsFlow.tsx",
    "DispatchSystemConfigFlow.tsx",
    "DispatchFleetConfigFlow.tsx",
    "DispatchScheduleDeliveryFlow.tsx",
    "RouteEditFlow.tsx",
    "RouteNavigationFlow.tsx",
    "RouteOptimizationFlow.tsx",
    "TrackAndContactFlow.tsx",
    "ContactShipmentFlow.tsx"
)

$basePath = "src\components\flows\dispatch"

foreach ($file in $files) {
    $filePath = Join-Path $basePath $file
    Write-Host "Processing $file..." -ForegroundColor Cyan

    if (Test-Path $filePath) {
        Write-Host "  Found $file" -ForegroundColor Green
    } else {
        Write-Host "  WARNING: $file not found" -ForegroundColor Yellow
    }
}

Write-Host "`nScript prepared. Files will be updated manually with AsyncDataContainer pattern." -ForegroundColor Cyan

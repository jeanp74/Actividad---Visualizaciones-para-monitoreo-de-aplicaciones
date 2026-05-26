# generar_trafico.ps1

$urlBase = "http://localhost:3000"

$endpoints = @(
    "/",
    "/api/productos",
    "/api/productos/rapidos",
    "/api/productos/lentos",
    "/api/productos/error",
    "/metrics"
)

$total = 10000

# =========================
# CONFIGURACIÓN DEL DELAY
# =========================

# true = delay random
# false = delay fijo
$usarDelayRandom = $false

# Delay fijo (ms)
$delayFijo = 100

# Delay random (ms)
$delayMin = 0
$delayMax = 4000

# =========================

for ($i = 1; $i -le $total; $i++) {

    $endpoint = $endpoints | Get-Random

    try {
        $response = Invoke-WebRequest `
            -Uri ($urlBase + $endpoint) `
            -Method Get `
            -TimeoutSec 5 `
            -ErrorAction Stop

        Write-Host "[$i] $endpoint -> $($response.StatusCode)"
    }
    catch [System.Net.WebException] {
        $statusCode = [int]$_.Exception.Response.StatusCode
        Write-Host "[$i] $endpoint -> $statusCode"
    }
    catch {
        Write-Host "[$i] $endpoint -> Error: $($_.Exception.Message)"
    }

    # Delay dinámico
    if ($usarDelayRandom) {
        $delay = Get-Random -Minimum $delayMin -Maximum $delayMax
    }
    else {
        $delay = $delayFijo
    }

    Write-Host "Esperando $delay ms..."

    Start-Sleep -Milliseconds $delay
}
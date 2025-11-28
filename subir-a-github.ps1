# Script para subir el proyecto a GitHub
# Repositorio: https://github.com/arrejinyo/Cypress.git

Write-Host "=== Configurando Git para subir a GitHub ===" -ForegroundColor Green

# Verificar si git está inicializado
if (-not (Test-Path .git)) {
    Write-Host "Inicializando repositorio Git..." -ForegroundColor Yellow
    git init
}

# Configurar el remote origin
Write-Host "Configurando remote origin..." -ForegroundColor Yellow
git remote remove origin 2>$null
git remote add origin https://github.com/arrejinyo/Cypress.git

# Verificar el remote
Write-Host "`nRemote configurado:" -ForegroundColor Green
git remote -v

# Agregar todos los archivos
Write-Host "`nAgregando archivos al staging..." -ForegroundColor Yellow
git add .

# Mostrar estado
Write-Host "`nEstado de los archivos:" -ForegroundColor Green
git status --short

# Hacer commit
Write-Host "`nHaciendo commit..." -ForegroundColor Yellow
git commit -m "Initial commit: Proyecto de automatización con Cypress para SauceDemo"

# Configurar branch main
Write-Host "`nConfigurando branch main..." -ForegroundColor Yellow
git branch -M main

Write-Host "`n=== Listo para hacer push ===" -ForegroundColor Green
Write-Host "Ejecuta el siguiente comando para subir el código:" -ForegroundColor Cyan
Write-Host "git push -u origin main" -ForegroundColor White


# ─── Latinoamerica Comparte — Script de arranque ───────────
Write-Host "🚀 Iniciando Latinoamerica Comparte..." -ForegroundColor Cyan

# Backend
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\services\backend'; npm install; npm run dev"

# Frontend
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\services\frontend'; npm install; npm run dev"

# RAG
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\services\rag'; .\.venv\Scripts\Activate.ps1; python main.py"

Write-Host "✅ 3 terminales abiertas:" -ForegroundColor Green
Write-Host "   Backend  → http://localhost:4000" -ForegroundColor Yellow
Write-Host "   Frontend → http://localhost:3000" -ForegroundColor Yellow
Write-Host "   RAG      → http://localhost:8000" -ForegroundColor Yellow
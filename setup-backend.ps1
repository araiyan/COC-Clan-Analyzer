# Setup script for Python backend
Write-Host "Setting up COC Clan Analyzer Python Backend..." -ForegroundColor Cyan

# Check if Python is installed
if (!(Get-Command python -ErrorAction SilentlyContinue)) {
    Write-Host "ERROR: Python is not installed. Please install Python 3.8 or higher." -ForegroundColor Red
    exit 1
}

Write-Host "Python version:" -ForegroundColor Green
python --version

# Create virtual environment if it doesn't exist
if (!(Test-Path "venv")) {
    Write-Host "`nCreating virtual environment..." -ForegroundColor Yellow
    python -m venv venv
    Write-Host "Virtual environment created!" -ForegroundColor Green
} else {
    Write-Host "`nVirtual environment already exists." -ForegroundColor Green
}

# Activate virtual environment
Write-Host "`nActivating virtual environment..." -ForegroundColor Yellow
& .\venv\Scripts\Activate.ps1

# Install dependencies
Write-Host "`nInstalling Python dependencies..." -ForegroundColor Yellow
pip install -r backend/requirements.txt
pip install -r backend/requirements-test.txt

Write-Host "`n✓ Setup complete!" -ForegroundColor Green
Write-Host "`nTo start the Python server, run:" -ForegroundColor Cyan
Write-Host "  python backend/app.py" -ForegroundColor White
Write-Host "`nTo test the routes, run:" -ForegroundColor Cyan
Write-Host "  python backend/test_routes.py" -ForegroundColor White

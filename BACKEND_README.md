# COC Clan Analyzer - Backend & Worker Setup

This project includes both a Cloudflare Python Worker and a Python Flask backend for API routes.

## Quick Start

### Python Backend Setup

1. **Create a virtual environment:**
   ```powershell
   python -m venv venv
   .\venv\Scripts\Activate.ps1
   ```

2. **Install dependencies:**
   ```powershell
   pip install -r backend/requirements.txt
   pip install -r backend/requirements-test.txt
   ```

3. **Run the Python server:**
   ```powershell
   python backend/app.py
   ```
   Server will run on http://localhost:5000

4. **Test the Python routes:**
   ```powershell
   python backend/test_routes.py
   ```

### Cloudflare Python Worker Setup

1. **Install Wrangler (Cloudflare CLI):**
   ```powershell
   npm install -g wrangler
   ```

2. **Login to Cloudflare:**
   ```powershell
   wrangler login
   ```

3. **Run Python worker locally:**
   ```powershell
   npm run worker:dev
   ```
   Worker will run on http://localhost:8787

4. **Deploy to Cloudflare:**
   ```powershell
   npm run worker:deploy
   ```

## API Endpoints

### Python Backend (localhost:5000)

#### General
- `GET /` - API information
- `GET /health` - Health check

#### Clans
- `GET /api/clans` - List all clans
- `GET /api/clans/<tag>` - Get specific clan
- `POST /api/clans` - Create new clan
- `PUT /api/clans/<tag>` - Update clan
- `DELETE /api/clans/<tag>` - Delete clan

#### Players
- `GET /api/players` - List all players
- `GET /api/players/<tag>` - Get specific player
- `GET /api/players/search?name=<name>` - Search by name
- `GET /api/players/search?clan=<tag>` - Search by clan
- `POST /api/players` - Create new player

### Cloudflare Worker (localhost:8787 or deployed URL)

Similar endpoints available on the worker:
- `GET /` - API information
- `GET /health` - Health check
- `GET /api/clans` - List clans
- `GET /api/clans/<tag>` - Get specific clan
- `GET /api/players` - List players
- `GET /api/players/<tag>` - Get specific player

## Testing Routes Manually

### Using the test script:
```powershell
# Make sure Python server is running first
python backend/app.py

# In another terminal, run the test script
python backend/test_routes.py
```

### Using curl:
```powershell
# Get all clans
curl http://localhost:5000/api/clans

# Get specific clan
curl http://localhost:5000/api/clans/ABC123

# Create new clan
curl -X POST http://localhost:5000/api/clans `
  -H "Content-Type: application/json" `
  -d '{"tag":"#NEW123","name":"New Clan","level":5}'

# Update clan
curl -X PUT http://localhost:5000/api/clans/NEW123 `
  -H "Content-Type: application/json" `
  -d '{"level":6,"members":25}'

# Delete clan
curl -X DELETE http://localhost:5000/api/clans/NEW123
```

### Using PowerShell:
```powershell
# Get all clans
Invoke-RestMethod -Uri "http://localhost:5000/api/clans"

# Get specific clan
Invoke-RestMethod -Uri "http://localhost:5000/api/clans/ABC123"

# Create new clan
$body = @{
    tag = "#NEW123"
    name = "New Clan"
    level = 5
    members = 20
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/clans" `
  -Method Post `
  -Body $body `
  -ContentType "application/json"
```

## Project Structure

```
coc-clan-analyzer/
├── backend/                 # Python Flask backend
│   ├── app.py              # Main Flask application
│   ├── test_routes.py      # Manual testing script
│   ├── requirements.txt    # Python dependencies
│   └── requirements-test.txt
├── worker/                  # Cloudflare Python Worker
│   ├── src/
│   │   └── index.py        # Python Worker code
│   └── requirements.txt    # Worker Python dependencies
├── wrangler.toml           # Cloudflare Worker configuration
└── package.json            # Node.js dependencies and scripts
```

## Next Steps

1. Add database integration (PostgreSQL, MongoDB, etc.)
2. Add authentication and authorization
3. Integrate with Clash of Clans official API
4. Add caching layer (Redis)
5. Add rate limiting
6. Add comprehensive error handling
7. Add logging and monitoring
8. Write unit tests and integration tests

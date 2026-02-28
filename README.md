# Clash of Clans Clan Analyzer

This analyzer is to measure the performance of each member of a clan in the most recent war and make a leaderboard of the strongest attackers.

## Project Structure

This project consists of three main components:

1. **Frontend** - React + TypeScript + Vite
2. **Python Backend** - Flask REST API
3. **Cloudflare Python Worker** - Edge API

## Quick Start

### Frontend Development
```powershell
npm install
npm run dev
```
Visit http://localhost:5173

### Python Backend
```powershell
# Run the setup script (first time only)
.\setup-backend.ps1

# Start the server
python backend/app.py
```
Visit http://localhost:5000

### Test Python Routes
```powershell
# Quick demo
python backend/quick_start.py

# Full test suite
python backend/test_routes.py
```

### Cloudflare Python Worker
```powershell
# Run locally
npm run worker:dev
```
Visit http://localhost:8787

## Documentation

- [Backend & Worker Setup Guide](BACKEND_README.md) - Detailed setup and API documentation
- [Frontend] - React components and pages

## Features

- ✅ Main header with logo and navigation
- ✅ RESTful API for clans and players
- ✅ Cloudflare Worker for edge deployment
- ✅ Manual API testing scripts
- 🚧 War performance analysis (coming soon)
- 🚧 Leaderboard generation (coming soon)

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Backend**: Python 3.x, Flask, Flask-CORS
- **Worker**: Cloudflare Workers, TypeScript
- **Deployment**: Cloudflare (Worker), Vercel/Netlify (Frontend)
Python Workers
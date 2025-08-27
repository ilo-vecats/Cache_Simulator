# MERN Cache Simulator

A full-stack cache simulator built with **Node/Express (API)** and **React (Vite)**. Simulates CPU cache using **LRU / FIFO / RANDOM** policies and reports hits, misses, and hit ratio. Optional MongoDB persistence for saved runs.

## Quick Start

### 1) Backend
```bash
cd backend
npm install
cp .env.example .env   # optional: add MONGODB_URI for persistence
npm run dev            # or: npm start
```

### 2) Frontend
```bash
cd ../frontend
npm install
npm run dev
```

Open http://localhost:5173

### API
- **POST /api/simulate**  body: { cacheSize, policy: 'LRU'|'FIFO'|'RANDOM', addresses: number[], save?: boolean }
- **GET /api/runs**       recent saved simulations (requires MongoDB)

Notes:
- Persistence is optional. Without MONGODB_URI, the API still works but /api/runs returns an empty list.
- The simulation logic is in `backend/src/cacheSimulator.js`.

---

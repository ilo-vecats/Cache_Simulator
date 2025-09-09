# MERN Cache Simulator

A full-stack cache simulator built with **Node/Express (API)** and **React (Vite)**. Simulates CPU cache using **LRU / FIFO / LFU / RANDOM** policies and reports hits, misses, and hit ratio.

## Quick Start

### 1) Backend
```bash
cd backend
npm install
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
- **POST /api/simulate**  body: { cacheSize, policy: 'LRU'|'FIFO'|'LFU'|'RANDOM', addresses: number[] }

Notes:
- The simulation logic is in `backend/src/cacheSimulator.js`.

---

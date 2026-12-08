# Quick Setup — Library Management System (Vite)

## Prerequisites
Install Node.js 20.19+ or 22.12+ and npm. Check with `node -v` and `npm -v`.

## Start locally
```bash
cd Library-Management-System-Vite
npm install
npm run dev
```
Open the localhost URL printed by Vite (normally `http://localhost:5173`).

## Test and production build
```bash
npm test
npm run build:production
npm run preview
```
The optimized site is generated in `dist/`.

## Change environment settings
Edit `.env.development`, `.env.staging`, or `.env.production`:
- `VITE_APP_NAME`: page title
- `VITE_API_BASE_URL`: API base address
- `VITE_APP_ENV`: environment label
- `VITE_REQUEST_TIMEOUT_MS`: network timeout
- `VITE_BASE_PATH`: deployment base path

Restart Vite after changing an environment file. All `VITE_` values are public in browser bundles; do not store secrets there.

## Important scope note
The uploaded project was a Rick and Morty character search/card browser, not a database-backed book inventory system. This Vite conversion fixes and completes the supplied application without inventing missing backend features. Book CRUD, student management, login, and issue/return workflows still require a backend and database.

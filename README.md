# Library Management System — Vite Environment Configuration

## What this project does
This is the uploaded Day 7 front-end project migrated to Vite. It keeps the original responsive collection browser, Rick and Morty API data, animated cards, skeleton loading, toast notifications, input checks, and reduced-motion support. It is a front-end demonstration; it does **not** yet implement a real book/student database, authentication, or issue/return workflows.

## Requirements
- Node.js 20.19+ or 22.12+ recommended for Vite 6
- npm

Check versions:
```bash
node -v
npm -v
```

## Setup
1. Extract the ZIP.
2. Open a terminal inside the `Library-Management-System-Vite` folder.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start development:
   ```bash
   npm run dev
   ```
5. Open the local URL printed by Vite (normally http://localhost:5173).

## Environment configuration
The project has `.env.development`, `.env.staging`, `.env.production`, and `.env.example` at the root. Vite selects the matching mode file.

| Variable | Purpose |
|---|---|
| `VITE_APP_NAME` | Browser document title |
| `VITE_API_BASE_URL` | API base URL |
| `VITE_APP_ENV` | Environment label |
| `VITE_REQUEST_TIMEOUT_MS` | API timeout in milliseconds |
| `VITE_BASE_PATH` | Deployment base path, usually `/` |

Change API settings in the appropriate `.env` file instead of editing application code. All `VITE_` variables are public in the built frontend. Do not put passwords, private API keys, database credentials, or other secrets in them.

## Commands
```bash
npm run dev                 # Development server
npm run dev:staging         # Staging-mode development server
npm run build               # Default production build
npm run build:staging       # Staging build
npm run build:production    # Production build
npm run preview             # Preview dist/ locally
npm test                    # Run automated tests
npm run test:watch          # Watch tests
```

## Vite configuration work
- `vite.config.js` loads environment settings by mode.
- `@` is an absolute alias for `src/`.
- Production output is written to `dist/`.
- Production builds are minified with esbuild.
- CSS is bundled and split by Vite.
- Images loaded from API results use lazy loading.
- `src/config/config.js` centralizes runtime settings.

## Project structure
```text
src/
  app.js                 # UI and request lifecycle
  style.css              # responsive styling and motion
  config/config.js       # centralized environment config
  services/api.js        # API access, timeout and response checks
  ui/loading.js          # skeleton loader
  ui/toast.js            # validated toast messages
  utils/validation.js    # search validation
tests/
  validation.test.js
  toast-validation.test.js
```

## Tests and edge cases
Automated tests cover valid search, empty/whitespace input, 100-character boundary, oversized input, non-string input, control characters, Unicode input, and invalid toast messages.

The UI/API also handles API 404 as no search results, other HTTP errors, malformed API payloads, request timeout, missing image URLs, stale requests, and empty result lists.

Run `npm test` before committing.

## Design notes
- Native JavaScript modules keep the project lightweight; React was not introduced because the uploaded source is plain HTML/CSS/JavaScript.
- API access, validation, toast notifications, loading UI, and environment settings are separated into modules.
- DOM nodes are created with `textContent` rather than interpolating API text into `innerHTML`.
- Stale responses are ignored so an older search cannot overwrite a newer one.
- Reduced-motion preferences are respected.
- The API remains the Rick and Morty character API, matching the original uploaded project.

## Troubleshooting
- **`npm` not found:** install Node.js LTS, then reopen the terminal.
- **Port 5173 is busy:** stop the process using it; the dev server uses a strict port.
- **API request fails:** check internet connectivity and `VITE_API_BASE_URL`.
- **Environment changes do not appear:** stop and restart Vite after editing `.env` files.
- **Production path is different:** set `VITE_BASE_PATH` to the deployment subdirectory, including leading and trailing slashes as appropriate, then rebuild.

## Build and deploy
```bash
npm run build:production
npm run preview
```
Deploy the contents of `dist/` to a static hosting provider. Configure the host to serve `index.html` for the root route.

## Scope note / future work
The supplied project is currently an API-powered character collection browser labelled Library Management System. Actual library features (book CRUD, student records, issuing/returning, authentication, persistence, and backend authorization) require a backend and database and are not present in the uploaded source. They have not been fabricated in this Vite migration.

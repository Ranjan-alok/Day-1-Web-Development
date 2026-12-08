const readValue = (name, value, fallback = "") => {
  const resolved = typeof value === "string" ? value.trim() : "";
  if (resolved) return resolved;
  if (fallback) return fallback;
  throw new Error(`Missing required environment variable: ${name}`);
};

export const config = Object.freeze({
  appName: readValue("VITE_APP_NAME", import.meta.env.VITE_APP_NAME, "Library Management System"),
  apiBaseUrl: readValue(
    "VITE_API_BASE_URL",
    import.meta.env.VITE_API_BASE_URL,
    "https://rickandmortyapi.com/api"
  ).replace(/\/+$/, ""),
  environment: import.meta.env.VITE_APP_ENV || import.meta.env.MODE,
  requestTimeoutMs: Number(import.meta.env.VITE_REQUEST_TIMEOUT_MS || 10000),
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD
});

if (!Number.isFinite(config.requestTimeoutMs) || config.requestTimeoutMs < 1000) {
  throw new Error("VITE_REQUEST_TIMEOUT_MS must be a number of at least 1000.");
}
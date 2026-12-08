import { config } from "@/config/config.js";

export async function fetchCharacters(search = "", options = {}) {
  if (typeof search !== "string") {
    throw new TypeError("Search query must be a string.");
  }

  const query = search.trim();
  if (query.length > 100) {
    throw new TypeError("Search query must be 100 characters or fewer.");
  }

  const url = new URL(`${config.apiBaseUrl}/character`);
  if (query) url.searchParams.set("name", query);

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), config.requestTimeoutMs);

  try {
    const response = await fetch(url, {
      ...options,
      signal: options.signal || controller.signal,
      headers: { Accept: "application/json", ...options.headers }
    });

    // Rick and Morty API uses 404 for a search with no matching characters.
    if (response.status === 404) return [];

    if (!response.ok) {
      throw new Error(`Character API request failed with status ${response.status}.`);
    }

    const payload = await response.json();
    if (!payload || !Array.isArray(payload.results)) {
      throw new Error("The API returned an unexpected response.");
    }

    return payload.results.map((item) => ({
      id: item.id,
      name: String(item.name || "Unknown"),
      image: String(item.image || ""),
      species: String(item.species || "Unknown"),
      status: String(item.status || "Unknown"),
      location: { name: String(item.location?.name || "Unknown") }
    }));
  } catch (error) {
    if (error?.name === "AbortError") {
      throw new Error("The request timed out. Please try again.");
    }
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}
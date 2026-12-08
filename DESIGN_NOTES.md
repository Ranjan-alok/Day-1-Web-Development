# Design Notes

## Scope retained from the supplied source
The original files present a responsive card collection browser powered by the Rick and Morty API. The existing animated cards, loading skeletons, toast feedback, responsive layout, reduced-motion support, and search concept are retained.

## Key decisions
1. **Vite with vanilla JavaScript:** the source project is plain HTML/CSS/JavaScript. Migrating it to React would add an unnecessary framework change.
2. **Environment-based settings:** API URL, application label, environment label, timeout, and base path live in `.env.*` files.
3. **Absolute imports:** `@` maps to `src/`.
4. **API boundary:** only `src/services/api.js` performs network access and normalizes API records.
5. **Input validation:** search validation is isolated and unit tested.
6. **Safe DOM rendering:** API content is assigned through `textContent`; no API-provided HTML is injected.
7. **Request ordering:** monotonically increasing request IDs prevent stale results from replacing newer searches.
8. **Accessibility:** form labels, live regions, semantic sections, and reduced-motion CSS are included.

## Known limitations
- No database, backend, authentication, book inventory, student management, or issue/return operations exist in the supplied source.
- API data requires internet access.
- The browser build cannot safely store private secrets.

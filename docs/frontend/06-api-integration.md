# API Integration

`src/services/api/api-client.ts` provides typed native `fetch`, configurable base URL and `/api/v1` prefix, credentials, timeout, cancellation, validation payloads and consistent `ApiError`.

Environment variables are documented in `.env.example`.

No endpoint-specific Laravel services are implemented because the backend repository, API documentation and contracts were not available in this workspace.

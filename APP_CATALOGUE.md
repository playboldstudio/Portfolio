# Play Bold Studio app catalogue

The studio website and future Android app-catalogue screens use one public JSON document:

- **Live endpoint:** https://playboldstudio.vercel.app/apps.json
- **Repository source:** `public/apps.json`
- **Local development:** `http://localhost:5173/apps.json`

## Updating the catalogue

Edit `public/apps.json` and deploy the website. Android apps that already contain the catalogue-fetching feature can pick up the change on their next refresh; they do not need a new release just to reflect a changed app name, description, icon path, ordering, visibility, or availability status.

Each app entry supports:

| Field | Purpose |
| --- | --- |
| `id` | Stable unique identifier; do not change after clients rely on it |
| `name`, `category`, `description` | Display content |
| `packageName` | Android application ID, when assigned |
| `icon` | Public path to the app icon, normally under `/assets/` |
| `status` | `AVAILABLE`, `COMING_SOON`, `IN_DEVELOPMENT`, or `UNAVAILABLE` |
| `playStoreUrl` | Play Store listing; include only when published and accessible |
| `show` | Set to `false` to hide an entry without deleting it |
| `order` | Lower numbers appear first |
| `tags`, `instagram`, `instagramHandle`, `accent` | Optional presentation metadata used by the website |

## Status rules

- **AVAILABLE:** app is published and the Play Store URL is ready. The website displays the install link.
- **COMING_SOON:** planned for release; no install link is displayed.
- **IN_DEVELOPMENT:** actively being built; no install link is displayed.
- **UNAVAILABLE:** temporarily or permanently unavailable; no install link is displayed.

Only mark an app as `AVAILABLE` after checking its Play Store listing. Status is curated manually; this JSON does not automatically verify Google Play availability.

## Android client integration

Use the same endpoint with Retrofit (or another HTTP client), parse the JSON into a versioned DTO, and cache the last successful response locally (Room or DataStore). Coil can load each icon from the returned `icon` path. Build the URL relative to `https://playboldstudio.vercel.app`; validate `status` and `playStoreUrl` before showing an install action. Keep a safe local fallback so the catalogue remains usable offline.

The website currently loads the JSON at runtime and falls back to its built-in copy if the request fails. The `version` field is reserved for future schema changes.

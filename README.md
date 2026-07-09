# OpenPolicy NG

A searchable, verified public gazette database of official Nigerian government policies, structured with plain-language summaries. Built with Next.js (App Router).

## Run Locally

**Prerequisites:** Node.js 20+ (see `.nvmrc`; run `nvm use` if you use nvm)

1. Install dependencies:
   `npm install`
2. Run the dev server:
   `npm run dev`
3. Open http://localhost:3000

## Routes

- `/` — home, sector directory, recently added policies
- `/search` — filterable policy archive (query params: `q`, `sectors`, `agencies`, `statuses`, `yearMin`, `yearMax`)
- `/policy/[id]` — policy detail & gazette reader
- `/admin` — CRUD console for the policy registry
- `/map` — interactive subnational adaptation map
- `/contribute` — co-authoring workspace

Policy data is seeded from `src/data/policies.ts` and persisted to `localStorage` in the browser (no backend/database).

## Build

`npm run build` then `npm run start`
# openpolicyng

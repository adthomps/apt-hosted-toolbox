## Build & Chunking Guidance for React Ecosystem

**Important:**

- Do NOT use custom manualChunks for React, react-dom, react-markdown, rehype*, or remark* libraries unless absolutely necessary.
- Let Vite/Rollup handle chunking for all React and markdown/rehype/remark dependencies by default.
- If you must customize chunking, always ensure all React-related libraries (including markdown renderers and plugins) are grouped into the same chunk. Splitting them can cause runtime errors (e.g., `createContext` is undefined).
- After any dependency or build config change, always do a full clean build (delete `dist`, `node_modules`, and lock files, then reinstall and rebuild).
- If you see errors like `Cannot read properties of undefined (reading 'createContext')`, check for chunking or duplicate React issues first.

This guidance helps prevent subtle runtime errors and ensures stable builds and deploys for all contributors.

# Authorize.net Hosted Solutions Toolbox

Vite + React frontend with Cloudflare Workers backend (Hono). Includes demos and guides for Authorize.net Hosted Solutions: Server Integration Method (SIM), Direct Post Method (DPM), Simple Checkout, Invoicing, and Unified Checkout (Visa Acceptance).

## Editing

Clone the repo, install dependencies, and start dev:

```bash
git clone <YOUR_GIT_URL>
cd authorize-hosted-toolbox
npm install
npm run dev
```

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## Deployment

Build frontend with `npm run build`. Deploy the Worker from the workers folder:

```bash
cd workers
npm run deploy
cd ..
```

### Cloudflare References
- Account ID: `257b7e468437a1105470c725617d9268`
- Worker: `authorize-hosted-worker` (see workers/wrangler.toml)
- Pages (canonical): `https://authorize-hosted-pages.pages.dev`

### Required Secrets
- Cloudflare: `CF_API_TOKEN`, `CF_ACCOUNT_ID`
- Authorize.net: `AUTHORIZE_NET_API_LOGIN_ID`, `AUTHORIZE_NET_TRANSACTION_KEY`, `AUTHORIZE_NET_CLIENT_KEY`

### CI Tips
- Build and lint: `npm ci`, `npm run lint`, `npm run build`
- Deploy Worker: `wrangler deploy --env production`
- Pages deploy (optional): `wrangler pages deploy ./dist --project-name authorize-hosted-pages`


## Adding or Editing Method Content (Compare, Overview, Guides, API Examples, AI Examples, Diagrams, Demo)

### Folder Structure
- Each hosted solution (e.g., sim, dpm, simpleCheckout, invoicing, unifiedCheckout) has its own folder under `src/content/`.
- Each method folder contains:
	- `api-examples/` — Markdown files for API example docs/snippets.
	- `guides/` — Markdown files for guides (overview, quickstart, implementation, etc.).
	- `ai-prompts/` — Markdown files for AI prompt templates.
	- `diagrams/` — Markdown files for diagrams.
	- `index.ts` — Imports and exports all content for that method.

### To Add a New Method:
1. **Create a new folder** under `src/content/` (e.g., `src/content/newmethod/`).
2. **Add subfolders** as needed: `api-examples/`, `guides/`, `ai-prompts/`, `diagrams/`.
3. **Add markdown files** for each content type (e.g., `01-overview.md`, `01-project-assistant.md`).
4. **Create an `index.ts`** in the new method folder, importing all markdown files and exporting a content object (see other method folders for structure).
5. **Update `src/content/index.ts`** to import and register your new method’s content in the `methodContent` object.

### To Edit an Existing Entry:
- Edit the relevant markdown file in the appropriate method’s subfolder.
- If adding a new guide, API example, or diagram, import it in the method’s `index.ts` and add it to the relevant array.

### To Add/Edit Compare Cards:
- Update the `comparisonCards` array in `src/data/` (typically in a file like `src/data/index.ts` or similar).

### How the Pages Work
- **Compare (Home):** Renders cards for each method using the `comparisonCards` array.
- **Overview, Guides, API Examples, AI Examples, Diagrams, Demo:** Each page fetches content for the selected method from `methodContent` in `src/content/index.ts` and renders the appropriate markdown or component.
- **Routing:** All navigation is route-driven (see `src/App.tsx`), e.g.:
	- `/overview/:methodId`
	- `/guides/:methodId`
	- `/api/:methodId`
	- `/ai/:methodId`
	- `/diagrams/:methodId`
	- `/demo/:methodId`

---


## Environment Setup (Workers + Pages)

- Workers (Cloudflare): set secrets via Wrangler (production or sandbox env):

	- `AUTHORIZE_NET_API_LOGIN_ID`
	- `AUTHORIZE_NET_TRANSACTION_KEY`
	- `AUTHORIZE_NET_CLIENT_KEY`

	- Optional: `AUTHORIZE_NET_WEBHOOK_SIGNATURE_KEY`


	Example:
	```bash
	cd workers
	wrangler secret put AUTHORIZE_NET_API_LOGIN_ID --env production
	wrangler secret put AUTHORIZE_NET_TRANSACTION_KEY --env production
	wrangler secret put AUTHORIZE_NET_CLIENT_KEY --env production
	# optional
	wrangler secret put AUTHORIZE_NET_WEBHOOK_SIGNATURE_KEY --env production
	cd ..
	```

- Pages (frontend): set `VITE_API_BASE` to the deployed Worker base URL so the UI calls the right API.

	- Local dev defaults to `http://127.0.0.1:8787` (see `src/lib/api.ts`). To override, create a `.env` or set during build.

## Quick Run (Local)

```bash
# Frontend
npm install
npm run dev

# Workers
cd workers
npm run dev
cd ..
```

Visit the app (Vite dev URL) and ensure API calls hit the worker (`http://127.0.0.1:8787`). Use `debugMode` toggles in UI components to inspect payloads.

## Quick Commands
See [README-QuickCommands.md](README-QuickCommands.md) for copy-paste local/prod commands.

## Naming Conventions
- Project prefix: `authorize-hosted` for all Cloudflare resources.
- Pages project: `authorize-hosted-pages`.
- Worker name: `authorize-hosted-worker`; entry at `workers/src/index.js`.
- Secrets: prefix with `AUTHORIZE_HOSTED_` (e.g., `AUTHORIZE_HOSTED_API_LOGIN_ID`).
- Frontend env: `VITE_API_BASE` → Worker base (e.g., workers.dev).

## Quick Commands
For copy-paste local/prod commands, see [README-QuickCommands.md](README-QuickCommands.md).

## Notes

- Supabase client stubs have been removed; all backend calls go through Cloudflare Workers endpoints using the helpers in `src/lib/api.ts`.
- The backend Worker is stateless: no KV, D1, or persistent storage/config is used or required.

## Local HTTPS Testing Tips

- Lightbox/iFrame require an HTTPS `iFrameCommunicator` URL. When running on `http://localhost`, the gateway will reject communicator settings (e.g., `E00013 Invalid Setting Value`).
- Use Full Page Redirect on HTTP, or expose your frontend via an HTTPS tunnel (ngrok/cloudflared) and access the app through that HTTPS origin. The communicator will then be served at `https://<your-domain>/iFrameCommunicator.html` and overlay/iframe modes will work.
- The UI will show an inline warning in non-redirect modes when not on HTTPS.
Important migration note
------------------------

This repository previously included Supabase Edge Functions and a Supabase-backed workflow. Those Supabase functions have been retired and removed from the repository — Cloudflare Workers (the `workers/` directory) are now the canonical backend. A backup of the original Supabase artifacts (functions and migrations) is available at `backups/supabase-backup-2025-12-09/` in this repository.

If you are upgrading from an earlier commit that used Supabase, consult `MIGRATION_TO_CLOUDFLARE.md` for details about the migration plan. Use the current Worker endpoints (`/api/receipt-get`, `/api/receipt-post`, `/api/relay`, `/api/silent-post`) as the API surface for the frontend.

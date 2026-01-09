# Quick Commands (Condensed)

## Local Development

```powershell
# Start frontend
npm install
npm run dev


# Start backend Worker (from workers folder)
cd workers
npm run dev
cd ..

# Run
PowerShell -ExecutionPolicy Bypass -File .\scripts\start-on-port.ps1

# Run local smoke tests
powershell -ExecutionPolicy Bypass -File scripts/smoke-suite-local.ps1
```

## Production Deployment

```powershell
# Update dependencies (recommended)
npx npm-check-updates -u
npm install

# Build frontend
npm run build


# Deploy Worker (backend, from workers folder)
cd workers
npm run deploy
cd ..


# Deploy Pages (frontend, from project root)

    # Preview deploy (always specify a non-main branch to avoid accidental production deploy)
    npx wrangler pages deploy dist --branch=preview
    
    # Production deploy to main branch (this is the default if --branch is omitted)
    npx wrangler pages deploy dist --branch=main
    
    # For multiple projects, add: --project-name <your-pages-project>
    
    # WARNING: Running 'npx wrangler pages deploy dist' without --branch will deploy to production/main by default!

# Run production smoke tests
powershell -ExecutionPolicy Bypass -File scripts/smoke-suite-prod.ps1
```

## Tips & Notes
- `VITE_API_BASE` must match your Worker URL (local: `http://127.0.0.1:8787`)
- Set Cloudflare secrets via Wrangler before deploying (see `README.md`)
- For Radix UI updates, always verify latest versions on npmjs.com before updating
- Backend Worker is stateless (no KV/D1 or persistent config)
- Smoke scripts print concise PASS/FAIL tables and exit non-zero on failures
- Use `scripts/check-wrangler-version.ps1` to check or upgrade Wrangler CLI
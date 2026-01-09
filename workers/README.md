
# Cloudflare Worker: apt-hosted-toolbox-worker

This folder contains the Cloudflare Worker backend (using Hono) for the Authorize.net Hosted Solutions Toolbox.

## Quick Start

1. **Install dependencies**
	```bash
	cd workers
	npm install
	```
2. **Login to Cloudflare**
	```bash
	wrangler login
	```
3. **Run the dev server**
	```bash
	npm run dev
	```
4. **Add required secrets**
	```bash
	wrangler secret put AUTHORIZE_NET_API_LOGIN_ID
	wrangler secret put AUTHORIZE_NET_TRANSACTION_KEY
	wrangler secret put AUTHORIZE_NET_CLIENT_KEY
	```

## Endpoints

| Endpoint                | Method | Description                        |
|-------------------------|--------|------------------------------------|
| `/api/receipt-get`      | GET    | Render receipt page (GET)          |
| `/api/receipt-post`     | POST   | Handle receipt form submission     |
| `/api/relay`            | POST   | Relay payment or token data        |
| `/api/silent-post`      | POST   | Minimal endpoint for silent posts  |

## Deployment & Configuration

- Edit `wrangler.toml` as needed (set `name`, `env.production`, etc.).
- Deploy with:
  ```bash
  npm run deploy
  ```
- Set secrets in each environment using `wrangler secret put`.

---
For more details, see the main project README.

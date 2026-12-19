# Sparquill Stock frontend deployment

Deploy the Sparquill Stock web app (this repo) alongside the Sparquill Stock API.

## Services

| Service | Platform |
| --- | --- |
| Frontend | Vercel |
| Backend API | Railway (see Sparquill-Stock-BE/DEPLOYMENT.md) |
| Database | Railway Postgres or Neon |

## Frontend on Vercel

1. Import this repository in Vercel.
2. Root directory: repository root (this folder).
3. Framework preset: Create React App.
4. Environment variables:

```env
REACT_APP_API_URL=https://your-api.up.railway.app
REACT_APP_CLOUDINARY_URL=
REACT_APP_CLOUDINARY_PRESET_KEY=
REACT_APP_CLOUDINARY_CLOUD_NAME=
```

5. Build command: `npm run build`
6. Output directory: `build`
7. `vercel.json` handles SPA client-side routing.

**Important:** `REACT_APP_*` values are baked in at build time. Change the API URL, then redeploy.

## CORS and app URLs

On the backend set:

```env
FRONTEND_URL=https://your-frontend.vercel.app
CORS_ORIGINS=https://your-frontend.vercel.app
APP_URL=https://your-api.up.railway.app
```

## Build locally

```bash
npm install
npm run build
# serve the build/ folder (Vercel does this automatically)
```

## Post-deploy verification

- [ ] Login works against the deployed API
- [ ] Super Admin dashboard shows organizations and complaint KPIs
- [ ] Admin login shows inventory and vendor charts
- [ ] Employee login shows requests and complaints
- [ ] Browser title and favicon show Sparquill Stock branding
- [ ] Light / dark toggle persists across refresh
- [ ] Forgot password emails arrive via Resend

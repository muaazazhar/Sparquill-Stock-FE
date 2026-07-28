# NovaFlow Web

React frontend for the NovaFlow inventory operations platform by Novalith Labs.

## Scripts

- `npm start` — development server (port 3001 by default)
- `npm run build` — production build
- `npm test` — CRA test runner

## Environment

Copy `.env.example` to `.env`:

| Variable | Description |
| --- | --- |
| `REACT_APP_API_URL` | Backend base URL |
| `PORT` | Frontend port (`3001` recommended) |
| `REACT_APP_CLOUDINARY_*` | Optional image upload settings |

## Brand system

Novalith Labs design language lives in [`src/brand/`](./src/brand/README.md):

- Company + product SVG logos in `public/brand/`
- Design tokens (colors, type, spacing, radius, shadow, motion)
- Ant Design + MUI light/dark themes via `BrandThemeProvider`
- Favicon, loading mark, and compact NovaFlow mark

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for Vercel setup and post-deploy checks.

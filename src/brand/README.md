# Novalith Labs design system

Shared branding for the Novalith Labs product family:

| Product | Role |
| --- | --- |
| **Novalith Labs** | Company mark |
| **NovaCart** | Commerce |
| **NovaFlow** | Inventory operations |
| **NovaHire** | Hiring |

Designed as one ecosystem (shared geometry, tokens, type, motion); similar in spirit to how Linear / Stripe / Atlassian keep products related.

## Brand principles

- Modern, minimal, professional, technology-first
- No playful illustrations, cartoon icons, or gradient-heavy chrome
- One geometric language: rounded hexagon mark, 2px strokes, shared proportions

## Logo family

```text
public/brand/
  novalith-labs.svg   # crystal N facets
  novacart.svg        # shopping bag geometry
  novaflow.svg        # workflow nodes (titled)
  novaflow-mark.svg   # compact mark (no title)
  novahire.svg        # person + briefcase
  favicon.svg         # solid primary tile
  loading-logo.svg    # animated stroke
```

All marks share:

- viewBox `0 0 48 48`
- stroke width `2`
- rounded line joins/caps
- primary `#2563EB`, secondary `#7C3AED`, accent `#06B6D4`

## Color system

| Token | Value |
| --- | --- |
| Primary | `#2563EB` |
| Secondary | `#7C3AED` |
| Accent | `#06B6D4` |
| Success | `#10B981` |
| Warning | `#F59E0B` |
| Danger | `#EF4444` |
| Background | `#F8FAFC` |
| Dark background | `#0F172A` |
| Surface | `#FFFFFF` |
| Dark surface | `#1E293B` |
| Border | `#E2E8F0` |
| Primary text | `#0F172A` |
| Secondary text | `#64748B` |

## Typography

| Role | Family |
| --- | --- |
| Headings | Manrope |
| Body | Inter |
| Numbers / code | JetBrains Mono |

## Iconography

- Library: **Lucide** (`lucide-react`)
- Stroke: ~1.75
- Rounded caps/joins

## Tokens

- `tokens.json` — machine-readable source of truth
- `tokens.css` — CSS variables (`--nl-*`) with light/dark via `[data-theme]`
- `components.css` — shared `.nl-*` component utility classes
- `tokens.js` — JS exports used by MUI/Ant themes and React components

Includes spacing, radius, shadow, motion, type scale.

## Themes

### Ant Design v5

```js
import { ConfigProvider, theme } from "antd";
import { novalithLightTheme, novalithDarkTheme } from "./antdTheme";

<ConfigProvider
  theme={{
    ...novalithLightTheme,
    algorithm: theme.defaultAlgorithm,
  }}
>
  {children}
</ConfigProvider>
```

Dark mode: spread `novalithDarkTheme` + `theme.darkAlgorithm`.

### MUI (NovaFlow)

NovaFlow renders with MUI mapped from the same tokens via `createNovalithMuiTheme(mode)` so both libraries stay on one brand system. Prefer `BrandThemeProvider` over importing themes directly.

## Using in this app

1. SVG marks live in `public/brand/`
2. Import CSS tokens + component styles from `src/index.js`
3. Wrap the app with `BrandThemeProvider` (Ant Design `ConfigProvider` + MUI theme + light/dark)
4. Use `<BrandLogo product="novaflow" />` (or `novacart` / `novahire` / `novalith`)
5. Use `<LoadingLogo />` for branded loading states

## Deliverables checklist

- [x] SVG logos (company + 3 products)
- [x] Favicon
- [x] Loading logo
- [x] Compact NovaFlow mark
- [x] Color palette
- [x] Typography configuration
- [x] Ant Design light/dark themes
- [x] Design tokens (JSON + CSS + JS)
- [x] Reusable React branding components
- [x] Light / dark theme support

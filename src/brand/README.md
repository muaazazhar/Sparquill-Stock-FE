# Sparquill design system

Shared branding for the Sparquill product family:

| Product | Role |
| --- | --- |
| **Sparquill** | Company mark |
| **Sparquill Shop** | Commerce |
| **Sparquill Stock** | Inventory operations |
| **Sparquill Talent** | Hiring |

Designed as one ecosystem (shared geometry, tokens, type, motion); similar in spirit to how Linear / Stripe / Atlassian keep products related.

## Brand principles

- Modern, minimal, professional, technology-first
- No playful illustrations, cartoon icons, or gradient-heavy chrome
- One geometric language: rounded hexagon mark, 2px strokes, shared proportions

## Logo family

```text
public/brand/
  sparquill.svg   # crystal N facets
  shop.svg        # shopping bag geometry
  stock.svg        # workflow nodes (titled)
  stock-mark.svg   # compact mark (no title)
  talent.svg        # person + briefcase
  favicon.svg         # solid primary tile
  loading-logo.svg    # animated stroke
```

All marks share:

- viewBox `0 0 48 48`
- stroke width `2`
- rounded line joins/caps
- primary `#0F7A5F`, secondary `#52615A`, accent `#1F6F8B`

## Color system

| Token | Value |
| --- | --- |
| Primary | `#0F7A5F` |
| Secondary | `#52615A` |
| Accent | `#1F6F8B` |
| Success | `#2E8540` |
| Warning | `#B7791F` |
| Danger | `#C8372D` |
| Background | `#F7F6F2` |
| Dark background | `#16191D` |
| Surface | `#FFFFFF` |
| Dark surface | `#1F2328` |
| Border | `#E3E1DB` |
| Primary text | `#16191D` |
| Secondary text | `#5F6368` |

## Typography

| Role | Family |
| --- | --- |
| Headings | Host Grotesk |
| Body | Inter |
| Numbers / code | Atkinson Hyperlegible Mono |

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
import { sparquillLightTheme, sparquillDarkTheme } from "./antdTheme";

<ConfigProvider
  theme={{
    ...sparquillLightTheme,
    algorithm: theme.defaultAlgorithm,
  }}
>
  {children}
</ConfigProvider>
```

Dark mode: spread `sparquillDarkTheme` + `theme.darkAlgorithm`.

### MUI (Sparquill Stock)

Sparquill Stock renders with MUI mapped from the same tokens via `createSparquillMuiTheme(mode)` so both libraries stay on one brand system. Prefer `BrandThemeProvider` over importing themes directly.

## Using in this app

1. SVG marks live in `public/brand/`
2. Import CSS tokens + component styles from `src/index.js`
3. Wrap the app with `BrandThemeProvider` (Ant Design `ConfigProvider` + MUI theme + light/dark)
4. Use `<BrandLogo product="stock" />` (or `shop` / `talent` / `sparquill`)
5. Use `<LoadingLogo />` for branded loading states

## Deliverables checklist

- [x] SVG logos (company + 3 products)
- [x] Favicon
- [x] Loading logo
- [x] Compact Sparquill Stock mark
- [x] Color palette
- [x] Typography configuration
- [x] Ant Design light/dark themes
- [x] Design tokens (JSON + CSS + JS)
- [x] Reusable React branding components
- [x] Light / dark theme support

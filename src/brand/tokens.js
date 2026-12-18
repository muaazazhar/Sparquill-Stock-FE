export const colors = {
  primary: "#0F7A5F",
  secondary: "#52615A",
  accent: "#1F6F8B",
  success: "#2E8540",
  warning: "#B7791F",
  danger: "#C8372D",
  background: "#F7F6F2",
  backgroundDark: "#16191D",
  surface: "#FFFFFF",
  surfaceDark: "#1F2328",
  border: "#E3E1DB",
  borderDark: "#353b43",
  textPrimary: "#16191D",
  textSecondary: "#5F6368",
  textPrimaryDark: "#F7F6F2",
  textSecondaryDark: "#A0A7AF",
};

export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
  20: 80,
  24: 96,
};

export const radius = {
  none: 0,
  sm: 6,
  md: 10,
  lg: 14,
  xl: 18,
  xxl: 24,
  full: 9999,
};

export const shadow = {
  xs: "0 1px 2px rgba(22, 25, 29, 0.04)",
  sm: "0 2px 8px rgba(22, 25, 29, 0.06)",
  md: "0 8px 24px rgba(22, 25, 29, 0.08)",
  lg: "0 16px 40px rgba(22, 25, 29, 0.10)",
  focus: "0 0 0 3px rgba(15, 122, 95, 0.25)",
};

export const motion = {
  fast: 0.12,
  normal: 0.2,
  slow: 0.32,
  ease: [0.22, 1, 0.36, 1],
};

export const typography = {
  heading: '"Host Grotesk", "Segoe UI", sans-serif',
  body: '"Host Grotesk", "Segoe UI", sans-serif',
  mono: '"Atkinson Hyperlegible Mono", ui-monospace, monospace',
  scale: {
    xs: "0.75rem",
    sm: "0.875rem",
    base: "1rem",
    lg: "1.125rem",
    xl: "1.25rem",
    "2xl": "1.5rem",
    "3xl": "1.875rem",
    "4xl": "2.25rem",
    "5xl": "3rem",
  },
};

export const company = {
  name: "Sparquill",
  shortName: "Sparquill",
  tagline: "Software for online sellers and growing businesses",
};

export const products = {
  stock: {
    name: "Sparquill Stock",
    tagline: "Know who has what",
    logoSrc: "/brand/stock.svg",
  },
  shop: {
    name: "Sparquill Shop",
    tagline: "An online shop with its admin built in",
    logoSrc: "/brand/shop.svg",
  },
  talent: {
    name: "Sparquill Talent",
    tagline: "Post jobs, track applicants and book interviews",
    logoSrc: "/brand/talent.svg",
  },
};

export const currentProduct = products.stock;

const tokens = {
  colors,
  spacing,
  radius,
  shadow,
  motion,
  typography,
  company,
  products,
  currentProduct,
};

export default tokens;

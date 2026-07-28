export const colors = {
  primary: "#2563EB",
  secondary: "#7C3AED",
  accent: "#06B6D4",
  success: "#10B981",
  warning: "#F59E0B",
  danger: "#EF4444",
  background: "#F8FAFC",
  backgroundDark: "#0F172A",
  surface: "#FFFFFF",
  surfaceDark: "#1E293B",
  border: "#E2E8F0",
  borderDark: "#334155",
  textPrimary: "#0F172A",
  textSecondary: "#64748B",
  textPrimaryDark: "#F8FAFC",
  textSecondaryDark: "#94A3B8",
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
  xs: "0 1px 2px rgba(15, 23, 42, 0.04)",
  sm: "0 2px 8px rgba(15, 23, 42, 0.06)",
  md: "0 8px 24px rgba(15, 23, 42, 0.08)",
  lg: "0 16px 40px rgba(15, 23, 42, 0.10)",
  focus: "0 0 0 3px rgba(37, 99, 235, 0.25)",
};

export const motion = {
  fast: 0.12,
  normal: 0.2,
  slow: 0.32,
  ease: [0.22, 1, 0.36, 1],
};

export const typography = {
  heading: '"Manrope", "Segoe UI", sans-serif',
  body: '"Inter", "Segoe UI", sans-serif',
  mono: '"JetBrains Mono", ui-monospace, monospace',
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
  name: "Novalith Labs",
  shortName: "Novalith",
  tagline: "Software that compounds clarity.",
};

export const products = {
  novaflow: {
    name: "NovaFlow",
    tagline: "Inventory operations, clarified.",
    logoSrc: "/brand/novaflow.svg",
    markSrc: "/brand/novaflow-mark.svg",
  },
  novacart: {
    name: "NovaCart",
    tagline: "Commerce without friction.",
    logoSrc: "/brand/novacart.svg",
  },
  novahire: {
    name: "NovaHire",
    tagline: "Hiring with precision.",
    logoSrc: "/brand/novahire.svg",
  },
};

export const currentProduct = products.novaflow;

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

/**
 * Novalith Labs — Ant Design v5 theme tokens
 * Shared across NovaCart, NovaFlow, and NovaHire.
 *
 * Usage:
 *   import { ConfigProvider, theme as antdTheme } from 'antd';
 *   import { novalithLightTheme, novalithDarkTheme } from './antdTheme';
 */

const colors = {
  primary: '#2563EB',
  secondary: '#7C3AED',
  accent: '#06B6D4',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  background: '#F8FAFC',
  backgroundDark: '#0F172A',
  surface: '#FFFFFF',
  surfaceDark: '#1E293B',
  border: '#E2E8F0',
  borderDark: '#334155',
  textPrimary: '#0F172A',
  textSecondary: '#64748B',
  textPrimaryDark: '#F8FAFC',
  textSecondaryDark: '#94A3B8',
};

const sharedToken = {
  colorPrimary: colors.primary,
  colorInfo: colors.accent,
  colorSuccess: colors.success,
  colorWarning: colors.warning,
  colorError: colors.danger,
  colorLink: colors.primary,
  borderRadius: 10,
  borderRadiusLG: 14,
  borderRadiusSM: 6,
  borderRadiusXS: 4,
  fontFamily:
    '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  fontFamilyCode: '"JetBrains Mono", ui-monospace, monospace',
  fontSize: 14,
  fontSizeHeading1: 38,
  fontSizeHeading2: 30,
  fontSizeHeading3: 24,
  fontSizeHeading4: 20,
  fontSizeHeading5: 16,
  controlHeight: 40,
  controlHeightLG: 44,
  controlHeightSM: 32,
  wireframe: false,
  motionDurationFast: '0.12s',
  motionDurationMid: '0.2s',
  motionDurationSlow: '0.32s',
};

export const novalithLightTheme = {
  algorithm: undefined, // set to theme.defaultAlgorithm at runtime
  token: {
    ...sharedToken,
    colorBgBase: colors.background,
    colorBgContainer: colors.surface,
    colorBgElevated: colors.surface,
    colorBgLayout: colors.background,
    colorBorder: colors.border,
    colorBorderSecondary: '#F1F5F9',
    colorText: colors.textPrimary,
    colorTextSecondary: colors.textSecondary,
    colorTextTertiary: '#94A3B8',
    colorFillTertiary: '#F1F5F9',
    colorFillQuaternary: '#F8FAFC',
    boxShadow: '0 2px 8px rgba(15, 23, 42, 0.06)',
    boxShadowSecondary: '0 8px 24px rgba(15, 23, 42, 0.08)',
  },
  components: {
    Button: {
      borderRadius: 10,
      controlHeight: 40,
      fontWeight: 600,
      primaryShadow: '0 8px 20px rgba(37, 99, 235, 0.18)',
    },
    Card: {
      borderRadiusLG: 14,
      paddingLG: 24,
    },
    Input: {
      borderRadius: 10,
      controlHeight: 40,
    },
    Select: {
      borderRadius: 10,
      controlHeight: 40,
    },
    Modal: {
      borderRadiusLG: 18,
      paddingContentHorizontalLG: 24,
    },
    Table: {
      borderRadius: 14,
      headerBg: '#F8FAFC',
      headerColor: colors.textSecondary,
      rowHoverBg: '#F1F5F9',
    },
    Notification: {
      borderRadiusLG: 14,
    },
    Menu: {
      itemBorderRadius: 10,
      itemMarginInline: 8,
    },
    Layout: {
      headerBg: colors.surface,
      bodyBg: colors.background,
      siderBg: colors.surface,
    },
  },
};

export const novalithDarkTheme = {
  algorithm: undefined, // set to theme.darkAlgorithm at runtime
  token: {
    ...sharedToken,
    colorBgBase: colors.backgroundDark,
    colorBgContainer: colors.surfaceDark,
    colorBgElevated: '#243447',
    colorBgLayout: colors.backgroundDark,
    colorBorder: colors.borderDark,
    colorBorderSecondary: '#1E293B',
    colorText: colors.textPrimaryDark,
    colorTextSecondary: colors.textSecondaryDark,
    colorTextTertiary: '#64748B',
    colorFillTertiary: '#334155',
    colorFillQuaternary: '#1E293B',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.35)',
    boxShadowSecondary: '0 8px 24px rgba(0, 0, 0, 0.4)',
  },
  components: {
    ...novalithLightTheme.components,
    Card: {
      borderRadiusLG: 14,
      paddingLG: 24,
    },
    Table: {
      borderRadius: 14,
      headerBg: colors.surfaceDark,
      headerColor: colors.textSecondaryDark,
      rowHoverBg: '#243447',
    },
    Layout: {
      headerBg: colors.surfaceDark,
      bodyBg: colors.backgroundDark,
      siderBg: colors.surfaceDark,
    },
  },
};

export const novalithColors = colors;

const novalithThemes = {
  light: novalithLightTheme,
  dark: novalithDarkTheme,
  colors,
};

export default novalithThemes;

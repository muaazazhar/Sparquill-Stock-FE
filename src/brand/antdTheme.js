/**
 * Sparquill — Ant Design v5 theme tokens
 * Shared across Sparquill Shop, Sparquill Stock, and Sparquill Talent.
 *
 * Usage:
 *   import { ConfigProvider, theme as antdTheme } from 'antd';
 *   import { sparquillLightTheme, sparquillDarkTheme } from './antdTheme';
 */

const colors = {
  primary: '#0F7A5F',
  secondary: '#52615A',
  accent: '#1F6F8B',
  success: '#2E8540',
  warning: '#B7791F',
  danger: '#C8372D',
  background: '#F7F6F2',
  backgroundDark: '#16191D',
  surface: '#FFFFFF',
  surfaceDark: '#1F2328',
  border: '#E3E1DB',
  borderDark: '#353b43',
  textPrimary: '#16191D',
  textSecondary: '#5F6368',
  textPrimaryDark: '#F7F6F2',
  textSecondaryDark: '#A0A7AF',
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
    '"Host Grotesk", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  fontFamilyCode: '"Atkinson Hyperlegible Mono", ui-monospace, monospace',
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

export const sparquillLightTheme = {
  algorithm: undefined, // set to theme.defaultAlgorithm at runtime
  token: {
    ...sharedToken,
    colorBgBase: colors.background,
    colorBgContainer: colors.surface,
    colorBgElevated: colors.surface,
    colorBgLayout: colors.background,
    colorBorder: colors.border,
    colorBorderSecondary: '#F0EEEA',
    colorText: colors.textPrimary,
    colorTextSecondary: colors.textSecondary,
    colorTextTertiary: '#A0A7AF',
    colorFillTertiary: '#F0EEEA',
    colorFillQuaternary: '#F7F6F2',
    boxShadow: '0 2px 8px rgba(22, 25, 29, 0.06)',
    boxShadowSecondary: '0 8px 24px rgba(22, 25, 29, 0.08)',
  },
  components: {
    Button: {
      borderRadius: 10,
      controlHeight: 40,
      fontWeight: 600,
      primaryShadow: '0 8px 20px rgba(15, 122, 95, 0.18)',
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
      headerBg: '#F7F6F2',
      headerColor: colors.textSecondary,
      rowHoverBg: '#F0EEEA',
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

export const sparquillDarkTheme = {
  algorithm: undefined, // set to theme.darkAlgorithm at runtime
  token: {
    ...sharedToken,
    colorBgBase: colors.backgroundDark,
    colorBgContainer: colors.surfaceDark,
    colorBgElevated: '#243447',
    colorBgLayout: colors.backgroundDark,
    colorBorder: colors.borderDark,
    colorBorderSecondary: '#1F2328',
    colorText: colors.textPrimaryDark,
    colorTextSecondary: colors.textSecondaryDark,
    colorTextTertiary: '#5F6368',
    colorFillTertiary: '#353b43',
    colorFillQuaternary: '#1F2328',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.35)',
    boxShadowSecondary: '0 8px 24px rgba(0, 0, 0, 0.4)',
  },
  components: {
    ...sparquillLightTheme.components,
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

export const sparquillColors = colors;

const sparquillThemes = {
  light: sparquillLightTheme,
  dark: sparquillDarkTheme,
  colors,
};

export default sparquillThemes;

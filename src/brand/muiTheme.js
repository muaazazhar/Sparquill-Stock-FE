import { createTheme } from "@mui/material/styles";
import { colors, radius, shadow, typography } from "./tokens";

export function createSparquillMuiTheme(mode = "light") {
  const isDark = mode === "dark";

  return createTheme({
    palette: {
      mode,
      primary: {
        main: isDark ? "#4FD1AB" : colors.primary,
        contrastText: isDark ? colors.backgroundDark : "#FFFFFF",
      },
      secondary: {
        main: colors.secondary,
        contrastText: "#FFFFFF",
      },
      info: { main: colors.accent },
      success: { main: colors.success },
      warning: { main: colors.warning },
      error: { main: colors.danger },
      background: {
        default: isDark ? colors.backgroundDark : colors.background,
        paper: isDark ? colors.surfaceDark : colors.surface,
      },
      text: {
        primary: isDark ? colors.textPrimaryDark : colors.textPrimary,
        secondary: isDark ? colors.textSecondaryDark : colors.textSecondary,
      },
      divider: isDark ? colors.borderDark : colors.border,
    },
    typography: {
      fontFamily: typography.body,
      h1: {
        fontFamily: typography.heading,
        fontWeight: 600,
        letterSpacing: "-0.04em",
      },
      h2: {
        fontFamily: typography.heading,
        fontWeight: 600,
        letterSpacing: "-0.03em",
      },
      h3: {
        fontFamily: typography.heading,
        fontWeight: 600,
        letterSpacing: "-0.02em",
      },
      h4: { fontFamily: typography.heading, fontWeight: 600 },
      h5: { fontFamily: typography.heading, fontWeight: 600 },
      h6: { fontFamily: typography.heading, fontWeight: 600 },
      button: {
        fontFamily: typography.body,
        textTransform: "none",
        fontWeight: 600,
      },
      overline: {
        fontFamily: typography.body,
        letterSpacing: "0.08em",
        fontWeight: 600,
      },
    },
    shape: { borderRadius: radius.md },
    shadows: Array(25)
      .fill("none")
      .map((_, i) => {
        if (i === 0) return "none";
        if (i < 4) return shadow.xs;
        if (i < 8) return shadow.sm;
        if (i < 16) return shadow.md;
        return shadow.lg;
      }),
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: isDark ? colors.backgroundDark : colors.background,
            color: isDark ? colors.textPrimaryDark : colors.textPrimary,
          },
          "h1,h2,h3,h4,h5,h6": {
            fontFamily: typography.heading,
          },
          code: {
            fontFamily: typography.mono,
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: radius.md,
            boxShadow: "none",
            paddingInline: 16,
            transition: "transform 160ms ease, box-shadow 160ms ease",
            "&:hover": {
              boxShadow: shadow.sm,
            },
          },
          containedPrimary: {
            "&:hover": {
              boxShadow: "none",
            },
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
            borderRadius: radius.lg,
          },
          elevation1: { boxShadow: shadow.sm },
          elevation2: { boxShadow: shadow.md },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: radius.lg,
            border: `1px solid ${isDark ? colors.borderDark : colors.border}`,
            boxShadow: shadow.sm,
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            boxShadow: "none",
            borderBottom: `1px solid ${
              isDark ? colors.borderDark : colors.border
            }`,
            backgroundImage: "none",
          },
        },
      },
      MuiTextField: {
        defaultProps: {
          size: "medium",
        },
        styleOverrides: {
          root: {
            "& .MuiOutlinedInput-root": {
              borderRadius: radius.md,
            },
          },
        },
      },
      MuiTableHead: {
        styleOverrides: {
          root: {
            backgroundColor: colors.primary,
            "& .MuiTableCell-root": {
              color: "#FFFFFF",
              fontWeight: 600,
              whiteSpace: "nowrap",
              lineHeight: 1.4,
              paddingTop: 14,
              paddingBottom: 14,
              overflow: "visible",
              verticalAlign: "middle",
            },
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: radius.xl,
            boxShadow: shadow.lg,
          },
        },
      },
      MuiAlert: {
        styleOverrides: {
          root: {
            borderRadius: radius.md,
          },
        },
      },
    },
  });
}

export default createSparquillMuiTheme("light");

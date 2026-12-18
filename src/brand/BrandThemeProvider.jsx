import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { CssBaseline, ThemeProvider as MuiThemeProvider } from "@mui/material";
import { ConfigProvider, theme as antdThemeApi } from "antd";
import { createSparquillMuiTheme } from "./muiTheme";
import { sparquillDarkTheme, sparquillLightTheme } from "./antdTheme";

const BrandThemeContext = createContext({
  mode: "light",
  toggleMode: () => {},
  setMode: () => {},
});

export const useBrandTheme = () => useContext(BrandThemeContext);

const BrandThemeProvider = ({ children, defaultMode = "light" }) => {
  const [mode, setMode] = useState(() => {
    const saved = localStorage.getItem("brand-theme");
    return saved === "dark" || saved === "light" ? saved : defaultMode;
  });

  useEffect(() => {
    localStorage.setItem("brand-theme", mode);
    document.documentElement.setAttribute("data-theme", mode);
  }, [mode]);

  const muiTheme = useMemo(() => createSparquillMuiTheme(mode), [mode]);

  const antdTheme = useMemo(() => {
    const base = mode === "dark" ? sparquillDarkTheme : sparquillLightTheme;
    return {
      ...base,
      algorithm:
        mode === "dark"
          ? antdThemeApi.darkAlgorithm
          : antdThemeApi.defaultAlgorithm,
    };
  }, [mode]);

  const value = useMemo(
    () => ({
      mode,
      setMode,
      toggleMode: () => setMode((m) => (m === "light" ? "dark" : "light")),
    }),
    [mode]
  );

  return (
    <BrandThemeContext.Provider value={value}>
      <ConfigProvider theme={antdTheme}>
        <MuiThemeProvider theme={muiTheme}>
          <CssBaseline />
          {children}
        </MuiThemeProvider>
      </ConfigProvider>
    </BrandThemeContext.Provider>
  );
};

export default BrandThemeProvider;

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { CssBaseline, ThemeProvider as MuiThemeProvider } from "@mui/material";
import { ConfigProvider, theme as antdThemeApi } from "antd";
import { createNovalithMuiTheme } from "./muiTheme";
import { novalithDarkTheme, novalithLightTheme } from "./antdTheme";

const BrandThemeContext = createContext({
  mode: "light",
  toggleMode: () => {},
  setMode: () => {},
});

export const useBrandTheme = () => useContext(BrandThemeContext);

const BrandThemeProvider = ({ children, defaultMode = "light" }) => {
  const [mode, setMode] = useState(() => {
    const saved = localStorage.getItem("novalith-theme");
    return saved === "dark" || saved === "light" ? saved : defaultMode;
  });

  useEffect(() => {
    localStorage.setItem("novalith-theme", mode);
    document.documentElement.setAttribute("data-theme", mode);
  }, [mode]);

  const muiTheme = useMemo(() => createNovalithMuiTheme(mode), [mode]);

  const antdTheme = useMemo(() => {
    const base = mode === "dark" ? novalithDarkTheme : novalithLightTheme;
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

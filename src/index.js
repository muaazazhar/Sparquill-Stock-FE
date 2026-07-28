import React from "react";
import ReactDOM from "react-dom/client";
import "./brand/tokens.css";
import "./brand/components.css";
import "./index.css";
import Router from "./Components/Router/Router";
import { Provider } from "react-redux";
import store from "./Redux/store";
import { BrowserRouter } from "react-router-dom";
import { BrandThemeProvider } from "./brand";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <Provider store={store}>
    <BrandThemeProvider>
      <BrowserRouter>
        <Router />
      </BrowserRouter>
    </BrandThemeProvider>
  </Provider>
);

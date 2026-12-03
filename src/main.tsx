import React from "react";
import ReactDOM from "react-dom/client";
import "@fontsource-variable/noto-sans-arabic";
import "@fontsource/amiri/400.css";
import "@fontsource/amiri/700.css";
import App from "./App";
import { LanguageProvider } from "./language";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </React.StrictMode>,
);

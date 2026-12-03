import React from "react";
import ReactDOM from "react-dom/client";
import "@fontsource-variable/noto-sans-arabic";
import "@fontsource/amiri/400.css";
import "@fontsource/amiri/700.css";
import App from "./App";
import { LanguageProvider } from "./language";
import "./styles.css";

const root = document.getElementById("root")!;
const app = (
  <React.StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </React.StrictMode>
);

if (root.hasChildNodes()) {
  ReactDOM.hydrateRoot(root, app);
} else {
  ReactDOM.createRoot(root).render(app);
}

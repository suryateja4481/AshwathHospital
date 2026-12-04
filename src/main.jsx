import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";
import { injectStructuredData } from "./structuredData.js";
import { startContactTracking } from "./tracking.js";

injectStructuredData();
startContactTracking();

const root = document.getElementById("root");
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// Production pages arrive prerendered (scripts/prerender.mjs), so React
// attaches to the existing markup. The dev server sends an empty #root.
if (root.hasChildNodes()) {
  ReactDOM.hydrateRoot(root, app);
} else {
  ReactDOM.createRoot(root).render(app);
}

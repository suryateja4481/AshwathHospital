/*
 * Build-time entry used only by scripts/prerender.mjs (never shipped to the
 * browser). Renders the same <App /> the browser hydrates, at a given URL.
 */
import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App.jsx";

export { ROUTES, SITE } from "./data/site.js";
export { buildHospitalData } from "./structuredData.js";

export function render(url) {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </React.StrictMode>,
  );
}

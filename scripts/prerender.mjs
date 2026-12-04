/*
 * Build-time prerendering. Runs after `vite build` (see package.json).
 *
 * For each route in ROUTES it renders <App /> to HTML and writes a page whose
 * raw HTML already carries that route's title, meta description, canonical
 * link, the Hospital JSON-LD and the rendered page content:
 *
 *   /                -> dist/index.html
 *   /about           -> dist/about.html     (served by .htaccess, no redirect)
 *   ...
 *   unknown URLs     -> dist/404.html       (noindex, no canonical, HTTP 404)
 *
 * In the browser, main.jsx hydrates this markup instead of re-creating it, and
 * seo.js / structuredData.js update the same tags in place on navigation.
 *
 * No extra dependencies: Vite builds a temporary server bundle into .ssr/,
 * which is deleted at the end.
 */
import { readFile, writeFile, rm } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import { build } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, ".ssr");

const escapeHtml = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Replace exactly one match, or stop the build: never ship a half-edited page. */
function replaceOnce(html, pattern, replacement, what) {
  const matches = html.match(new RegExp(pattern.source, pattern.flags.replace("g", "") + "g"));
  if (!matches || matches.length !== 1) {
    throw new Error(`prerender: expected exactly one ${what} in index.html, found ${matches ? matches.length : 0}`);
  }
  return html.replace(pattern, () => replacement);
}

function fail(msg) {
  console.error(`prerender: ${msg}`);
  process.exit(1);
}

// 1. Server bundle of the app.
await build({
  root,
  logLevel: "warn",
  build: {
    ssr: "src/entry-server.jsx",
    outDir: ssrDir,
    emptyOutDir: true,
    copyPublicDir: false,
  },
});

const { render, ROUTES, SITE, buildHospitalData } = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);

// 2. The client build's index.html is the template (it has the hashed assets).
const template = await readFile(path.join(dist, "index.html"), "utf8");
if (/rel="canonical"|application\/ld\+json/.test(template)) {
  fail("index.html already contains a canonical or JSON-LD tag; it would be duplicated.");
}

// JSON-LD, escaped so no value can close the <script> element early.
const jsonLd = JSON.stringify(buildHospitalData()).replace(/</g, "\\u003c");
const jsonLdTag = `<script id="ld-hospital" type="application/ld+json">${jsonLd}</script>`;

function page({ url, title, description, canonical, noindex }) {
  let html = template;
  html = replaceOnce(html, /<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`, "<title>");
  html = replaceOnce(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    'meta description',
  );
  const head = [
    canonical ? `<link rel="canonical" href="${escapeHtml(canonical)}" />` : "",
    noindex ? `<meta name="robots" content="noindex" />` : "",
    jsonLdTag,
  ].filter(Boolean).join("\n    ");
  html = replaceOnce(html, /<\/head>/, `    ${head}\n  </head>`, "</head>");
  html = replaceOnce(html, /<div id="root"><\/div>/, `<div id="root">${render(url)}</div>`, '<div id="root">');
  return html;
}

// 3. One file per route, plus the 404 page.
const written = [];
for (const r of ROUTES) {
  if (!r.title || !r.description) fail(`route ${r.to} has no title or description in site.js`);
  const file = r.to === "/" ? "index.html" : `${r.to.slice(1)}.html`;
  const canonical = r.to === "/" ? `${SITE.url}/` : `${SITE.url}${r.to}`;
  await writeFile(path.join(dist, file), page({ url: r.to, title: r.title, description: r.description, canonical }));
  written.push([r.to, file]);
}
const home = ROUTES.find((r) => r.to === "/");
await writeFile(
  path.join(dist, "404.html"),
  page({
    url: "/404",
    title: `Page not found | ${SITE.name}`,
    description: home.description,
    canonical: null,
    noindex: true,
  }),
);
written.push(["(unknown URLs)", "404.html"]);

// 4. .htaccess must serve every prerendered route, or that URL would 404.
const htaccess = await readFile(path.join(dist, ".htaccess"), "utf8");
const rule = htaccess.match(/RewriteRule \^\(([^)]+)\)\/\?\$/);
const served = new Set(rule ? rule[1].split("|") : []);
for (const r of ROUTES) {
  if (r.to !== "/" && !served.has(r.to.slice(1))) {
    fail(`public/.htaccess does not route "${r.to}". Add "${r.to.slice(1)}" to the prerendered-pages RewriteRule.`);
  }
}

await rm(ssrDir, { recursive: true, force: true });
console.log("prerendered:");
for (const [url, file] of written) console.log(`  ${url.padEnd(17)} -> dist/${file}`);

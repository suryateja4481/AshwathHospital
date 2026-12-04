import { ROUTES, SITE } from "./data/site.js";

/*
 * Per-page <head> metadata: title, meta description, canonical link and, for
 * unknown URLs, a noindex. Each tag is looked up and updated in place, so
 * there is never more than one of each however often the route changes.
 *
 * The canonical always points at SITE.url plus the route's own path, never at
 * the address the visitor typed, so /about/, ?utm=... and www. all resolve to
 * https://ashwathhospital.com/about.
 */

/** "/about/" -> "/about"; "/" stays "/". */
function normalisePath(pathname) {
  return pathname.length > 1 ? pathname.replace(/\/+$/, "") || "/" : pathname;
}

export function findRoute(pathname) {
  const path = normalisePath(pathname);
  return ROUTES.find((r) => r.to === path) || null;
}

function upsertMeta(name, content) {
  let el = document.head.querySelector(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("name", name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function removeAll(selector) {
  document.head.querySelectorAll(selector).forEach((el) => el.remove());
}

export function applyPageMeta(pathname) {
  const route = findRoute(pathname);

  if (!route) {
    // 404: no canonical (it would point at a page that does not exist) and
    // ask search engines not to index the URL.
    document.title = `Page not found | ${SITE.name}`;
    removeAll('link[rel="canonical"]');
    upsertMeta("robots", "noindex");
    return;
  }

  document.title = route.title;
  upsertMeta("description", route.description);
  removeAll('meta[name="robots"]');

  const links = document.head.querySelectorAll('link[rel="canonical"]');
  links.forEach((el, i) => i > 0 && el.remove());
  const link = links[0] || document.head.appendChild(document.createElement("link"));
  link.setAttribute("rel", "canonical");
  link.setAttribute("href", route.to === "/" ? `${SITE.url}/` : `${SITE.url}${route.to}`);
}

import { MAPS_PIN, SITE } from "./data/site.js";

/*
 * schema.org data for search engines: one hospital, one address, one phone,
 * one pin. Built from site.js so it can never drift from what the page shows.
 * Keep these values identical to the Google Business Profile (same name,
 * address, phone and pin) - matching details are how Google ties the website
 * to a single listing instead of treating it as another place.
 *
 * Opening hours: confirmed by the hospital as a 24-hour emergency hospital,
 * open every day around the clock (matches SITE.hours).
 */

const SCRIPT_ID = "ld-hospital";

/** Only real profile links: drops the "#" placeholders and empty values. */
function officialProfiles() {
  return Object.values(SITE.social || {}).filter(
    (u) => typeof u === "string" && /^https:\/\/\S+$/.test(u),
  );
}

export function buildHospitalData() {
  const origin = SITE.url;
  const sameAs = officialProfiles();

  const data = {
    "@context": "https://schema.org",
    "@type": "Hospital",
    "@id": `${origin}/#hospital`,
    name: SITE.name,
    url: `${origin}/`,
    telephone: SITE.phoneHref.replace("tel:", ""),
    // The official mark (cross and cupped hands), as on the building signage.
    logo: `${origin}/icon-512.png`,
    // Photographs of the hospital building itself.
    image: [`${origin}/img/main-entrance.jpg`, `${origin}/img/facade.jpg`],
    address: {
      "@type": "PostalAddress",
      streetAddress: `${SITE.addressLines[1]}, Danavaipeta`,
      addressLocality: "Rajahmundry",
      addressRegion: "Andhra Pradesh",
      postalCode: SITE.postalCode,
      addressCountry: "IN",
    },
    geo: { "@type": "GeoCoordinates", latitude: MAPS_PIN.lat, longitude: MAPS_PIN.lng },
    hasMap: SITE.mapsUrl,
    // Ties the official and everyday city names to the same place.
    areaServed: {
      "@type": "City",
      name: SITE.cityOfficialName,
      alternateName: "Rajahmundry",
    },
    // Open 24 hours, 7 days (Google's documented form for round-the-clock).
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  };

  if (sameAs.length) data.sameAs = sameAs;
  return data;
}

/**
 * Writes the JSON-LD into <head>. Safe to call more than once: it reuses the
 * same <script id="ld-hospital"> rather than appending another copy.
 */
export function injectStructuredData() {
  let tag = document.getElementById(SCRIPT_ID);
  if (!tag) {
    tag = document.createElement("script");
    tag.id = SCRIPT_ID;
    tag.type = "application/ld+json";
    document.head.appendChild(tag);
  }
  tag.textContent = JSON.stringify(buildHospitalData());
}

import { SITE } from "./data/site.js";

/*
 * Sending an enquiry from the site. There is no server, so the appointment and
 * contact forms open WhatsApp with the patient's details typed in, addressed to
 * the hospital's number. The patient only has to press Send, and reception sees
 * the request on the hospital's WhatsApp.
 */

/** wa.me link to the hospital's WhatsApp with `lines` as the message text. */
export function whatsappUrl(lines) {
  const text = lines.filter(Boolean).join("\n");
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}

/**
 * Opens WhatsApp in a new tab (the app on phones, WhatsApp Web on computers),
 * so the site stays open behind it. Falls back to the same tab if the browser
 * blocks the new one.
 */
export function openWhatsApp(url) {
  // Not window.open(url, "_blank", "noopener"): with that flag the browser
  // always returns null, which looks like a blocked tab and would open
  // WhatsApp twice. Cut the link back to this page by hand instead.
  const win = window.open(url, "_blank");
  if (win) win.opener = null;
  else window.location.href = url;
}

/**
 * Reports a lead to analytics, if analytics is installed. Does nothing until
 * GA4 (window.gtag) or the Meta Pixel (window.fbq) is added to the site.
 *
 * @param {string} method  "whatsapp" (for now)
 * @param {string} source  which form sent it: "appointment" or "contact"
 */
export function trackLead(method, source) {
  try {
    window.gtag?.("event", "generate_lead", { method, form: source });
    window.fbq?.("track", "Contact", { method, form: source });
  } catch {
    // Analytics must never stop a patient from reaching the hospital.
  }
}

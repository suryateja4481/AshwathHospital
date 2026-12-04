/*
 * Counts the ways a visitor can contact the hospital, for GA4 and the Meta
 * Pixel (both loaded in index.html). One listener on the whole page covers
 * every phone, WhatsApp and email link, including ones added later, so no
 * component needs to know about analytics.
 *
 * GA4 events: phone_call_click, whatsapp_click, email_click (with the page
 * they were clicked on). Meta: a standard "Contact" event for phone and
 * WhatsApp. Form submits are reported separately by trackLead() in
 * contactActions.js as GA4 "generate_lead".
 *
 * Nothing the visitor typed or the number they dialled is ever sent.
 */

function send(gaEvent, method) {
  try {
    window.gtag?.("event", gaEvent, { method, page_path: window.location.pathname });
    if (method !== "email") window.fbq?.("track", "Contact", { method });
  } catch {
    // Analytics must never get in the way of a patient contacting the hospital.
  }
}

export function startContactTracking() {
  document.addEventListener(
    "click",
    (event) => {
      const link = event.target.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href");
      if (href.startsWith("tel:")) send("phone_call_click", "phone");
      else if (href.startsWith("https://wa.me/")) send("whatsapp_click", "whatsapp");
      else if (href.startsWith("mailto:")) send("email_click", "email");
    },
    { capture: true },
  );
}

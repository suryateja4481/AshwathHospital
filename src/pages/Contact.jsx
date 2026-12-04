import { useState } from "react";
import Icon from "../components/Icons.jsx";
import { Button, PageBanner, Reveal, Section } from "../components/ui.jsx";
import { DEPARTMENTS, SITE } from "../data/site.js";
import { openWhatsApp, trackLead, whatsappUrl } from "../contactActions.js";

const field =
  "w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-[15px] text-ink-900 outline-none transition-colors placeholder:text-ink-400 focus:border-accent-400 focus:ring-4 focus:ring-accent-50";

const CARDS = [
  {
    icon: "pin",
    title: "Visit us",
    lines: SITE.addressLines,
    action: { label: "Open in Maps", href: SITE.mapsUrl, external: true },
  },
  {
    icon: "phone",
    title: "Call us",
    lines: [SITE.phone, "Reception & appointments"],
    action: { label: "Call now", href: SITE.phoneHref },
  },
  {
    icon: "mail",
    title: "Email us",
    lines: [SITE.email, "We reply within one working day"],
    action: { label: "Send an email", href: `mailto:${SITE.email}` },
  },
  {
    icon: "clock",
    title: "Opening hours",
    lines: ["Emergency & casualty: 24 x 7", "OPD: call reception to confirm"],
    action: { label: "Call reception", href: SITE.phoneHref },
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [waLink, setWaLink] = useState("");

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  };

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (form.phone.replace(/[^\d]/g, "").length < 10)
      next.phone = "Please enter a valid 10-digit number.";
    if (!form.message.trim()) next.message = "Please tell us how we can help.";
    setErrors(next);
    if (Object.keys(next).length) return;

    // No backend on this site - open WhatsApp with the enquiry typed in,
    // addressed to the hospital (see contactActions.js).
    const url = whatsappUrl([
      "Enquiry (from the website)",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email && `Email: ${form.email}`,
      form.subject && `Regarding: ${form.subject}`,
      `Message: ${form.message}`,
    ]);

    setWaLink(url);
    trackLead("whatsapp", "contact");
    openWhatsApp(url);
    setSent(true);
  };

  return (
    <>
      <PageBanner
        eyebrow="Contact"
        title="Get in touch with Ashwath Hospital"
        sub="Call reception for appointments and enquiries, or send us a message and we will call you back."
        image="/img/reception-sign.jpg"
      />

      {/* Contact cards */}
      <Section className="!pb-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((c, i) => (
            <Reveal key={c.title} delay={i * 80} className="h-full">
              <div className="flex h-full flex-col rounded-2xl bg-mist p-6 ring-1 ring-line transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl hover:shadow-ink-900/10">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-ink-900 shadow-sm">
                  <Icon name={c.icon} className="h-6 w-6" />
                </span>
                <h2 className="mt-4 text-lg font-bold">{c.title}</h2>
                <div className="mt-2 flex-1 space-y-0.5">
                  {c.lines.map((line) => (
                    <p key={line} className="text-[15px] leading-relaxed text-ink-500">
                      {line}
                    </p>
                  ))}
                </div>
                <a
                  href={c.action.href}
                  {...(c.action.external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-accent-600 hover:text-accent-700"
                >
                  {c.action.label}
                  <Icon name="chevronRight" className="h-3.5 w-3.5" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Form + map */}
      <Section tone="mist">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Form */}
          <Reveal>
            <div className="rounded-2xl bg-white p-7 ring-1 ring-line sm:p-9">
              <h2 className="text-2xl font-bold">Send us a message</h2>
              <p className="mt-2 text-[15px] text-ink-400">
                Fields marked <span className="text-alert-500">*</span> are required.
              </p>

              {sent ? (
                <div className="mt-8 rounded-xl bg-accent-50 p-6 text-center ring-1 ring-accent-100">
                  <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-accent-100 text-accent-600">
                    <Icon name="check" className="h-6 w-6" strokeWidth={2.2} />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-ink-900">
                    Your message is ready to send
                  </h3>
                  <p className="mt-2 text-[15px] text-ink-500">
                    We have opened WhatsApp with your message filled in. Please press Send there.
                    If WhatsApp did not open, tap the button below or call us on{" "}
                    <a href={SITE.phoneHref} className="font-semibold underline">
                      {SITE.phone}
                    </a>
                    .
                  </p>
                  <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
                    <Button href={waLink} external iconLeft="whatsapp">
                      Open WhatsApp
                    </Button>
                    <Button variant="outline" onClick={() => setSent(false)}>
                      Write another message
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={submit} className="mt-7 space-y-4" noValidate>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-name" className="mb-1.5 block text-sm font-medium text-ink-900">
                        Full name <span className="text-alert-500">*</span>
                      </label>
                      <input
                        id="c-name"
                        value={form.name}
                        onChange={set("name")}
                        placeholder="Your name"
                        className={field}
                        aria-invalid={!!errors.name}
                      />
                      {errors.name && <p className="mt-1.5 text-sm text-alert-500">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="c-phone" className="mb-1.5 block text-sm font-medium text-ink-900">
                        Phone <span className="text-alert-500">*</span>
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        inputMode="tel"
                        value={form.phone}
                        onChange={set("phone")}
                        placeholder="10-digit mobile number"
                        className={field}
                        aria-invalid={!!errors.phone}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-sm text-alert-500">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-email" className="mb-1.5 block text-sm font-medium text-ink-900">
                        Email
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        value={form.email}
                        onChange={set("email")}
                        placeholder="you@example.com"
                        className={field}
                      />
                    </div>
                    <div>
                      <label htmlFor="c-subject" className="mb-1.5 block text-sm font-medium text-ink-900">
                        Regarding
                      </label>
                      <select
                        id="c-subject"
                        value={form.subject}
                        onChange={set("subject")}
                        className={field}
                      >
                        <option value="">General enquiry</option>
                        <option value="Appointment">Appointment</option>
                        {DEPARTMENTS.map((d) => (
                          <option key={d.slug} value={d.name}>
                            {d.name}
                          </option>
                        ))}
                        <option value="Reports and records">Reports and records</option>
                        <option value="Billing and insurance">Billing and insurance</option>
                        <option value="Feedback">Feedback</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-msg" className="mb-1.5 block text-sm font-medium text-ink-900">
                      Message <span className="text-alert-500">*</span>
                    </label>
                    <textarea
                      id="c-msg"
                      rows={5}
                      value={form.message}
                      onChange={set("message")}
                      placeholder="How can we help?"
                      className={`${field} resize-none`}
                      aria-invalid={!!errors.message}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-sm text-alert-500">{errors.message}</p>
                    )}
                  </div>

                  <Button type="submit" size="lg" iconLeft="whatsapp" className="w-full sm:w-auto">
                    Send on WhatsApp
                  </Button>
                </form>
              )}
            </div>
          </Reveal>

          {/* Map + photo */}
          <Reveal delay={100} className="space-y-6">
            <div className="overflow-hidden rounded-2xl ring-1 ring-line">
              <iframe
                title="Map to Ashwath Hospital"
                src={SITE.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[320px] w-full border-0 sm:h-[380px]"
              />
            </div>

            <div className="overflow-hidden rounded-2xl ring-1 ring-line">
              <img
                src="/img/facade-sign.jpg"
                alt="The Ashwath Hospital building frontage"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <div className="flex items-start gap-4 rounded-2xl bg-ink-900 p-6 text-white">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/10 ring-1 ring-white/20">
                <Icon name="ambulance" className="h-6 w-6" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-white">Emergency? Call straight away</h3>
                <p className="mt-1 text-[15px] text-accent-100">
                  Our casualty is open 24 x 7 —{" "}
                  <a href={SITE.emergencyHref} className="font-semibold text-accent-300 underline">
                    {SITE.emergencyPhone}
                  </a>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}

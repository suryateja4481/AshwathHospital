import { useEffect, useRef, useState } from "react";
import Icon from "./Icons.jsx";
import { Button } from "./ui.jsx";
import { DEPARTMENTS, SITE } from "../data/site.js";
import { openWhatsApp, trackLead, whatsappUrl } from "../contactActions.js";

/*
 * There is no server behind this site, so a submitted form opens WhatsApp with
 * the request typed in, addressed to the hospital (see contactActions.js). If a
 * booking backend is added later, replace the body of `submit()` with the API
 * call - nothing else in the component needs to change.
 */

const EMPTY = {
  name: "",
  phone: "",
  department: "",
  date: "",
  message: "",
};

const field =
  "w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-[15px] text-ink-900 outline-none transition-colors placeholder:text-ink-400 focus:border-accent-400 focus:ring-4 focus:ring-accent-50";

export default function AppointmentModal({ open, onClose }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [waLink, setWaLink] = useState("");
  const firstFieldRef = useRef(null);
  const dialogRef = useRef(null);

  // Reset to a clean form each time the dialog is opened.
  useEffect(() => {
    if (open) {
      setForm(EMPTY);
      setErrors({});
      setSent(false);
      // Wait for the entrance transition before pulling focus.
      const t = setTimeout(() => firstFieldRef.current?.focus(), 120);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab") return;
      // Keep keyboard focus inside the dialog while it is open.
      const nodes = dialogRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), input, select, textarea',
      );
      if (!nodes?.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    // Indian mobile numbers, tolerant of spaces, dashes and a +91 prefix.
    const digits = form.phone.replace(/[^\d]/g, "");
    if (!digits) next.phone = "Please enter a phone number.";
    else if (digits.length < 10) next.phone = "Please enter a valid 10-digit number.";
    return next;
  };

  const submit = (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) return;

    const url = whatsappUrl([
      "Appointment request (from the website)",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.department && `Department: ${form.department}`,
      form.date && `Preferred date: ${form.date}`,
      form.message && `Message: ${form.message}`,
    ]);

    setWaLink(url);
    trackLead("whatsapp", "appointment");
    openWhatsApp(url);
    setSent(true);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex justify-center overflow-y-auto p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="appointment-title"
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="fixed inset-0 bg-ink-900/60 backdrop-blur-sm"
      />

      <div
        ref={dialogRef}
        // Auto margins, not items-center/items-end: they centre the card (or
        // sit it at the bottom on phones) when it fits, but collapse to zero
        // when it is taller than the screen, so its top is never cut off.
        className="relative mt-auto w-full max-w-lg rounded-t-3xl bg-white shadow-2xl sm:mb-auto sm:rounded-3xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 rounded-t-3xl bg-ink-900 px-6 py-5 text-white sm:px-8">
          <div>
            <h2 id="appointment-title" className="text-xl font-bold text-white">
              Book an Appointment
            </h2>
            <p className="mt-1 text-sm text-accent-100">
              Fill in your details and send them to our reception on WhatsApp.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <Icon name="close" className="h-4.5 w-4.5" />
          </button>
        </div>

        {sent ? (
          <div className="px-6 py-10 text-center sm:px-8">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent-50 text-accent-600">
              <Icon name="check" className="h-7 w-7" strokeWidth={2.2} />
            </span>
            <h3 className="mt-5 text-xl font-bold">Your request is ready to send</h3>
            <p className="mx-auto mt-2 max-w-sm text-[15px] text-ink-400">
              We have opened WhatsApp with your details filled in. Please press Send there and our
              reception will confirm your appointment. If WhatsApp did not open, tap the button
              below or call us.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href={waLink} external iconLeft="whatsapp">
                Open WhatsApp
              </Button>
              <Button variant="outline" href={SITE.phoneHref} iconLeft="phone">
                {SITE.phone}
              </Button>
              <Button variant="outline" onClick={onClose}>
                Close
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-4 px-6 py-6 sm:px-8" noValidate>
            <div>
              <label htmlFor="ap-name" className="mb-1.5 block text-sm font-medium text-ink-900">
                Full name <span className="text-alert-500">*</span>
              </label>
              <input
                ref={firstFieldRef}
                id="ap-name"
                value={form.name}
                onChange={set("name")}
                placeholder="Your name"
                className={field}
                aria-invalid={!!errors.name}
              />
              {errors.name && <p className="mt-1.5 text-sm text-alert-500">{errors.name}</p>}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="ap-phone" className="mb-1.5 block text-sm font-medium text-ink-900">
                  Phone <span className="text-alert-500">*</span>
                </label>
                <input
                  id="ap-phone"
                  type="tel"
                  inputMode="tel"
                  value={form.phone}
                  onChange={set("phone")}
                  placeholder="10-digit mobile number"
                  className={field}
                  aria-invalid={!!errors.phone}
                />
                {errors.phone && <p className="mt-1.5 text-sm text-alert-500">{errors.phone}</p>}
              </div>
              <div>
                <label htmlFor="ap-date" className="mb-1.5 block text-sm font-medium text-ink-900">
                  Preferred date
                </label>
                <input
                  id="ap-date"
                  type="date"
                  value={form.date}
                  onChange={set("date")}
                  className={field}
                />
              </div>
            </div>

            <div>
              <label htmlFor="ap-dept" className="mb-1.5 block text-sm font-medium text-ink-900">
                Department
              </label>
              <select
                id="ap-dept"
                value={form.department}
                onChange={set("department")}
                className={field}
              >
                <option value="">Not sure / General enquiry</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d.slug} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="ap-msg" className="mb-1.5 block text-sm font-medium text-ink-900">
                What can we help with?
              </label>
              <textarea
                id="ap-msg"
                rows={3}
                value={form.message}
                onChange={set("message")}
                placeholder="Briefly describe your concern (optional)"
                className={`${field} resize-none`}
              />
            </div>

            <Button type="submit" size="lg" iconLeft="whatsapp" className="w-full">
              Send on WhatsApp
            </Button>

            <p className="text-center text-[13px] text-ink-400">
              For an emergency, please call{" "}
              <a href={SITE.emergencyHref} className="font-medium text-ink-900 underline">
                {SITE.emergencyPhone}
              </a>{" "}
              &mdash; we are open 24 x 7.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

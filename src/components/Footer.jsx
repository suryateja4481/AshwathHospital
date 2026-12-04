import { useState } from "react";
import { Link } from "react-router-dom";
import { LogoLockup } from "./Logo.jsx";
import Icon from "./Icons.jsx";
import { FOOTER_LINKS, SITE } from "../data/site.js";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return;
    // No backend on this site - hand the signup to the hospital by email.
    window.location.href =
      `mailto:${SITE.email}?subject=${encodeURIComponent("Newsletter signup")}` +
      `&body=${encodeURIComponent(`Please add this address to the newsletter: ${email}`)}`;
    setDone(true);
  };

  return (
    <div>
      <h3 className="mb-4 text-[13px] font-bold uppercase tracking-[0.12em] text-white">
        Newsletter
      </h3>
      <p className="mb-4 text-[13.5px] leading-relaxed text-accent-100/80">
        Subscribe to our newsletter for health tips and updates.
      </p>

      {done ? (
        <p className="flex items-center gap-2 rounded-xl bg-white/10 px-3.5 py-3 text-[13px] text-white">
          <Icon name="check" className="h-4 w-4 shrink-0 text-accent-300" strokeWidth={3} />
          Thanks &mdash; check your email app to send.
        </p>
      ) : (
        <form onSubmit={submit} className="flex gap-2">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            aria-label="Your email address"
            className="min-w-0 flex-1 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-[13.5px] text-white outline-none transition-colors placeholder:text-accent-100/60 focus:border-white/40 focus:bg-white/15"
          />
          <button
            type="submit"
            aria-label="Subscribe"
            className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-xl bg-accent-500 text-white transition-colors hover:bg-accent-400"
          >
            <Icon name="send" className="h-[18px] w-[18px]" />
          </button>
        </form>
      )}
    </div>
  );
}

export default function Footer({ onBook }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink-900 text-accent-100">
      <div className="container-x py-11 sm:py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr_1.2fr]">
          {/* identity */}
          <div>
            <LogoLockup light />
            <p className="mt-5 max-w-xs text-[13.5px] leading-relaxed text-accent-100/80">
              Compassionate care, advanced technology and expert medical professionals for a
              healthier tomorrow.
            </p>
            <div className="mt-5 flex gap-2.5">
              {[
                ["facebook", SITE.social.facebook, "Facebook"],
                ["twitter", SITE.social.twitter, "X / Twitter"],
                ["youtube", SITE.social.youtube, "YouTube"],
                ["instagram", SITE.social.instagram, "Instagram"],
              ].map(([icon, href, label]) => (
                <a
                  key={icon}
                  href={href}
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-accent-500"
                >
                  <Icon name={icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* link groups */}
          {FOOTER_LINKS.map((group) => (
            <div key={group.title}>
              <h3 className="mb-4 text-[13px] font-bold uppercase tracking-[0.12em] text-white">
                {group.title}
              </h3>
              <ul className="space-y-2.5 text-[13.5px]">
                {group.links.map((l) => (
                  <li key={l.label}>
                    {l.action === "book" ? (
                      <button
                        type="button"
                        onClick={onBook}
                        className="text-left transition-colors hover:text-white"
                      >
                        {l.label}
                      </button>
                    ) : (
                      <Link to={l.to} className="transition-colors hover:text-white">
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* contact */}
          <div>
            <h3 className="mb-4 text-[13px] font-bold uppercase tracking-[0.12em] text-white">
              Contact Us
            </h3>
            <ul className="space-y-3.5 text-[13.5px]">
              <li className="flex items-start gap-2.5">
                <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                <span>
                  {SITE.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                <a href={SITE.phoneHref} className="transition-colors hover:text-white">
                  {SITE.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                <a href={`mailto:${SITE.email}`} className="transition-colors hover:text-white">
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                <span>{SITE.hours}</span>
              </li>
            </ul>
          </div>

          <Newsletter />
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-[12.5px] text-accent-100/70 sm:flex-row">
          {/* The year is baked in at build time by prerendering; the browser
              may compute a later one, which React then quietly updates. */}
          <p suppressHydrationWarning>
            &copy; {year} {SITE.name}. All rights reserved.
          </p>
          <p>{SITE.promise}</p>
        </div>
      </div>
    </footer>
  );
}

import Icon from "./Icons.jsx";
import { Button, Reveal } from "./ui.jsx";
import { LOCATION_FEATURES, SITE, VISITING_HOURS } from "../data/site.js";

export default function LocationSection() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-white via-accent-50/40 to-white">
      {/* faint map pin, echoing the artwork */}
      <svg
        className="pointer-events-none absolute left-[46%] top-4 hidden h-28 w-28 text-accent-100/70 lg:block"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 22s7.6-6.4 7.6-12A7.6 7.6 0 0 0 4.4 10c0 5.6 7.6 12 7.6 12Z" />
        <circle cx="12" cy="9.8" r="2.9" fill="#fff" />
      </svg>

      <div className="container-wide relative py-12 sm:py-14 lg:py-16">
        <div className="grid items-start gap-12 lg:grid-cols-[1.12fr_1fr] lg:gap-14">
          {/* ------------------------------------------------------- copy */}
          <Reveal>
            <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-accent-500">
              <span className="h-px w-10 bg-accent-400" />
              Finding Us
            </p>

            <h2 className="mt-5 font-display text-[30px] font-bold leading-[1.12] sm:text-[36px] lg:text-[40px]">
              Easy to reach,
              <br />
              easier to get the <span className="text-accent-500">care you need</span>
            </h2>

            <p className="mt-5 max-w-lg text-[15.5px] leading-relaxed text-ink-500">
              Ashwath Hospital is centrally located with convenient access, ample parking and clear
              signage, so your visit is smooth from the moment you arrive.
            </p>

            {/* three access points */}
            <ul className="mt-8 grid gap-4 sm:grid-cols-3">
              {LOCATION_FEATURES.map((f) => (
                <li
                  key={f.title}
                  className="rounded-2xl bg-white p-5 ring-1 ring-line/70 transition-shadow duration-300 hover:shadow-[0_6px_24px_rgba(11,35,64,0.09)]"
                >
                  <span className={`grid h-11 w-11 place-items-center rounded-full ${f.tint}`}>
                    <Icon name={f.icon} className="h-[21px] w-[21px]" />
                  </span>
                  <h3 className="mt-4 text-[15px] font-bold leading-snug text-ink-900">
                    {f.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-500">{f.body}</p>
                </li>
              ))}
            </ul>

            {/* visiting hours */}
            <div className="mt-5 rounded-2xl bg-white p-6 ring-1 ring-line/70">
              <div className="flex items-center gap-3.5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent-50 text-accent-500">
                  <Icon name="clock" className="h-[21px] w-[21px]" />
                </span>
                <h3 className="text-[16px] font-bold text-ink-900">Visiting Hours</h3>
              </div>

              <dl className="mt-5 grid gap-5 sm:grid-cols-2 sm:gap-0">
                {VISITING_HOURS.map((h, i) => (
                  <div key={h.label} className={i > 0 ? "sm:border-l sm:border-line sm:pl-6" : ""}>
                    <dt className="text-[14px] font-semibold text-accent-600">{h.label}</dt>
                    <dd className="mt-1.5 space-y-0.5 text-[13.5px] text-ink-500">
                      {h.lines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={SITE.directionsUrl} external size="lg" iconLeft="send" icon="arrowRight">
                Get Directions
              </Button>
              <Button variant="outline" size="lg" href={SITE.phoneHref} iconLeft="phone" icon="arrowRight">
                Call Us
              </Button>
            </div>
          </Reveal>

          {/* --------------------------------------------- photo + address */}
          <Reveal delay={120}>
            <div className="relative overflow-hidden rounded-3xl shadow-[0_10px_40px_rgba(11,35,64,0.14)]">
              <img
                src="/img/hero-bg.jpg"
                alt="The Ashwath Hospital building"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover object-[60%_center]"
              />

              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="absolute right-4 top-4 flex items-center gap-3 rounded-xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur-sm transition-transform hover:-translate-y-0.5"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent-50 text-accent-500">
                  <Icon name="pin" className="h-[18px] w-[18px]" />
                </span>
                <span className="leading-tight">
                  <span className="block text-[13.5px] font-bold text-ink-900">{SITE.name}</span>
                  <span className="mt-0.5 flex items-center gap-1 text-[12px] font-medium text-accent-600">
                    View on Google Maps
                    <Icon name="arrowRight" className="h-3 w-3" />
                  </span>
                </span>
              </a>
            </div>

            {/* address card, on a live map */}
            <div className="relative mt-5 overflow-hidden rounded-3xl bg-white shadow-[0_6px_28px_rgba(11,35,64,0.10)] ring-1 ring-line/70">
              <iframe
                title="Map to Ashwath Hospital"
                src={SITE.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="pointer-events-none absolute inset-0 h-full w-full border-0 opacity-70"
                aria-hidden="true"
                tabIndex={-1}
              />
              <div className="relative flex min-h-[132px] flex-wrap items-center justify-between gap-5 bg-white/80 p-6 backdrop-blur-[3px]">
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent-50 text-accent-500">
                    <Icon name="pin" className="h-[21px] w-[21px]" />
                  </span>
                  <span className="leading-snug">
                    <span className="block text-[16px] font-bold text-ink-900">{SITE.name}</span>
                    <span className="mt-1 block text-[13.5px] text-ink-500">
                      {SITE.addressLines.slice(1).join(", ")}
                    </span>
                  </span>
                </div>

                <Button href={SITE.mapsUrl} external variant="outline" icon="arrowRight">
                  Open in Maps
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

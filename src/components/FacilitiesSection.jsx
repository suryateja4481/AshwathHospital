import { useState } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icons.jsx";
import { Reveal } from "./ui.jsx";
import { FACILITY_CARDS, FLOOR_PLAN } from "../data/site.js";

/*
 * Floor-by-floor explorer. The left rail selects a floor; the right panel
 * shows what is on it. Floor numbers and contents come straight from the
 * lift-lobby signage, so they match what a visitor reads in the building.
 */
export default function FacilitiesSection() {
  const [active, setActive] = useState(0);
  const floor = FLOOR_PLAN[active];

  const step = (dir) =>
    setActive((i) => (i + dir + FLOOR_PLAN.length) % FLOOR_PLAN.length);

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-accent-50/60 via-white to-accent-50/30">
      {/* building photograph, feathered into the top-right corner */}
      <div className="pointer-events-none absolute right-0 top-0 hidden h-[330px] w-[42%] lg:block">
        <img
          src="/img/main-entrance.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="h-full w-full object-cover object-[center_30%] opacity-45"
          style={{
            maskImage:
              "radial-gradient(85% 95% at 80% 22%, #000 18%, rgba(0,0,0,0.35) 52%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(85% 95% at 80% 22%, #000 18%, rgba(0,0,0,0.35) 52%, transparent 75%)",
          }}
        />
      </div>
      {/* faint crosses */}
      <svg
        className="pointer-events-none absolute left-[46%] top-10 hidden h-12 w-12 text-accent-200/60 lg:block"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M9.2 2h5.6a1 1 0 0 1 1 1v5.2H21a1 1 0 0 1 1 1v5.6a1 1 0 0 1-1 1h-5.2V21a1 1 0 0 1-1 1H9.2a1 1 0 0 1-1-1v-5.2H3a1 1 0 0 1-1-1V9.2a1 1 0 0 1 1-1h5.2V3a1 1 0 0 1 1-1Z" />
      </svg>

      <div className="container-wide relative py-12 sm:py-14 lg:py-16">
        {/* ------------------------------------------------------- heading */}
        <Reveal className="max-w-2xl">
          <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-accent-500">
            <span className="h-px w-10 bg-accent-400" />
            Our Infrastructure
          </p>

          <h2 className="mt-5 font-display text-[30px] font-bold leading-[1.12] sm:text-[38px] lg:text-[44px]">
            Modern Facilities for
            <br />
            <span className="text-accent-500">Comprehensive Care</span>
          </h2>

          <p className="mt-5 text-[15.5px] leading-relaxed text-ink-500">
            A well-planned, multi-floor hospital designed to provide seamless, comfortable and
            efficient care for every patient.
          </p>
        </Reveal>

        {/* -------------------------------------------- floor rail + panel */}
        <div className="mt-10 grid gap-5 lg:grid-cols-[320px_1fr] lg:gap-6">
          {/* rail */}
          <div className="flex gap-3 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
            {FLOOR_PLAN.map((f, i) => {
              const on = i === active;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={on}
                  className={`group flex min-w-[240px] shrink-0 items-center gap-4 rounded-2xl px-5 py-4 text-left transition-all duration-300 lg:min-w-0 ${
                    on
                      ? "bg-accent-500 text-white shadow-lg shadow-accent-500/25"
                      : "bg-white text-ink-900 ring-1 ring-line/70 hover:bg-accent-50/60"
                  }`}
                >
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-full font-display text-[15px] font-bold ${
                      on ? "bg-white text-accent-600" : "bg-accent-50 text-accent-600"
                    }`}
                  >
                    {i + 1}
                  </span>

                  <span className="min-w-0 flex-1 leading-tight">
                    <span className="block text-[15px] font-bold">{f.label}</span>
                    <span
                      className={`mt-0.5 block truncate text-[12.5px] ${
                        on ? "text-white/80" : "text-ink-400"
                      }`}
                    >
                      {f.sub}
                    </span>
                  </span>

                  <Icon
                    name="arrowRight"
                    className={`h-[18px] w-[18px] shrink-0 transition-transform ${
                      on ? "text-white" : "text-ink-400 group-hover:translate-x-0.5"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* detail panel */}
          <div className="rounded-3xl bg-white p-5 shadow-[0_6px_30px_rgba(11,35,64,0.08)] ring-1 ring-line/60 sm:p-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_minmax(0,44%)] lg:gap-7">
              {/* copy */}
              <div key={floor.id} className="reveal is-in">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-accent-500">
                  {floor.label}
                </p>
                <h3 className="mt-2.5 font-display text-[20px] font-bold leading-snug text-ink-900 sm:text-[23px]">
                  {floor.heading}
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-ink-500">{floor.blurb}</p>

                <ul className="mt-6 grid gap-x-5 gap-y-5 sm:grid-cols-2">
                  {floor.features.map((f) => (
                    <li key={f.title} className="flex items-start gap-3">
                      <span
                        className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${f.tint}`}
                      >
                        <Icon name={f.icon} className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 leading-tight">
                        <span className="block text-[13.5px] font-bold text-ink-900">
                          {f.title}
                        </span>
                        <span className="mt-0.5 block text-[12.5px] leading-snug text-ink-400">
                          {f.sub}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/*
                Photograph is absolutely positioned so it never drives the
                panel height - floors 3 and 4 use portrait shots, which
                otherwise stretched the row and left the copy stranded above
                a block of white space.
              */}
              <div className="relative min-h-[260px] overflow-hidden rounded-2xl lg:min-h-[320px]">
                <img
                  key={floor.image}
                  src={floor.image}
                  alt={floor.caption}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />

                <span className="absolute bottom-3 left-3 flex items-center gap-2 rounded-lg bg-white/95 px-3 py-2 text-[12.5px] font-semibold text-ink-900 shadow-md backdrop-blur-sm">
                  <Icon name="image" className="h-4 w-4 text-accent-500" />
                  {floor.caption}
                </span>

                <div className="absolute bottom-3 right-3 flex gap-2">
                  {[
                    ["Previous floor", -1, "rotate-180"],
                    ["Next floor", 1, ""],
                  ].map(([label, dir, spin]) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => step(dir)}
                      aria-label={label}
                      className="grid h-9 w-9 place-items-center rounded-full bg-white/95 text-ink-900 shadow-md transition-colors hover:bg-accent-500 hover:text-white"
                    >
                      <Icon name="arrowRight" className={`h-4 w-4 ${spin}`} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --------------------------------------------------- highlights */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {FACILITY_CARDS.map((c, i) => (
            <Reveal key={c.title} delay={(i % 4) * 70} className="h-full">
              <Link
                to="/facilities"
                className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_4px_22px_rgba(11,35,64,0.07)] ring-1 ring-line/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_34px_rgba(11,35,64,0.13)]"
              >
                <div className="overflow-hidden">
                  <img
                    src={c.image}
                    alt={c.title}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 items-center gap-3.5 p-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-50 text-accent-500">
                    <Icon name={c.icon} className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1 leading-tight">
                    <span className="block text-[13.5px] font-bold leading-tight text-ink-900">{c.title}</span>
                    <span className="mt-0.5 block text-[12.5px] text-ink-400">{c.sub}</span>
                  </span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent-50 text-accent-600 transition-colors group-hover:bg-accent-500 group-hover:text-white">
                    <Icon name="arrowRight" className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

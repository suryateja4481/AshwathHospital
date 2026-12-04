import { Link } from "react-router-dom";
import Icon from "./Icons.jsx";
import { Button, Reveal } from "./ui.jsx";
import { ABOUT_STATS, TOUR } from "../data/site.js";

/*
 * The photograph bleeds off the left edge with an arc on its right, mirroring
 * the curve on the department cards: `ellipse(94% 105% at 0% 50%)` bulges the
 * right edge outward at the vertical centre and eases it back at the corners.
 * Applied from lg up; below that the photo runs full width with square edges.
 *
 * Note the photo is absolutely positioned against the UPPER block only, not
 * the whole section - otherwise it runs on behind the stats bar and the
 * commitments row underneath it.
 */

function TourPill() {
  const live = Boolean(TOUR.tourUrl);

  const inner = (
    <>
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent-500 text-white">
        <Icon name={live ? "play" : "building"} className="h-4 w-4" />
      </span>
      <span className="leading-tight">
        <span className="block text-[13px] font-bold text-ink-900">
          {live ? "Take a quick tour" : TOUR.title}
        </span>
        <span className="mt-0.5 block text-[11px] text-ink-400">
          {live ? TOUR.title : TOUR.sub}
        </span>
      </span>
    </>
  );

  const cls =
    "absolute bottom-2.5 left-2.5 flex items-center gap-2.5 rounded-xl bg-white/95 px-3 py-2 shadow-lg backdrop-blur-sm transition-transform hover:-translate-y-0.5";

  return live ? (
    <a href={TOUR.tourUrl} target="_blank" rel="noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link to="/facilities" className={cls}>
      {inner}
    </Link>
  );
}

export default function AboutSection() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-accent-50/70 via-white to-white">
      {/* faint decorative shapes */}
      <div className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full bg-accent-100/25 blur-3xl" />
      <div
        className="pointer-events-none absolute left-[44%] top-16 hidden h-[520px] w-[520px] rounded-full border border-accent-200/40 lg:block"
        aria-hidden="true"
      />

      {/* ============================ upper block: photograph + copy ======= */}
      <div className="relative">
        <div className="lg:absolute lg:inset-y-0 lg:left-0 lg:w-[52%]">
          <div className="relative h-[340px] sm:h-[420px] lg:h-full">
            <img
              src="/img/main-entrance.jpg"
              alt="The main entrance of Ashwath Hospital"
              loading="lazy"
              className="h-full w-full object-cover object-[center_45%] lg:[clip-path:ellipse(94%_105%_at_0%_50%)]"
            />

            {/* inset reception photograph carrying the tour pill */}
            <div className="absolute bottom-5 right-4 w-[58%] max-w-[320px] rounded-2xl bg-white p-1.5 shadow-2xl sm:bottom-7 lg:bottom-28 lg:right-0 xl:right-6">
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src="/img/reception-wide.jpg"
                  alt="The reception and waiting area"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <TourPill />
              </div>
            </div>
          </div>
        </div>

        <div className="container-wide relative">
          <div className="py-12 lg:min-h-[520px] lg:py-14 lg:pl-[56%]">
            <Reveal>
              <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-accent-500">
                <span className="h-px w-10 bg-accent-400" />
                About Ashwath Hospital
              </p>

              <h2 className="mt-5 font-display text-[30px] font-bold leading-[1.12] sm:text-[38px] lg:text-[42px]">
                Built around the treatment,
                <br />
                <span className="text-accent-500">not just the visit</span>
              </h2>

              <div className="mt-6 space-y-4 text-[15.5px] leading-relaxed text-ink-500">
                <p>
                  Ashwath Hospital is a multi-speciality hospital arranged over four floors, with
                  outpatient consulting and the laboratory at the entrance, wards above, and the
                  operation theatre complex and post-operative ICU at the top.
                </p>
                <p>
                  Surgery and paediatrics are led by resident consultants, so the specialist who
                  assesses you is the one who treats you. Around them sits the infrastructure that
                  makes that work &mdash; a laminar-flow theatre, neonatal and paediatric intensive
                  care, an in-house laboratory and pharmacy, and a casualty that never closes.
                </p>
              </div>

              <Button className="mt-8" to="/about" icon="arrowRight" size="lg">
                More about us
              </Button>
            </Reveal>
          </div>
        </div>
      </div>

      {/* ============================================= stats bar, overlapping */}
      <div className="container-wide relative z-10 pb-12 sm:pb-16">
        <Reveal>
          <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-line shadow-[0_12px_44px_rgba(11,35,64,0.12)] ring-1 ring-line sm:grid-cols-2 lg:-mt-14 lg:grid-cols-4">
            {ABOUT_STATS.map((s) => (
              <div key={s.label} className="flex items-center gap-4 bg-white px-6 py-6">
                <span
                  className={`grid h-12 w-12 shrink-0 place-items-center rounded-full ${s.tint}`}
                >
                  <Icon name={s.icon} className="h-[22px] w-[22px]" />
                </span>
                <div className="min-w-0 leading-tight">
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block font-display text-[19px] font-bold text-ink-900">
                      {s.value}
                    </span>
                    <span className="mt-0.5 block text-[13px] text-ink-400">{s.label}</span>
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

    </section>
  );
}

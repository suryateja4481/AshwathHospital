import Icon from "./Icons.jsx";
import { Button, Reveal } from "./ui.jsx";
import { THEATRE } from "../data/site.js";

/*
 * The hospital's headline capability, given a dark full-width band so it
 * reads as the centrepiece of the page rather than one card among many.
 */
export default function TheatreSection({ onBook }) {
  return (
    <section className="bg-ink-900">
      <div className="container-wide">
        <div className="grid items-center gap-12 py-12 sm:py-14 lg:grid-cols-2 lg:gap-16 lg:py-16">
          {/* copy */}
          <Reveal>
            <p className="eyebrow-rule text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-300">
              Surgical capability
            </p>

            <h2 className="mt-4 font-display text-[28px] font-bold leading-[1.15] text-white sm:text-[34px] lg:text-[38px]">
              {THEATRE.title}
            </h2>

            <p className="mt-3 text-[17px] font-medium text-accent-300">{THEATRE.standfirst}</p>

            <p className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-accent-100/75">
              {THEATRE.body}
            </p>

            <dl className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {THEATRE.points.map((p) => (
                <div key={p.title} className="border-t border-white/15 pt-4">
                  <dt className="flex items-center gap-2.5 text-[14.5px] font-semibold text-white">
                    <Icon name="check" className="h-4 w-4 shrink-0 text-accent-300" strokeWidth={3} />
                    {p.title}
                  </dt>
                  <dd className="mt-1.5 pl-[26px] text-[13.5px] leading-snug text-accent-100/65">
                    {p.body}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 flex flex-wrap gap-3">
              <Button variant="white" size="lg" onClick={onBook}>
                Discuss a procedure
              </Button>
              <Button variant="ghostLight" size="lg" to="/facilities">
                All facilities
              </Button>
            </div>
          </Reveal>

          {/* image */}
          <Reveal delay={120} className="relative">
            <div className="overflow-hidden rounded-xl ring-1 ring-white/10">
              <img
                src={THEATRE.image}
                alt={THEATRE.imageAlt}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

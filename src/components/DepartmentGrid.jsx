import { Link } from "react-router-dom";
import Icon from "./Icons.jsx";
import { Reveal } from "./ui.jsx";
import { DEPARTMENTS } from "../data/site.js";

/*
 * Each card pairs the copy with a photograph whose left edge is an ellipse
 * arc, so the image appears to swell into the card rather than sit in a box.
 * `clip-path: ellipse(rx ry at 100% 50%)` gives that curve: widest at the
 * vertical centre, tucking away at the top and bottom corners.
 */
const CURVE = { clipPath: "ellipse(100% 78% at 100% 50%)" };

export function DepartmentCard({ dept, index }) {
  return (
    <article className="group relative flex h-full overflow-hidden rounded-2xl bg-white shadow-[0_2px_18px_rgba(11,35,64,0.07)] ring-1 ring-line/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_34px_rgba(11,35,64,0.12)]">
      {/* photograph, curved left edge */}
      <div className="absolute inset-y-0 right-0 w-[36%]" style={CURVE}>
        <img
          src={dept.image}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* soften where the photo meets the copy */}
        <div
          className={`absolute inset-0 bg-gradient-to-r ${dept.wash} via-transparent to-transparent opacity-40`}
        />
      </div>

      {/* copy */}
      <div className="relative flex w-[70%] flex-col px-5 py-6 sm:px-6">
        <span className="absolute right-6 top-6 font-display text-[21px] font-bold leading-none text-ink-200">
          {String(index + 1).padStart(2, "0")}
        </span>

        <header className="flex items-start gap-3 pr-8">
          <span
            className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${dept.tint}`}
          >
            <Icon name={dept.icon} className="h-[19px] w-[19px]" />
          </span>
          <div className="min-w-0">
            <h3 className="font-display text-[15.5px] font-bold leading-snug text-ink-900">
              {dept.name}
            </h3>
            <p className="mt-1 text-[10.5px] font-semibold uppercase tracking-[0.11em] text-accent-500">
              {dept.sub}
            </p>
          </div>
        </header>

        <p className="mt-3.5 text-[13.5px] leading-relaxed text-ink-500">{dept.blurb}</p>

        <Link
          to={`/departments#${dept.slug}`}
          className="mt-auto inline-flex items-center gap-2 pt-5 text-[13.5px] font-semibold text-ink-900 transition-colors hover:text-accent-600"
        >
          What we treat
          <Icon
            name="arrowRight"
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
          />
          <span className="absolute inset-0" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export default function DepartmentGrid() {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {DEPARTMENTS.map((d, i) => (
        <Reveal key={d.slug} delay={(i % 3) * 80} className="h-full">
          <DepartmentCard dept={d} index={i} />
        </Reveal>
      ))}
    </div>
  );
}

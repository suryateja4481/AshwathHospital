import Icon from "./Icons.jsx";
import { Reveal } from "./ui.jsx";
import { HEALTH_CHECKS } from "../data/site.js";

/*
 * NO PRICES ANYWHERE. These cards describe what a check covers; the cost is
 * a conversation with reception. Please do not reintroduce a price field.
 */
export default function HealthChecks({ onBook, detailed = false }) {
  return (
    <div className={`grid gap-6 sm:grid-cols-2 ${detailed ? "lg:grid-cols-3" : "lg:grid-cols-3"}`}>
      {HEALTH_CHECKS.map((c, i) => (
        <Reveal key={c.name} delay={(i % 3) * 80} className="h-full">
          <article className="flex h-full flex-col rounded-xl bg-white p-7 ring-1 ring-line transition-shadow duration-300 hover:shadow-lg hover:shadow-ink-900/[0.06]">
            <span className="grid h-11 w-11 place-items-center rounded-lg bg-accent-50 text-accent-500">
              <Icon name={c.icon} className="h-5 w-5" />
            </span>

            <h3 className="mt-5 text-[17px] font-bold leading-snug text-ink-900">{c.name}</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-ink-500">{c.blurb}</p>

            <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
              {c.includes.map((inc) => (
                <li key={inc} className="flex items-start gap-2.5">
                  <Icon
                    name="check"
                    className="mt-[5px] h-3 w-3 shrink-0 text-accent-500"
                    strokeWidth={3}
                  />
                  <span className="text-[13.5px] leading-snug text-ink-500">{inc}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={onBook}
              className="mt-auto inline-flex items-center gap-2 pt-6 text-[13.5px] font-semibold text-accent-600 transition-colors hover:text-accent-700"
            >
              Enquire about this check
              <Icon name="arrowRight" className="h-4 w-4" />
            </button>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

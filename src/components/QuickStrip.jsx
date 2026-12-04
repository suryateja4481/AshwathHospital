import { Link } from "react-router-dom";
import Icon from "./Icons.jsx";
import { Reveal } from "./ui.jsx";
import { QUICK_LINKS } from "../data/site.js";

/*
 * A divided strip rather than four boxes - it reads as one instrument panel
 * and keeps the page from becoming a stack of identical cards.
 */
export default function QuickStrip({ onBook }) {
  return (
    <div className="border-b border-line bg-white">
      <div className="container-wide">
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4">
          {QUICK_LINKS.map((q, i) => {
            const inner = (
              <>
                <span
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg transition-colors ${
                    q.alert
                      ? "bg-alert-50 text-alert-500 group-hover:bg-alert-500 group-hover:text-white"
                      : "bg-accent-50 text-accent-500 group-hover:bg-accent-500 group-hover:text-white"
                  }`}
                >
                  <Icon name={q.icon} className="h-[21px] w-[21px]" />
                </span>

                <span className="min-w-0">
                  <span className="block text-[15px] font-semibold text-ink-900">{q.title}</span>
                  <span className="mt-1 block text-[13px] leading-snug text-ink-400">{q.body}</span>
                  <span
                    className={`mt-2 inline-flex items-center gap-1.5 text-[13px] font-semibold ${
                      q.alert ? "text-alert-500" : "text-accent-600"
                    }`}
                  >
                    {q.cta}
                    <Icon
                      name="arrowRight"
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </span>
              </>
            );

            const cls = `group flex w-full items-start gap-4 py-7 text-left transition-colors hover:bg-mist lg:px-7 ${
              i > 0 ? "lg:border-l lg:border-line" : ""
            } ${i < QUICK_LINKS.length - 1 ? "border-b border-line lg:border-b-0" : ""}`;

            return (
              <li key={q.title}>
                <Reveal delay={i * 70}>
                  {q.action === "book" ? (
                    <button type="button" onClick={onBook} className={cls}>
                      {inner}
                    </button>
                  ) : q.to ? (
                    <Link to={q.to} className={cls}>
                      {inner}
                    </Link>
                  ) : (
                    <a
                      href={q.href}
                      {...(q.external ? { target: "_blank", rel: "noreferrer" } : {})}
                      className={cls}
                    >
                      {inner}
                    </a>
                  )}
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

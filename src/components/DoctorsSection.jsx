import { Link } from "react-router-dom";
import Icon from "./Icons.jsx";
import DoctorCards from "./DoctorCards.jsx";
import { Reveal } from "./ui.jsx";

/** Faint dot grid used as a decorative accent behind the heading. */
function DotGrid({ className = "" }) {
  return (
    <svg className={className} width="120" height="70" aria-hidden="true">
      <defs>
        <pattern id="doc-dots" x="0" y="0" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="2" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="120" height="70" fill="url(#doc-dots)" />
    </svg>
  );
}

export default function DoctorsSection({ onBook }) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-white via-accent-50/50 to-white">
      {/* ------------------------------------------------ decorative layer */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {/* faded clinical photograph, top right */}
        <img
          src="/img/stethoscope.jpg"
          alt=""
          loading="lazy"
          className="absolute -right-24 -top-24 hidden h-[460px] w-[520px] rounded-[45%] object-cover opacity-[0.07] blur-[2px] lg:block"
        />
        {/* soft circles */}
        <div className="absolute -left-40 top-10 h-[420px] w-[420px] rounded-full border border-accent-200/50" />
        <div className="absolute -left-24 top-44 h-[260px] w-[260px] rounded-full bg-accent-100/30 blur-2xl" />
        {/* medical cross */}
        <svg
          className="absolute left-[55%] top-8 hidden h-14 w-14 text-accent-200/70 lg:block"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M9.2 2h5.6a1 1 0 0 1 1 1v5.2H21a1 1 0 0 1 1 1v5.6a1 1 0 0 1-1 1h-5.2V21a1 1 0 0 1-1 1H9.2a1 1 0 0 1-1-1v-5.2H3a1 1 0 0 1-1-1V9.2a1 1 0 0 1 1-1h5.2V3a1 1 0 0 1 1-1Z" />
        </svg>
        <DotGrid className="absolute left-[62%] top-36 hidden text-accent-300/60 lg:block" />
      </div>

      <div className="container-wide relative py-12 sm:py-14 lg:py-16">
        {/* ---------------------------------------------------------- header */}
        <Reveal className="gap-8 sm:flex sm:items-start sm:justify-between">
          <div className="max-w-2xl">
            <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-accent-500">
              <span className="h-px w-10 bg-accent-400" />
              Our Consultants
            </p>

            <h2 className="mt-5 font-display text-[30px] font-bold leading-[1.12] sm:text-[38px] lg:text-[42px]">
              The doctors <span className="text-accent-500">who will see you</span>
            </h2>

            <p className="mt-4 max-w-lg text-[15.5px] leading-relaxed text-ink-500">
              Resident consultants lead surgery and paediatrics, supported by visiting specialists
              and a full-time nursing team.
            </p>
          </div>

          <Link
            to="/doctors"
            className="mt-6 inline-flex shrink-0 items-center gap-2.5 rounded-xl bg-white px-6 py-3.5 text-[14.5px] font-semibold text-accent-600 shadow-lg ring-1 ring-line/60 transition-transform hover:-translate-y-0.5 sm:mt-2"
          >
            Doctor profiles
            <Icon name="arrowRight" className="h-[17px] w-[17px]" />
          </Link>
        </Reveal>

        {/* ----------------------------------------------------------- cards */}
        <div className="mt-8">
          <DoctorCards onBook={onBook} />
        </div>

      </div>
    </section>
  );
}

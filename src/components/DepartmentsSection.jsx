import { Link } from "react-router-dom";
import Icon from "./Icons.jsx";
import DepartmentGrid from "./DepartmentGrid.jsx";
import { Reveal } from "./ui.jsx";

/*
 * The heading sits on a photographic band that fades to white before the
 * cards begin, so the section reads as one panel rather than a header and a
 * grid bolted together.
 */
export default function DepartmentsSection() {
  return (
    <section className="relative isolate overflow-hidden bg-white">
      {/* photographic band behind the heading */}
      <div className="absolute inset-x-0 top-0 h-[400px] sm:h-[440px]">
        <img
          src="/img/reception-wide.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="h-full w-full object-cover object-[72%_center]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(9,38,76,0.97) 0%, rgba(9,38,76,0.9) 26%, rgba(9,38,76,0.6) 48%, rgba(9,38,76,0.28) 68%, rgba(9,38,76,0.12) 100%)",
          }}
        />
        {/* dissolve into the page before the cards start */}
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-b from-transparent via-white/70 to-white" />
      </div>

      <div className="container-wide relative pb-16 pt-12 sm:pt-14">
        <Reveal className="gap-8 sm:flex sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/85">
              Our Departments
              <span className="h-px w-12 bg-accent-300" />
            </p>

            <h2 className="mt-5 font-display text-[34px] font-bold leading-[1.1] text-white sm:text-[42px] lg:text-[46px]">
              Six departments,
              <br />
              <span className="text-accent-300">one building</span>
            </h2>

            <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-white/80">
              A referral across specialities is a walk down the corridor rather than a second
              appointment somewhere else.
            </p>
          </div>

          <Link
            to="/departments"
            className="mt-6 inline-flex shrink-0 items-center gap-2.5 rounded-xl bg-white px-6 py-3.5 text-[14.5px] font-semibold text-accent-600 shadow-lg transition-transform hover:-translate-y-0.5 sm:mt-0"
          >
            All departments
            <Icon name="arrowRight" className="h-[17px] w-[17px]" />
          </Link>
        </Reveal>

        <div className="mt-8 sm:mt-10">
          <DepartmentGrid />
        </div>
      </div>
    </section>
  );
}

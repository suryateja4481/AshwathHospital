import Icon from "./Icons.jsx";
import { Button } from "./ui.jsx";
import { SITE } from "../data/site.js";

/*
 * The supplied artwork (public/img/hero-bg.jpg) already carries a blue wash
 * on its left third. The gradient below deepens it further so the copy stays
 * legible at every width, and fades out before it reaches the building.
 */
export default function Hero({ onBook }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink-900">
      {/* background artwork */}
      <picture>
        <source media="(max-width: 767px)" srcSet="/img/hero-bg-sm.jpg" />
        <img
          src="/img/hero-bg.jpg"
          alt="Ashwath Hospital"
          className="absolute inset-0 h-full w-full object-cover object-[68%_center] md:object-center"
          fetchpriority="high"
        />
      </picture>

      {/* left-to-right scrim for the copy */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(95deg, rgba(9,38,76,0.97) 0%, rgba(9,38,76,0.94) 26%, rgba(9,38,76,0.72) 44%, rgba(9,38,76,0.28) 60%, rgba(9,38,76,0) 76%)",
        }}
      />
      {/*
        The header now sits transparently over this image, and its right-hand
        items fall over bright sky. This scrim keeps them legible without
        darkening the photograph as a whole.
      */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ink-900/75 via-ink-900/30 to-transparent" />

      {/* below lg the copy column reaches into the building, so add a scrim */}
      <div className="absolute inset-0 bg-ink-900/50 md:bg-ink-900/40 lg:hidden" />

      {/* soft curve echoing the artwork's lower-left sweep */}
      <svg
        className="pointer-events-none absolute -bottom-px left-0 hidden h-40 w-1/2 text-white/[0.06] lg:block"
        viewBox="0 0 600 160"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 160C160 160 300 92 420 32 470 6 540 -6 600 2V160Z" fill="currentColor" />
      </svg>

      <div className="container-wide relative flex min-h-[560px] flex-col justify-center pb-14 pt-[104px] sm:min-h-[600px] sm:pt-[112px] lg:min-h-[74vh] lg:max-h-[780px] lg:pb-16 lg:pt-[120px]">
        {/* ------------------------------------------------------- headline */}
        <div className="max-w-xl">
          <p className="flex items-center gap-4 text-[12px] font-semibold uppercase tracking-[0.3em] text-white/90">
            Welcome to
            <span className="h-px w-14 bg-accent-300" />
          </p>

          <h1 className="mt-5 font-display text-[40px] font-bold leading-[1.05] tracking-tight text-white sm:text-[54px] lg:text-[62px]">
            Ashwath <span className="text-accent-300">Hospital</span>
          </h1>

          <p className="mt-4 font-display text-[22px] font-medium leading-snug text-white/95 sm:text-[27px]">
            Compassionate Care for a Healthier Tomorrow
          </p>

          <p className="mt-5 max-w-lg text-[15.5px] leading-relaxed text-white/75">
            Advanced medical care, experienced doctors and modern facilities to provide safe,
            reliable and patient-centered healthcare for you and your family.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <Button size="lg" onClick={onBook} iconLeft="calendar" icon="arrowRight">
              Book an Appointment
            </Button>
            <Button size="lg" variant="white" to="/doctors" iconLeft="stethoscope" icon="arrowRight">
              Find a Doctor
            </Button>
          </div>

          {/* emergency number, inline where the floating card cannot fit */}
          <a
            href={SITE.emergencyHref}
            className="mt-7 inline-flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 ring-1 ring-white/20 lg:hidden"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-alert-500">
              <Icon name="phone" className="h-[18px] w-[18px]" />
            </span>
            <span className="leading-tight">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-accent-300">
                24/7 Emergency
              </span>
              <span className="block font-display text-[15px] font-bold text-white">
                {SITE.emergencyPhone}
              </span>
            </span>
          </a>
        </div>

      </div>
    </section>
  );
}

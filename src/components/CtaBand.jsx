import { Button, Reveal } from "./ui.jsx";
import { SITE } from "../data/site.js";

export default function CtaBand({ onBook }) {
  return (
    <section className="relative isolate overflow-hidden bg-accent-500">
      <img
        src="/img/waiting-area.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.12]"
        loading="lazy"
      />
      <div className="container-wide relative">
        <Reveal className="flex flex-col items-start gap-8 py-11 lg:flex-row lg:items-center lg:justify-between lg:py-12">
          <div className="max-w-xl">
            <h2 className="font-display text-[26px] font-bold leading-tight text-white sm:text-[32px]">
              Speak to us before you decide
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-white/80">
              Tell reception what the concern is and we will book you with the right consultant.
              Nothing proceeds until it has been explained to you.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button variant="white" size="lg" onClick={onBook}>
              Book an appointment
            </Button>
            <Button variant="ghostLight" size="lg" href={SITE.phoneHref} iconLeft="phone">
              {SITE.phone}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

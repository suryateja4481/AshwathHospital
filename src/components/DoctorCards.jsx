import { Link } from "react-router-dom";
import { LogoMark } from "./Logo.jsx";
import Icon from "./Icons.jsx";
import { Button, Reveal } from "./ui.jsx";
import { DEPARTMENTS, DOCTORS } from "../data/site.js";

/**
 * Falls back to a branded initials panel until a real portrait is supplied.
 * Set `photo` on the doctor in src/data/site.js to swap a photograph in.
 */
export function DoctorPortrait({ doctor, className = "" }) {
  if (doctor.photo) {
    return (
      <img
        src={doctor.photo}
        alt={doctor.name}
        className={`h-full w-full object-cover object-top ${className}`}
        loading="lazy"
      />
    );
  }

  return (
    <div
      className={`relative grid h-full w-full place-items-center overflow-hidden bg-gradient-to-br from-accent-100 to-accent-50 ${className}`}
    >
      <LogoMark alt="" className="absolute -bottom-5 -right-5 h-24 w-24 opacity-[0.12]" />
      <div className="relative text-center">
        <span className="font-display text-[38px] font-bold leading-none tracking-tight text-accent-600">
          {doctor.initials}
        </span>
        <span className="mt-2 block text-[9px] font-semibold uppercase tracking-[0.18em] text-accent-500/80">
          Ashwath Hospital
        </span>
      </div>
    </div>
  );
}

/** Portrait left, credentials right, actions at the foot. */
export function DoctorCard({ doctor, onBook }) {
  const dept = DEPARTMENTS.find((d) => doctor.departments?.includes(d.slug));

  return (
    <article className="h-full rounded-3xl bg-white p-4 shadow-[0_4px_28px_rgba(11,35,64,0.08)] ring-1 ring-line/60 transition-shadow duration-300 hover:shadow-[0_10px_40px_rgba(11,35,64,0.13)] sm:p-5">
      <div className="grid h-full gap-5 sm:grid-cols-[190px_1fr]">
        {/* portrait */}
        <Link
          to={`/doctors#${doctor.slug}`}
          aria-label={`About ${doctor.name}`}
          className="overflow-hidden rounded-2xl"
        >
          <div className="aspect-[4/3] sm:h-full sm:aspect-auto sm:min-h-[330px]">
            <DoctorPortrait doctor={doctor} />
          </div>
        </Link>

        {/* credentials */}
        <div className="flex flex-col">
          {dept && (
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-accent-50 py-1.5 pl-2.5 pr-4 text-[12.5px] font-medium text-ink-700">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-accent-500">
                <Icon name={dept.icon} className="h-3.5 w-3.5" />
              </span>
              {dept.short}
            </span>
          )}

          <h3 className="mt-3.5 font-display text-[20px] font-bold leading-tight text-ink-900 sm:text-[22px]">
            <Link to={`/doctors#${doctor.slug}`} className="hover:text-accent-600">
              {doctor.name}
            </Link>
          </h3>

          <p className="mt-2 text-[13.5px] leading-snug text-ink-500">{doctor.qualifications}</p>
          <p className="mt-1.5 text-[14.5px] font-semibold leading-snug text-accent-600">
            {doctor.speciality}
          </p>

          <p className="mt-3.5 flex items-center gap-2 text-[13px] text-ink-500">
            <Icon name="shieldClean" className="h-[17px] w-[17px] shrink-0 text-accent-400" />
            Reg. No.
            <span className="font-bold text-ink-900">{doctor.regNo}</span>
          </p>

          <blockquote className="mt-4 flex gap-3 border-t border-line pt-4">
            <Icon name="quote" className="mt-0.5 h-5 w-5 shrink-0 text-accent-200" />
            <span className="text-[13.5px] italic leading-relaxed text-ink-500">
              {doctor.quote}
            </span>
          </blockquote>

          <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-5">
            <Button onClick={onBook} iconLeft="calendar" icon="arrowRight">
              Book appointment
            </Button>
            <Button variant="outline" to={`/doctors#${doctor.slug}`} icon="arrowRight">
              View profile
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function DoctorCards({ onBook }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {DOCTORS.map((d, i) => (
        <Reveal key={d.slug} delay={i * 110} className="h-full">
          <DoctorCard doctor={d} onBook={onBook} />
        </Reveal>
      ))}
    </div>
  );
}

import Icon from "../components/Icons.jsx";
import { DoctorPortrait } from "../components/DoctorCards.jsx";
import { Button, CheckList, PageBanner, Reveal, Section } from "../components/ui.jsx";
import { DOCTORS, SITE } from "../data/site.js";

// Every profile uses the same layout (portrait left, biography right) so the
// two consultants read as equals. Do not alternate the sides: the old
// flipped variant put both grid-cols classes on the element and the portrait
// ended up in the wide column.
function DoctorProfile({ doctor, onBook }) {
  return (
    <Reveal>
      <article
        id={doctor.slug}
        className="scroll-mt-40 border-t border-line py-10 first:border-t-0 first:pt-0 sm:py-12"
      >
        <div className="grid items-start gap-8 lg:grid-cols-[320px_1fr] lg:gap-12">
          {/* Portrait + at-a-glance */}
          <div>
            <div className="mx-auto max-w-[320px] overflow-hidden rounded-2xl shadow-xl shadow-ink-900/10 lg:max-w-none">
              <div className="aspect-[4/5]">
                <DoctorPortrait doctor={doctor} />
              </div>
            </div>

            <dl className="mx-auto mt-4 max-w-[320px] space-y-3 rounded-2xl bg-mist p-4 text-[14px] ring-1 ring-line lg:max-w-none">
              <div className="flex items-start gap-3">
                <Icon name="doc" className="mt-0.5 h-[18px] w-[18px] shrink-0 text-accent-600" />
                <div>
                  <dt className="text-[13px] text-ink-400">Registration number</dt>
                  <dd className="font-semibold text-ink-900">{doctor.regNo}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Icon name="calendar" className="mt-0.5 h-[18px] w-[18px] shrink-0 text-accent-600" />
                <div>
                  <dt className="text-[13px] text-ink-400">OPD timings</dt>
                  <dd className="font-medium text-ink-900">{doctor.opd}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Icon name="phone" className="mt-0.5 h-[18px] w-[18px] shrink-0 text-accent-600" />
                <div>
                  <dt className="text-[13px] text-ink-400">To book</dt>
                  <dd>
                    <a href={SITE.phoneHref} className="font-medium text-ink-900 hover:underline">
                      {SITE.phone}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Biography */}
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">{doctor.name}</h2>
            <p className="mt-3 text-[15px] text-ink-500">{doctor.qualifications}</p>
            <p className="mt-1 text-lg font-medium text-ink-900">{doctor.speciality}</p>

            <blockquote className="mt-5 border-l-[3px] border-accent-400 bg-accent-50 py-3 pl-5 pr-4 text-[15px] italic text-ink-500">
              &ldquo;{doctor.quote}&rdquo;
            </blockquote>

            <p className="mt-5 text-[15.5px] leading-relaxed text-ink-500">{doctor.about}</p>

            <h3 className="mt-6 text-sm font-semibold uppercase tracking-[0.14em] text-accent-600">
              Areas of focus
            </h3>
            <CheckList className="mt-3" items={doctor.focus} />

            <div className="mt-7 flex flex-wrap gap-3">
              <Button onClick={onBook} icon="arrowRight">
                Book an appointment
              </Button>
              <Button variant="outline" href={SITE.phoneHref} iconLeft="phone">
                Call reception
              </Button>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Doctors({ onBook }) {
  return (
    <>
      <PageBanner
        eyebrow="Our Doctors"
        title="The consultants who will see you"
        sub="Two resident consultants lead the hospital's surgical and paediatric services, supported by visiting specialists and a full-time nursing team."
        image="/img/doctors-room.jpg"
      />

      <Section>
        {DOCTORS.map((doctor) => (
          <DoctorProfile key={doctor.slug} doctor={doctor} onBook={onBook} />
        ))}
      </Section>

      <Section tone="mist">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-white text-ink-900 shadow-sm">
            <Icon name="team" className="h-7 w-7" />
          </span>
          <h2 className="mt-5 text-2xl font-bold sm:text-3xl">Visiting specialists</h2>
          <p className="mt-4 text-[16px] leading-relaxed text-ink-500">
            Obstetrics and gynecology, orthopedics and general medicine are covered by visiting
            consultants who hold clinics at the hospital through the week. Call reception to check
            which specialist is in on a given day, and we will book you into the right clinic.
          </p>
          <Button className="mt-7" variant="outline" href={SITE.phoneHref} iconLeft="phone">
            {SITE.phone}
          </Button>
        </Reveal>
      </Section>
    </>
  );
}

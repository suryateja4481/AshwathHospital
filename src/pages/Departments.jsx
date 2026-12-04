import Icon from "../components/Icons.jsx";
import DepartmentGrid from "../components/DepartmentGrid.jsx";
import { Button, CheckList, PageBanner, Reveal, Section } from "../components/ui.jsx";
import { DEPARTMENTS } from "../data/site.js";

function DepartmentRow({ dept, index, onBook }) {
  const flipped = index % 2 === 1;

  return (
    <Reveal>
      <article
        id={dept.slug}
        className="scroll-mt-40 border-t border-line py-12 first:border-t-0 first:pt-0 sm:py-16"
      >
        <div
          className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-14 ${
            flipped ? "lg:[&>*:first-child]:order-2" : ""
          }`}
        >
          <div className="overflow-hidden rounded-2xl shadow-xl shadow-ink-900/10">
            <img
              src={dept.image}
              alt={dept.name}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>

          <div>
            <div className="flex items-center gap-4">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-lg bg-accent-50 text-accent-500">
                <Icon name={dept.icon} className="h-7 w-7" />
              </span>
              <h2 className="text-2xl font-bold sm:text-3xl">{dept.name}</h2>
            </div>

            <p className="mt-5 text-[16px] leading-relaxed text-ink-500">{dept.blurb}</p>

            <h3 className="mt-7 text-sm font-semibold uppercase tracking-[0.14em] text-accent-600">
              What we treat
            </h3>
            <CheckList className="mt-4" columns={2} items={dept.services} />

            <Button className="mt-8" onClick={onBook} icon="arrowRight">
              Book an appointment
            </Button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Departments({ onBook }) {
  return (
    <>
      <PageBanner
        eyebrow="Departments"
        title="Comprehensive care for every stage of life"
        sub="Six departments working out of one building, so a referral across specialities is a walk down the corridor rather than a second appointment somewhere else."
        image="/img/corridor.jpg"
      />

      <Section tone="mist" className="!py-12">
        <DepartmentGrid />
      </Section>

      <Section>
        {DEPARTMENTS.map((dept, i) => (
          <DepartmentRow key={dept.slug} dept={dept} index={i} onBook={onBook} />
        ))}
      </Section>
    </>
  );
}

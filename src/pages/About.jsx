import Icon from "../components/Icons.jsx";
import { CheckList, PageBanner, Reveal, Section, SectionHead } from "../components/ui.jsx";
import { ABOUT_FEATURES, FLOORS } from "../data/site.js";

const PILLARS = [
  {
    icon: "doctors",
    title: "Led by specialists",
    body: "Consultant-led care in surgery and paediatrics, with visiting specialists across medicine, orthopedics and women's health.",
  },
  {
    icon: "building",
    title: "Purpose-built premises",
    body: "Four floors laid out around the patient journey — OPD and laboratory at the entrance, wards above, the theatre complex at the top.",
  },
  {
    icon: "shieldClean",
    title: "Clean by protocol",
    body: "Infection-control routines, single-use consumables and a laminar-flow theatre environment for every procedure.",
  },
  {
    icon: "heart",
    title: "Affordable by design",
    body: "Transparent, itemised billing and treatment plans discussed with the family before anything begins.",
  },
];

export default function About() {
  return (
    <>
      <PageBanner
        eyebrow="About Us"
        title="A hospital built around the people it treats"
        sub="Ashwath Hospital brings specialist surgical and paediatric care, modern infrastructure and round-the-clock emergency cover together under one roof."
        image="/img/facade-sign@2x.jpg"
      />

      {/* Story */}
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className="overflow-hidden rounded-2xl shadow-xl shadow-ink-900/10">
            <img
              src="/img/facade.jpg"
              alt="The Ashwath Hospital building"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover sm:aspect-[4/3] lg:aspect-[4/5]"
            />
          </Reveal>

          <Reveal delay={100}>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-600">
              Who We Are
            </p>
            <h2 className="text-3xl font-bold sm:text-4xl">
              Compassion, expertise and better care
            </h2>
            <div className="mt-5 space-y-4 text-[16px] leading-relaxed text-ink-500">
              <p>
                Ashwath Hospital is a multi-specialty hospital founded on a simple idea: that good
                medicine and plain, patient explanation belong together. Families should understand
                what is happening, what it will cost, and why a particular treatment has been
                recommended.
              </p>
              <p>
                The hospital is led by{" "}
                <strong className="font-semibold text-ink-900">Dr. Vundavalli Sattibabu</strong>, a
                general and advanced laparoscopic surgeon, and{" "}
                <strong className="font-semibold text-ink-900">Dr. Duggirala Madhavi</strong>, a
                consultant paediatrician and neonatologist. Between them they cover the two
                situations families most often arrive with — an operation that needs doing well, and
                a child who needs looking after.
              </p>
              <p>
                Around them sits the infrastructure that makes that care possible: an operation
                theatre complex, a neonatal and paediatric intensive care unit, an in-house
                diagnostic laboratory and pharmacy, and a casualty that never closes.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* What we stand for */}
      <Section tone="mist">
        <SectionHead
          align="center"
          eyebrow="What We Stand For"
          title="Four things we will not compromise on"
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={i * 90} className="h-full">
              <div className="flex h-full gap-5 rounded-2xl bg-white p-6 ring-1 ring-line transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink-900/10 sm:p-7">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-accent-50 text-ink-900">
                  <Icon name={p.icon} className="h-7 w-7" />
                </span>
                <div>
                  <h3 className="text-lg font-bold">{p.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-500">{p.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Building directory */}
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-600">
              Finding Your Way
            </p>
            <h2 className="text-3xl font-bold sm:text-4xl">Four floors, one route through</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-ink-500">
              The building is arranged so that a visit runs in one direction. Registration, the
              consultation rooms, the laboratory and the pharmacy are all on the first floor —
              most outpatient visits never need to go further.
            </p>

            <div className="mt-8 space-y-3">
              {FLOORS.map((f, i) => (
                <Reveal key={f.no} delay={i * 80}>
                  <div className="flex items-center gap-4 rounded-xl bg-mist px-4 py-3.5 ring-1 ring-line">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent-500 font-display text-lg font-bold text-white">
                      {f.no}
                    </span>
                    <span>
                      <span className="block font-semibold text-ink-900">{f.title}</span>
                      <span className="block text-sm text-ink-400">{f.sub}</span>
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100} className="overflow-hidden rounded-2xl shadow-xl shadow-ink-900/10">
            <img
              src="/img/floor-directory-2.jpg"
              alt="Floor directory signage in the lift lobby"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </Reveal>
        </div>
      </Section>

      {/* Values recap */}
      <Section tone="mist">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <Reveal className="overflow-hidden rounded-2xl shadow-xl shadow-ink-900/10">
            <img
              src="/img/waiting-area.jpg"
              alt="The waiting area at Ashwath Hospital"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </Reveal>
          <Reveal delay={100}>
            <h2 className="text-3xl font-bold sm:text-4xl">What that means on the day</h2>
            <p className="mt-4 text-[16px] leading-relaxed text-ink-500">
              A clean, air-conditioned waiting area. Staff who tell you how long the wait will be.
              Reports that come back the same day where the test allows it. And a consultant who
              explains the plan before anyone is asked to sign anything.
            </p>
            <CheckList
              className="mt-7"
              columns={2}
              items={[
                ...ABOUT_FEATURES.map((f) => f.title),
                "Transparent, itemised billing",
                "Same-day laboratory reporting",
                "In-house pharmacy",
                "24 x 7 casualty cover",
              ]}
            />
          </Reveal>
        </div>
      </Section>
    </>
  );
}

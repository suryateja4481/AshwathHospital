import Icon from "../components/Icons.jsx";
import { PageBanner, Reveal, Section, SectionHead } from "../components/ui.jsx";
import { FACILITIES, FLOORS } from "../data/site.js";

const GALLERY = [
  { src: "/img/OT_final-1.jpeg", caption: "Laminar operation theatre" },
  { src: "/img/OT_final-2.jpeg", caption: "OT table and LED surgical lights" },
  { src: "/img/reception-desk.jpg", caption: "Reception" },
  { src: "/img/waiting-area-wide.jpg", caption: "Waiting area" },
  { src: "/img/consult-room.jpg", caption: "Consultation room" },
  { src: "/img/lab-bench.jpg", caption: "Laboratory" },
  { src: "/img/nicu-warmer.jpg", caption: "Radiant warmer, NICU" },
  { src: "/img/nicu-2.jpg", caption: "Neonatal intensive care" },
  { src: "/img/ward-general.jpg", caption: "General ward" },
  { src: "/img/room-private.jpg", caption: "Private room" },
  { src: "/img/ward-curtained.jpg", caption: "Curtained bays" },
  { src: "/img/room-deluxe.jpg", caption: "Special room" },
  { src: "/img/corridor.jpg", caption: "Ward corridor" },
  { src: "/img/main-entrance.jpg", caption: "Main entrance" },
  { src: "/img/facade.jpg", caption: "Hospital signage" },
];

export default function Facilities() {
  return (
    <>
      <PageBanner
        eyebrow="Facilities"
        title="The infrastructure behind the care"
        sub="An operation theatre complex, neonatal and paediatric intensive care, an in-house laboratory and pharmacy, and inpatient rooms across four floors."
        image="/img/nicu-wide@2x.jpg"
      />

      {/* Facility cards */}
      <Section>
        <SectionHead
          align="center"
          eyebrow="What We Have"
          title="Built for the treatment, not just the visit"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FACILITIES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 90} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-line transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-ink-900/10">
                <div className="overflow-hidden">
                  <img
                    src={f.image}
                    alt={f.title}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold">{f.title}</h3>
                  <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-ink-500">
                    {f.blurb}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-line pt-5">
                    {f.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5">
                        <Icon
                          name="check"
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-accent-600"
                          strokeWidth={2.6}
                        />
                        <span className="text-[14px] text-ink-500">{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Floor directory */}
      <Section tone="navy">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <Reveal className="overflow-hidden rounded-2xl">
            <img
              src="/img/floor-directory-3.jpg"
              alt="Floor directory signage beside the lift"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </Reveal>

          <Reveal delay={100}>
            <SectionHead
              light
              eyebrow="Floor Directory"
              title="Where everything is"
              sub="Signage beside every lift repeats this, so you are never guessing which button to press."
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {FLOORS.map((f, i) => (
                <Reveal key={f.no} delay={i * 80}>
                  <div className="flex h-full items-center gap-4 rounded-xl bg-white/[0.07] px-4 py-4 ring-1 ring-white/15">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white font-display text-lg font-bold text-ink-900">
                      {f.no}
                    </span>
                    <span>
                      <span className="block font-semibold text-white">{f.title}</span>
                      <span className="block text-sm text-accent-100">{f.sub}</span>
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Gallery */}
      <Section tone="mist">
        <SectionHead
          align="center"
          eyebrow="Gallery"
          title="A look inside"
          sub="Photographs taken across the hospital."
        />
        <div className="columns-2 gap-4 sm:columns-3 lg:columns-4 [&>*]:mb-4">
          {GALLERY.map((g, i) => (
            <Reveal key={g.src} delay={(i % 4) * 70} className="break-inside-avoid">
              <figure className="group relative overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-line">
                <img
                  src={g.src}
                  alt={g.caption}
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-900/85 to-transparent px-3 pb-2.5 pt-8 text-[13px] font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {g.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}

import Icon from "../components/Icons.jsx";
import HealthChecks from "../components/HealthChecks.jsx";
import { Button, PageBanner, Reveal, Section, SectionHead } from "../components/ui.jsx";
import { SITE } from "../data/site.js";

const STEPS = [
  {
    icon: "phone",
    title: "Call reception",
    body: "Tell us which check you would like. We will give you a slot and explain exactly what it covers.",
  },
  {
    icon: "doc",
    title: "Come fasting",
    body: "Most checks include blood sugar and lipid tests, so come on an empty stomach unless we tell you otherwise.",
  },
  {
    icon: "flask",
    title: "Samples and checks",
    body: "Sample collection and any physical examination happen at the laboratory on the first floor.",
  },
  {
    icon: "stethoscope",
    title: "Reports and review",
    body: "Most reports are ready the same day, and a consultant will take you through what they mean.",
  },
];

export default function HealthPackages({ onBook }) {
  return (
    <>
      <PageBanner
        eyebrow="Health checks"
        title="Screening that catches things early"
        sub="Preventive checks arranged through reception and, wherever the test allows, reported the same day."
        image="/img/lab-bench.jpg"
      />

      <Section>
        <SectionHead
          align="center"
          eyebrow="Preventive care"
          title="Choose a check"
          sub="Each one lists exactly what is covered. Call reception to arrange a slot and to discuss what it will cost."
        />
        <HealthChecks onBook={onBook} detailed />
      </Section>

      <Section tone="mist">
        <SectionHead align="center" eyebrow="How it works" title="What happens on the day" />
        <div className="grid gap-px overflow-hidden rounded-xl bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 80} className="h-full">
              <div className="flex h-full flex-col bg-white p-7">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-lg bg-accent-50 text-accent-500">
                    <Icon name={s.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-display text-[15px] font-semibold text-ink-200">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 text-[16px] font-bold">{s.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-500">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-lg bg-accent-50 text-accent-500">
            <Icon name="phone" className="h-6 w-6" />
          </span>
          <h2 className="mt-6 font-display text-[26px] font-bold sm:text-[30px]">
            Not sure which one you need?
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-ink-500">
            Call reception and describe your concern. We will suggest the right check, or book you a
            consultation first if that makes more sense.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href={SITE.phoneHref} iconLeft="phone" size="lg">
              {SITE.phone}
            </Button>
            <Button variant="outline" size="lg" onClick={onBook}>
              Request a callback
            </Button>
          </div>
        </Reveal>
      </Section>
    </>
  );
}

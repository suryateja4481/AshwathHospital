import { useState } from "react";
import Icon from "../components/Icons.jsx";
import { Button, PageBanner, Reveal, Section, SectionHead } from "../components/ui.jsx";
import { SITE } from "../data/site.js";

const STEPS = [
  {
    icon: "phone",
    title: "Book or walk in",
    body: "Call reception to reserve a slot with the consultant you need, or come in during OPD hours and register at the front desk.",
  },
  {
    icon: "doc",
    title: "Register at reception",
    body: "Bring a photo ID. If you have been here before, give your existing file number and we will pull your records.",
  },
  {
    icon: "stethoscope",
    title: "See the consultant",
    body: "Consultations run on the first floor. Bring any previous prescriptions, scans and reports with you.",
  },
  {
    icon: "flask",
    title: "Tests, if needed",
    body: "The laboratory is on the same floor. Most routine reports come back the same day and go straight to your consultant.",
  },
  {
    icon: "doc",
    title: "Pharmacy and billing",
    body: "Collect medicines from the in-house pharmacy and settle an itemised bill before you leave.",
  },
  {
    icon: "bed",
    title: "Admission, if advised",
    body: "If you need to stay, the ward team will take you up, explain the room options and the likely cost before you commit.",
  },
];

const BRING = [
  "Photo identification (Aadhaar, voter ID or driving licence)",
  "Previous prescriptions and discharge summaries",
  "Earlier scans, X-rays and laboratory reports",
  "Current medicines, or a list of them",
  "Insurance card or policy details, if you have cover",
  "Your existing hospital file number, for a follow-up visit",
];

const ADMISSION = [
  "A responsible attendant should stay with the patient",
  "Pack a change of clothes and basic toiletries",
  "Keep valuables at home — storage is limited",
  "Visiting hours are relaxed but please keep the ward quiet",
  "Ask the ward nurse for anything you need; do not adjust equipment",
  "Discharge summaries and reports are handed over before you leave",
];

const FAQS = [
  {
    q: "Do I need an appointment to see a doctor?",
    a: "Not always — you can walk in during OPD hours and register at reception. An appointment is worth making if you want a specific consultant or a particular time, since it means a shorter wait.",
  },
  {
    q: "Is the hospital open at night and on Sundays?",
    a: "The casualty and emergency service runs 24 x 7, every day of the year, and inpatient wards are staffed continuously. Routine OPD consultations follow published clinic hours, so call reception before coming in for a non-urgent visit.",
  },
  {
    q: "How long do laboratory reports take?",
    a: "Routine haematology and biochemistry reports are usually ready the same day. Tests that are sent out or need longer incubation take more time, and the laboratory will tell you when you give the sample.",
  },
  {
    q: "Do you handle insurance and cashless claims?",
    a: "Bring your insurance card and policy details to reception and the billing desk will tell you what your cover allows and what paperwork is needed. Please raise this at admission rather than at discharge.",
  },
  {
    q: "Can a family member stay overnight with the patient?",
    a: "Yes. One attendant is expected to stay with an admitted patient, and inpatient rooms have attendant seating. For NICU and ICU, access is restricted and the nursing team will explain the visiting arrangement.",
  },
  {
    q: "What should I do in an emergency?",
    a: `Come straight to casualty — do not wait for an appointment. If you can, call ${SITE.emergencyPhone} on the way so the team is ready for you.`,
  },
];

function Faq({ item, index }) {
  const [open, setOpen] = useState(index === 0);

  return (
    <div className="border-b border-ink-200 last:border-b-0">
      <h3>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex w-full items-center justify-between gap-4 py-5 text-left"
        >
          <span className="font-display text-[17px] font-semibold text-ink-900">{item.q}</span>
          <span
            className={`grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent-50 text-ink-900 transition-transform duration-300 ${
              open ? "rotate-90" : ""
            }`}
          >
            <Icon name="chevronRight" className="h-4 w-4" />
          </span>
        </button>
      </h3>
      <div
        className={`grid transition-all duration-300 ${
          open ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="pr-12 text-[15px] leading-relaxed text-ink-500">{item.a}</p>
        </div>
      </div>
    </div>
  );
}

export default function PatientGuide({ onBook }) {
  return (
    <>
      <PageBanner
        eyebrow="Patient Guide"
        title="What to expect when you visit"
        sub="How a visit runs, what to bring with you, and the answers to the questions reception is asked most often."
        image="/img/reception-front.jpg"
      />

      {/* Journey */}
      <Section>
        <SectionHead
          align="center"
          eyebrow="Your Visit"
          title="Six steps, start to finish"
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 90} className="h-full">
              <div className="relative flex h-full flex-col rounded-2xl bg-mist p-6 ring-1 ring-line transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl hover:shadow-ink-900/10">
                <span className="absolute right-5 top-4 font-display text-4xl font-bold text-accent-100">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-ink-900 shadow-sm">
                  <Icon name={s.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-500">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Checklists */}
      <Section tone="mist">
        <div className="grid gap-6 lg:grid-cols-2">
          {[
            { title: "What to bring", icon: "doc", items: BRING },
            { title: "If you are admitted", icon: "bed", items: ADMISSION },
          ].map((block, bi) => (
            <Reveal key={block.title} delay={bi * 100} className="h-full">
              <div className="h-full rounded-2xl bg-white p-7 ring-1 ring-line sm:p-8">
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent-50 text-ink-900">
                    <Icon name={block.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="text-xl font-bold">{block.title}</h3>
                </div>
                <ul className="mt-6 space-y-3.5">
                  {block.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent-50 text-accent-600">
                        <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.6} />
                      </span>
                      <span className="text-[15px] leading-relaxed text-ink-500">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Emergency banner */}
      <Section tone="white" className="!py-10">
        <Reveal>
          <div className="flex flex-col items-start gap-6 rounded-2xl bg-alert-50 p-7 ring-1 ring-alert-500/20 sm:flex-row sm:items-center sm:p-8">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-alert-500 text-white">
              <Icon name="ambulance" className="h-7 w-7" />
            </span>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-ink-900">In an emergency, come straight in</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-ink-500">
                Casualty is staffed 24 x 7. Do not wait for an appointment — call ahead if you can
                so the team is ready before you arrive.
              </p>
            </div>
            <Button
              href={SITE.emergencyHref}
              iconLeft="phone"
              size="lg"
              variant="danger"
            >
              {SITE.emergencyPhone}
            </Button>
          </div>
        </Reveal>
      </Section>

      {/* FAQ */}
      <Section tone="mist">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <SectionHead
              eyebrow="Questions"
              title="Frequently asked"
              sub="If your question is not here, reception will answer it on the phone."
            />
            <Button onClick={onBook} icon="arrowRight">
              Book an appointment
            </Button>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-2xl bg-white px-6 ring-1 ring-line sm:px-8">
              {FAQS.map((item, i) => (
                <Faq key={item.q} item={item} index={i} />
              ))}
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}

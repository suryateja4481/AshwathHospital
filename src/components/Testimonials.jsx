import Icon from "./Icons.jsx";
import { Reveal, SectionHead } from "./ui.jsx";
import { TESTIMONIALS } from "../data/site.js";

/*
 * Renders whatever is in TESTIMONIALS; emptying the array removes the whole
 * section. See the note above TESTIMONIALS in src/data/site.js before
 * editing the quotes.
 */

function Stars({ rating = 5, className = "" }) {
  return (
    <div className={`flex gap-0.5 ${className}`} aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Icon
          key={i}
          name="star"
          className={`h-[15px] w-[15px] ${i < rating ? "text-amber-400" : "text-ink-200"}`}
        />
      ))}
    </div>
  );
}

function Card({ item }) {
  return (
    <figure className="relative flex h-full flex-col overflow-hidden rounded-2xl bg-white p-7 shadow-[0_4px_24px_rgba(11,35,64,0.07)] ring-1 ring-line/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_38px_rgba(11,35,64,0.13)]">
      {/* oversized quote mark, watermarked behind the copy */}
      <Icon
        name="quote"
        className="pointer-events-none absolute -right-3 top-12 h-24 w-24 text-accent-50"
      />

      <Stars rating={item.rating} className="relative" />

      <blockquote className="relative mt-5 flex-1 text-[15px] leading-relaxed text-ink-500">
        &ldquo;{item.quote}&rdquo;
      </blockquote>

      <figcaption className="relative mt-6 flex items-center gap-3.5 border-t border-line pt-5">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent-50 font-display text-[15px] font-bold text-accent-600">
          {item.initial || item.name?.[0] || "?"}
        </span>
        <span className="min-w-0 leading-tight">
          <span className="block text-[14.5px] font-semibold text-ink-900">{item.name}</span>
          <span className="mt-0.5 block text-[12.5px] text-ink-400">{item.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  if (!TESTIMONIALS.length) return null;

  // The aggregate badge states a countable fact ("5.0 from 3 patient
  // reviews"), so it only appears once real reviews exist. Card stars are a
  // design element; this is a claim.
  const rated = TESTIMONIALS.filter((t) => !t.placeholder && typeof t.rating === "number");
  const average = rated.length
    ? (rated.reduce((sum, t) => sum + t.rating, 0) / rated.length).toFixed(1)
    : null;

  return (
    <>
      <SectionHead
        align="center"
        eyebrow="Patient Stories"
        title="What our patients say"
        sub="In the words of the people we have treated, published with their consent."
      />

      {average && (
        <Reveal className="mb-10 flex justify-center">
          <div className="flex items-center gap-4 rounded-2xl bg-white px-6 py-4 shadow-[0_4px_20px_rgba(11,35,64,0.07)] ring-1 ring-line/60">
            <span className="font-display text-[30px] font-bold leading-none text-ink-900">
              {average}
            </span>
            <span className="leading-tight">
              <Stars rating={Math.round(average)} />
              <span className="mt-1.5 block text-[12.5px] text-ink-400">
                from {rated.length} patient {rated.length === 1 ? "review" : "reviews"}
              </span>
            </span>
          </div>
        </Reveal>
      )}

      <div className="grid gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <Reveal key={i} delay={(i % 3) * 90} className="h-full">
            <Card item={t} />
          </Reveal>
        ))}
      </div>
    </>
  );
}

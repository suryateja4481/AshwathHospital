/**
 * Ashwath Hospital mark: the official logo (blue cross, green and blue
 * cupped hands cradling a figure), cut out of the signage artwork onto a
 * transparent background. Its white outline keeps it legible on both the
 * white header and the dark/transparent header over the hero.
 */
export function LogoMark({ className = "h-10 w-10", alt = "Ashwath Hospital" }) {
  return (
    <img
      src="/img/logo-mark.png"
      alt={alt}
      width="269"
      height="269"
      decoding="async"
      draggable="false"
      className={`select-none object-contain ${className}`}
    />
  );
}

/** Mark + wordmark, as it appears in the header and footer. */
export function LogoLockup({ className = "", light = false, compact = false }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <LogoMark
        className={`shrink-0 ${compact ? "h-10 w-10 lg:h-11 lg:w-11" : "h-12 w-12"} ${
          light ? "drop-shadow-[0_1px_3px_rgba(0,0,0,0.35)]" : ""
        }`}
      />
      <div className="leading-none">
        <div
          className={`font-display font-bold tracking-tight ${
            compact ? "text-lg" : "text-[22px]"
          } ${light ? "text-white" : "text-ink-900"}`}
        >
          Ashwath
        </div>
        <div
          className={`mt-1 whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.16em] ${
            light ? "text-accent-200" : "text-ink-400"
          }`}
        >
          Multi Speciality Hospital
        </div>
      </div>
    </div>
  );
}

/**
 * One stroked line-icon set, drawn on a 24x24 grid so every icon shares the
 * same optical weight. Referenced by name from src/data/site.js.
 */

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const PATHS = {
  // -- value props ---------------------------------------------------------
  doctors: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 20a5.5 5.5 0 0 1 11 0" />
      <circle cx="17.5" cy="9.5" r="2.2" />
      <path d="M14.8 19.5a4 4 0 0 1 6.7-2.9" />
    </>
  ),
  tech: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
    </>
  ),
  heart: (
    <path d="M12 20.3S3.8 15.6 3.8 9.8A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 8.2 2.2c0 5.8-8.2 10.5-8.2 10.5Z" />
  ),
  shieldClean: (
    <>
      <path d="M12 3.2 5 6v5.7c0 4.3 2.9 7.6 7 9.1 4.1-1.5 7-4.8 7-9.1V6l-7-2.8Z" />
      <path d="m9 12 2.2 2.2L15.2 10" />
    </>
  ),
  shield: (
    <path d="M12 3.2 5 6v5.7c0 4.3 2.9 7.6 7 9.1 4.1-1.5 7-4.8 7-9.1V6l-7-2.8Z" />
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.2V12l3.2 1.9" />
    </>
  ),
  team: (
    <>
      <circle cx="8" cy="9" r="2.6" />
      <circle cx="16" cy="9" r="2.6" />
      <path d="M3.5 19a4.5 4.5 0 0 1 9 0M11.5 19a4.5 4.5 0 0 1 9 0" />
    </>
  ),

  // -- departments ---------------------------------------------------------
  surgery: (
    <>
      <path d="M17.8 3.6 9.4 12l-1.2 3.4 3.4-1.2 8.4-8.4a1.6 1.6 0 0 0 0-2.2 1.6 1.6 0 0 0-2.2 0Z" />
      <path d="M8.2 15.4 3.6 20" />
      <path d="M6.4 6.4 12 12" />
      <circle cx="5.2" cy="5.2" r="1.8" />
    </>
  ),
  child: (
    <>
      <circle cx="12" cy="6" r="2.8" />
      <path d="M12 8.8c-2.6 0-4.4 1.7-4.4 4.1V15h2l.5 6h3.8l.5-6h2v-2.1c0-2.4-1.8-4.1-4.4-4.1Z" />
    </>
  ),
  maternity: (
    <>
      <circle cx="10.4" cy="4.8" r="2.5" />
      <path d="M10.4 7.6c-1.9 0-3.2 1.3-3.5 3.1l-1 6.3h2.2l.5 4.6h3.2" />
      <circle cx="14.4" cy="14.1" r="4.6" />
    </>
  ),
  bone: (
    <>
      <path d="M8.9 15.1 15.1 8.9" strokeWidth={2.4} />
      <circle cx="6.5" cy="15.1" r="2.3" />
      <circle cx="8.9" cy="17.5" r="2.3" />
      <circle cx="15.1" cy="6.5" r="2.3" />
      <circle cx="17.5" cy="8.9" r="2.3" />
    </>
  ),
  stethoscope: (
    <>
      <path d="M6 3.5v4.8a3.6 3.6 0 0 0 7.2 0V3.5" />
      <path d="M4.4 3.5h2M12.6 3.5h2" />
      <path d="M9.6 11.9v2.6a4.4 4.4 0 0 0 8.8 0v-1.1" />
      <circle cx="18.4" cy="11.2" r="2.1" />
    </>
  ),
  baby: (
    <>
      <circle cx="12" cy="7.8" r="3.8" />
      <path d="M10.6 7.2h.01M13.4 7.2h.01" strokeWidth={2.4} />
      <path d="M5.9 20.6a6.1 6.1 0 0 1 12.2 0Z" />
    </>
  ),

  heartPulse: (
    <>
      <path d="M12 20.3S3.8 15.6 3.8 9.8A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 8.2 2.2c0 5.8-8.2 10.5-8.2 10.5Z" />
      <path d="M3.9 12.1h3.5l1.7-2.8 2.3 5 1.8-3.2 1.2 1h5.7" />
    </>
  ),
  siren: (
    <>
      <path d="M6.4 17.4v-4.6a5.6 5.6 0 0 1 11.2 0v4.6" />
      <rect x="4.2" y="17.4" width="15.6" height="3.4" rx="1.2" />
      <path d="M12 3.4v1.8M4.8 6.6l1.3 1.3M19.2 6.6l-1.3 1.3" />
    </>
  ),
  search: (
    <>
      <circle cx="10.8" cy="10.8" r="6.6" />
      <path d="m15.6 15.6 4 4" />
    </>
  ),
  play: <path d="M9.2 6.6v10.8L18 12Z" />,
  star: (
    <path
      d="m12 3.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.6 9.7l5.8-.8Z"
      fill="currentColor"
      stroke="none"
    />
  ),
  send: <path d="M4 12 20.4 4.2 15.8 20.4l-4-6.6Z" />,
  microscope: (
    <>
      <path d="M8.6 4.6h3.2l3.2 7.6h-3.2Z" />
      <path d="M10.2 12.2h6.2a4.4 4.4 0 0 1-4.4 6.2H7.4" />
      <path d="M5.4 20.6h13.2M7.4 4.6h5.6" />
    </>
  ),

  award: (
    <>
      <circle cx="12" cy="9.2" r="5.4" />
      <path d="m8.6 13.6-1.4 6.8 4.8-2.4 4.8 2.4-1.4-6.8" />
      <path d="m12 6.6 1 2 2.2.3-1.6 1.5.4 2.2-2-1.1-2 1.1.4-2.2-1.6-1.5 2.2-.3Z" />
    </>
  ),
  quote: (
    <path
      d="M9.4 6.2c-3 0-5 2.2-5 5 0 2.5 1.7 4.4 4 4.4.5 0 1-.1 1.3-.2-.5 1.5-1.9 2.6-3.6 3l.7 1.4c3.4-.9 5.8-3.7 5.8-7.8 0-3.6-1.4-5.8-3.2-5.8Zm9.2 0c-3 0-5 2.2-5 5 0 2.5 1.7 4.4 4 4.4.5 0 1-.1 1.3-.2-.5 1.5-1.9 2.6-3.6 3l.7 1.4c3.4-.9 5.8-3.7 5.8-7.8 0-3.6-1.4-5.8-3.2-5.8Z"
      fill="currentColor"
      stroke="none"
    />
  ),
  car: (
    <>
      <path d="M4.2 15.6v2.6a.8.8 0 0 1-.8.8H2.8a.8.8 0 0 1-.8-.8v-2.6M22 15.6v2.6a.8.8 0 0 1-.8.8H20a.8.8 0 0 1-.8-.8v-2.6" />
      <path d="M2.6 15.6v-3.2l1.9-4.6A2 2 0 0 1 6.4 6.6h11.2a2 2 0 0 1 1.9 1.2l1.9 4.6v3.2Z" />
      <path d="M3.6 12.4h16.8" />
      <circle cx="6.8" cy="14" r=".9" fill="currentColor" stroke="none" />
      <circle cx="17.2" cy="14" r=".9" fill="currentColor" stroke="none" />
    </>
  ),
  wheelchair: (
    <>
      <circle cx="9.6" cy="3.8" r="1.8" />
      <path d="M8.6 7v5.4h5.2l2.8 5.2" />
      <path d="M17.8 17.6h2.6" />
      <path d="M13.4 12.4a5.4 5.4 0 1 1-5.6 8.2" />
    </>
  ),
  pill: (
    <>
      <rect x="2.6" y="8.4" width="18.8" height="7.2" rx="3.6" transform="rotate(-45 12 12)" />
      <path d="M9.4 9.4l5.2 5.2" />
    </>
  ),
  image: (
    <>
      <rect x="3.2" y="4.6" width="17.6" height="14.8" rx="2.4" />
      <circle cx="8.4" cy="9.4" r="1.6" />
      <path d="m3.8 16.6 4.6-4.2 3.4 3 3-2.6 5.4 4.8" />
    </>
  ),
  // -- utility -------------------------------------------------------------
  phone: (
    <path d="M6.4 3.6h3l1.5 3.8-1.9 1.4a11.4 11.4 0 0 0 5.2 5.2l1.4-1.9 3.8 1.5v3a1.8 1.8 0 0 1-2 1.8A15.6 15.6 0 0 1 4.6 5.6a1.8 1.8 0 0 1 1.8-2Z" />
  ),
  pin: (
    <>
      <path d="M12 21s6.4-5.4 6.4-10A6.4 6.4 0 0 0 5.6 11c0 4.6 6.4 10 6.4 10Z" />
      <circle cx="12" cy="10.6" r="2.4" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M4.2 19.8 5.3 16A8.4 8.4 0 1 1 8.2 18.9Z" />
      <path d="M9.4 8.5c.2-.4.5-.5.8-.5h.4l.8 1.9-.6.8a4.9 4.9 0 0 0 2.5 2.5l.8-.6 1.9.8v.4c0 .3-.1.6-.5.8-1.1.5-3.2-.1-4.6-1.5S8.9 9.6 9.4 8.5Z" />
    </>
  ),
  mail: (
    <>
      <rect x="3.2" y="5.4" width="17.6" height="13.2" rx="2" />
      <path d="m3.8 6.6 8.2 6 8.2-6" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  arrowRight: (
    <>
      <path d="M4.5 12h14" />
      <path d="m13 6.5 5.5 5.5-5.5 5.5" />
    </>
  ),
  chevronRight: <path d="m9.5 5.5 6.5 6.5-6.5 6.5" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  calendar: (
    <>
      <rect x="3.6" y="5" width="16.8" height="15.4" rx="2" />
      <path d="M3.6 9.6h16.8M8.4 3.4v3.4M15.6 3.4v3.4" />
    </>
  ),
  building: (
    <>
      <path d="M4.5 20.5V6.2L12 3.5l7.5 2.7v14.3" />
      <path d="M3.2 20.5h17.6" />
      <path d="M9 11h1.5M13.5 11H15M9 14.6h1.5M13.5 14.6H15" />
      <path d="M10.4 20.5v-3.2h3.2v3.2" />
    </>
  ),
  flask: (
    <>
      <path d="M10 3.5h4M10.8 3.5v6L5.6 18a2 2 0 0 0 1.7 3h9.4a2 2 0 0 0 1.7-3l-5.2-8.5v-6" />
      <path d="M8.2 14.6h7.6" />
    </>
  ),
  bed: (
    <>
      <path d="M3.4 19.4V8.6M3.4 12.8h17.2v6.6M20.6 15.4V12a2.4 2.4 0 0 0-2.4-2.4h-6v3.2" />
      <circle cx="7.4" cy="10.4" r="1.9" />
    </>
  ),
  ambulance: (
    <>
      <path d="M2.8 16.4V8.2a1.4 1.4 0 0 1 1.4-1.4h9v9.6" />
      <path d="M13.2 10h3.6l3.4 3.4v3H18" />
      <path d="M8.6 16.4H6.4" />
      <circle cx="7.4" cy="17.8" r="1.9" />
      <circle cx="16.4" cy="17.8" r="1.9" />
      <path d="M6.4 11.2h3.4M8.1 9.5v3.4" />
    </>
  ),
  doc: (
    <>
      <path d="M13.4 3.4H6.8a1.8 1.8 0 0 0-1.8 1.8v13.6a1.8 1.8 0 0 0 1.8 1.8h10.4a1.8 1.8 0 0 0 1.8-1.8V8.4Z" />
      <path d="M13.4 3.4v5h5.6" />
      <path d="M8.6 13h6.8M8.6 16.4h4.6" />
    </>
  ),
  facebook: (
    <path
      d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5H16.7V3.6c-.29-.04-1.28-.13-2.43-.13-2.4 0-4.05 1.47-4.05 4.16V9.9H7.5V13h2.72v8Z"
      fill="currentColor"
      stroke="none"
    />
  ),
  twitter: (
    <path
      d="M17.2 3.6h2.9l-6.3 7.2 7.4 9.6h-5.8l-4.5-5.9-5.2 5.9H2.8l6.7-7.7L2.4 3.6h5.9l4.1 5.4Zm-1 15.1h1.6L7.9 5.2H6.2Z"
      fill="currentColor"
      stroke="none"
    />
  ),
  instagram: (
    <>
      <rect x="3.6" y="3.6" width="16.8" height="16.8" rx="4.8" />
      <circle cx="12" cy="12" r="3.9" />
      <circle cx="16.9" cy="7.1" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  youtube: (
    <>
      <rect x="2.6" y="5.6" width="18.8" height="12.8" rx="4" />
      <path d="m10.4 9.4 4.8 2.6-4.8 2.6Z" fill="currentColor" />
    </>
  ),
};

export function Icon({ name, className = "h-5 w-5", ...rest }) {
  const d = PATHS[name];
  if (!d) return null;
  return (
    <svg {...base} className={className} aria-hidden="true" focusable="false" {...rest}>
      {d}
    </svg>
  );
}

export default Icon;

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icons.jsx";

/* -- Scroll-triggered entrance -------------------------------------------- */
export function Reveal({ children, delay = 0, as: Tag = "div", className = "" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? "is-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

/* -- Buttons ---------------------------------------------------------------
   Square-ish corners and flat fills read more clinical than the rounded,
   shadow-heavy style. Keep it consistent across the site.                  */
const BTN =
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-200 whitespace-nowrap";

const VARIANTS = {
  primary: "bg-accent-500 text-white hover:bg-accent-600",
  dark: "bg-ink-900 text-white hover:bg-ink-800",
  outline:
    "border border-ink-200 bg-white text-ink-900 hover:border-accent-400 hover:text-accent-600",
  ghostLight: "border border-white/30 text-white hover:bg-white/10",
  white: "bg-white text-accent-600 hover:bg-accent-50",
  danger: "bg-alert-500 text-white hover:bg-alert-600",
};

const SIZES = {
  sm: "px-4 py-2 text-[13px]",
  md: "px-5 py-2.5 text-[14px]",
  lg: "px-7 py-3.5 text-[15px]",
};

export function Button({
  as,
  to,
  href,
  external,
  variant = "primary",
  size = "md",
  icon,
  iconLeft,
  className = "",
  children,
  ...rest
}) {
  const cls = `${BTN} ${VARIANTS[variant]} ${SIZES[size]} ${className}`;
  const inner = (
    <>
      {iconLeft && <Icon name={iconLeft} className="h-[17px] w-[17px]" />}
      {children}
      {icon && <Icon name={icon} className="h-[17px] w-[17px]" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {inner}
      </Link>
    );
  }
  if (href) {
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        {...rest}
      >
        {inner}
      </a>
    );
  }
  const Tag = as || "button";
  return (
    <Tag className={cls} {...rest}>
      {inner}
    </Tag>
  );
}

/* -- Section scaffolding --------------------------------------------------- */
export function Section({ id, className = "", tone = "white", wide = false, children }) {
  const tones = {
    white: "bg-white",
    mist: "bg-mist",
    dark: "bg-ink-900 text-white",
  };
  return (
    <section id={id} className={`${tones[tone]} py-12 sm:py-14 lg:py-16 ${className}`}>
      <div className={wide ? "container-wide" : "container-x"}>{children}</div>
    </section>
  );
}

/** Thin rule + eyebrow, heading, optional standfirst and right-hand link. */
export function SectionHead({
  eyebrow,
  title,
  sub,
  link,
  align = "left",
  light = false,
  className = "",
}) {
  const centered = align === "center";

  return (
    <div
      className={`mb-8 sm:mb-10 ${
        centered
          ? "mx-auto max-w-2xl text-center"
          : "sm:flex sm:items-end sm:justify-between sm:gap-10"
      } ${className}`}
    >
      <div className={centered ? "" : "max-w-2xl"}>
        {eyebrow && (
          <p
            className={`${
              centered ? "" : "eyebrow-rule"
            } text-[11px] font-semibold uppercase tracking-[0.22em] ${
              light ? "text-accent-300" : "text-accent-500"
            }`}
          >
            {eyebrow}
          </p>
        )}

        <h2
          className={`mt-4 font-display text-[28px] font-bold leading-[1.15] sm:text-[34px] lg:text-[38px] ${
            light ? "text-white" : ""
          }`}
        >
          {title}
        </h2>

        {sub && (
          <p
            className={`mt-4 text-[16px] leading-relaxed ${
              light ? "text-accent-100/80" : "text-ink-500"
            }`}
          >
            {sub}
          </p>
        )}
      </div>

      {link && !centered && (
        <Link
          to={link.to}
          className={`mt-5 inline-flex shrink-0 items-center gap-2 border-b pb-1 text-[14px] font-semibold transition-colors sm:mt-0 ${
            light
              ? "border-white/30 text-white hover:border-white"
              : "border-accent-200 text-accent-600 hover:border-accent-500"
          }`}
        >
          {link.label}
          <Icon name="arrowRight" className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}

/* -- Page banner used by every inner page ---------------------------------- */
export function PageBanner({ eyebrow, title, sub, image }) {
  return (
    <header className="relative isolate overflow-hidden bg-ink-900">
      {image && (
        <>
          <img
            src={image}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(100deg, rgba(11,35,64,0.96) 0%, rgba(11,35,64,0.9) 45%, rgba(11,35,64,0.6) 100%)",
            }}
          />
        </>
      )}
      <div className="container-x relative pb-12 pt-[96px] sm:pb-16 sm:pt-[112px]">
        {eyebrow && (
          <p className="eyebrow-rule text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-300">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-5 max-w-3xl font-display text-[32px] font-bold leading-[1.1] text-white sm:text-[42px] lg:text-[48px]">
          {title}
        </h1>
        {sub && (
          <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-accent-100/80 sm:text-[17px]">
            {sub}
          </p>
        )}
      </div>
    </header>
  );
}

/* -- Bulleted check list --------------------------------------------------- */
export function CheckList({ items, className = "", columns = 1 }) {
  return (
    <ul className={`grid gap-3 ${columns === 2 ? "sm:grid-cols-2" : ""} ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <Icon
            name="check"
            className="mt-[5px] h-3.5 w-3.5 shrink-0 text-accent-500"
            strokeWidth={3}
          />
          <span className="text-[15px] leading-relaxed text-ink-500">{item}</span>
        </li>
      ))}
    </ul>
  );
}

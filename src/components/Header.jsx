import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { LogoLockup } from "./Logo.jsx";
import Icon from "./Icons.jsx";
import { Button } from "./ui.jsx";
import { NAV, SITE } from "../data/site.js";

/*
 * Identity, navigation, and one action. With six items and nothing competing
 * beside them the links can carry real weight, and the whole row fits from
 * lg up rather than needing the drawer until xl.
 */
export default function Header({ onBook, overlay = false }) {
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Sit clear over a dark hero until the page moves. The drawer is white, so
  // the header goes solid whenever it is open.
  const clear = overlay && !stuck && !open;

  return (
    <div className="fixed inset-x-0 top-0 z-50">
      <header
        className={`relative transition-[background-color,box-shadow,border-color] duration-300 ${
          clear
            ? "border-b border-white/15 bg-transparent"
            : stuck
              ? "border-b border-transparent bg-white shadow-[0_1px_16px_rgba(11,35,64,0.08)]"
              : "border-b border-line bg-white"
        }`}
      >
        <div className="container-wide flex h-[60px] items-center justify-between gap-6 lg:h-[68px]">
          <Link to="/" aria-label={`${SITE.name} - home`} className="shrink-0">
            <LogoLockup compact light={clear} />
          </Link>

          {/* navigation */}
          <nav className="hidden min-w-0 items-center gap-1 lg:flex" aria-label="Main">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `relative whitespace-nowrap rounded-lg px-3.5 py-2 text-[14.5px] font-semibold tracking-[0.01em] transition-colors ${
                    clear
                      ? isActive
                        ? "bg-white/15 text-white"
                        : "text-white/85 hover:bg-white/10 hover:text-white"
                      : isActive
                        ? "bg-accent-50 text-accent-600"
                        : "text-ink-700 hover:bg-accent-50 hover:text-accent-600"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* action */}
          <div className="flex shrink-0 items-center gap-2.5">
            <span className="hidden sm:block">
              <Button onClick={onBook} size="md" variant={clear ? "white" : "primary"}>
                Book Appointment
              </Button>
            </span>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className={`grid h-9 w-9 place-items-center rounded-full lg:hidden ${
                clear ? "bg-white text-accent-600" : "bg-accent-500 text-white"
              }`}
            >
              <Icon name={open ? "close" : "menu"} className="h-[18px] w-[18px]" />
            </button>
          </div>
        </div>
      </header>

      {/* drawer */}
      <div
        className={`fixed inset-x-0 top-[60px] bottom-0 z-40 bg-white transition-all duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav className="container-wide flex h-full flex-col overflow-y-auto py-5" aria-label="Mobile">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `flex items-center justify-between border-b border-line py-3.5 text-[16.5px] font-semibold ${
                  isActive ? "text-accent-600" : "text-ink-700"
                }`
              }
            >
              {item.label}
              <Icon name="chevronRight" className="h-4 w-4 text-ink-200" />
            </NavLink>
          ))}

          <div className="mt-6 space-y-2.5">
            <Button size="lg" className="w-full" onClick={onBook} icon="arrowRight">
              Book Appointment
            </Button>
            {/* the only call-to-call left in the header, and only inside the menu */}
            <Button
              variant="outline"
              size="lg"
              className="w-full"
              href={SITE.emergencyHref}
              iconLeft="phone"
            >
              Emergency {SITE.emergencyPhone}
            </Button>
          </div>

          <p className="mt-5 flex items-start gap-2 text-[13.5px] text-ink-400">
            <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" />
            {SITE.addressShort}
          </p>
        </nav>
      </div>
    </div>
  );
}

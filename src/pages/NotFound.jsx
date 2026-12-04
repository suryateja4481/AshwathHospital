import { Button } from "../components/ui.jsx";
import { LogoMark } from "../components/Logo.jsx";
import { SITE } from "../data/site.js";

export default function NotFound() {
  return (
    <section className="bg-mist py-24 sm:py-32">
      <div className="container-x text-center">
        <LogoMark alt="" className="mx-auto h-16 w-16 opacity-60" />
        <p className="mt-6 font-display text-6xl font-bold text-accent-100">404</p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">We could not find that page</h1>
        <p className="mx-auto mt-4 max-w-md text-[16px] text-ink-500">
          The link may be out of date. Try the homepage, or call reception and we will point you in
          the right direction.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button to="/" icon="arrowRight">
            Back to home
          </Button>
          <Button variant="outline" href={SITE.phoneHref} iconLeft="phone">
            {SITE.phone}
          </Button>
        </div>
      </div>
    </section>
  );
}

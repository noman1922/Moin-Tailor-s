import { HERO_IMAGE } from "../content";

export function Hero() {
  return (
    <section id="home" className="relative w-full h-[85vh] min-h-[600px] flex flex-col justify-end p-margin-mobile pb-12 overflow-hidden bg-primary scroll-mt-16">
      <div className="absolute inset-0 z-0">
        <img
          className="w-full h-full object-cover opacity-70"
          src={HERO_IMAGE}
          alt="Tailored jackets and suits displayed on hangers inside the Moin Tailors shop."
          fetchPriority="high"
          loading="eager"
          decoding="async"
          style={{ objectPosition: "center center" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent" />
      </div>
      <div className="relative z-10 w-full md:w-2/3 lg:w-1/2">
        <span className="inline-block px-3 py-1 mb-4 border border-outline-variant/30 text-on-primary font-label-sm text-label-sm uppercase tracking-widest backdrop-blur-sm">
          CUSTOM BLAZER SPECIALISTS
        </span>
        <h1 className="font-display-lg text-display-lg text-on-primary mb-4 leading-tight">
          Tailored to
          <br />
          Your Presence.
        </h1>
        <p className="font-body-lg text-body-lg text-on-primary/80 mb-8 max-w-md">
          Precision-cut blazers crafted around your fit, style, and occasion.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            type="button"
            className="bg-on-primary text-primary font-label-sm text-label-sm uppercase tracking-widest px-8 py-4 smooth-transition hover:bg-accent-gold hover:text-on-primary w-full sm:w-auto text-center"
          >
            BOOK AN APPOINTMENT
          </button>
          <button
            type="button"
            className="border border-on-primary text-on-primary font-label-sm text-label-sm uppercase tracking-widest px-8 py-4 smooth-transition hover:bg-on-primary/10 w-full sm:w-auto text-center"
          >
            VIEW OUR WORK
          </button>
        </div>
      </div>
    </section>
  );
}

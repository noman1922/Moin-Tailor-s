import React from "react";

export function Intro() {
  return (
    <section id="about" className="py-20 md:py-28 px-margin-mobile md:px-margin-desktop text-center max-w-4xl mx-auto scroll-mt-16 md:scroll-mt-20">
      <div className="w-px h-16 bg-accent-gold mx-auto mb-8" />
      <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-6">
        The Architecture of Elegance
      </h2>
      <p className="font-body-lg text-body-lg text-secondary leading-relaxed">
        A Moin Tailors blazer is more than a garment; it is a meticulously constructed architecture designed to frame
        your individuality. We marry the profound heritage of bespoke tailoring with a rigorous modern aesthetic,
        ensuring every line, every seam, and every drape speaks of quiet confidence and uncompromising precision.
      </p>
    </section>
  );
}

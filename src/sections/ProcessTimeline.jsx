import React from "react";

export function ProcessTimeline() {
  return (
    <section id="process" className="py-20 md:py-28 px-margin-mobile md:px-margin-desktop scroll-mt-16 md:scroll-mt-20">
      <div className="text-center mb-16">
        <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-4">
          The Creation Process
        </h2>
        <p className="font-body-md text-body-md text-secondary">A meticulous journey from concept to realization.</p>
      </div>
      <div className="max-w-2xl mx-auto relative">
        <div className="absolute left-6 top-4 bottom-4 w-px bg-outline-variant/50 md:left-1/2 md:-ml-px" />
        <div className="space-y-12">
          <div className="relative pl-16 md:pl-0 md:flex md:justify-between md:items-center">
            <div className="md:w-5/12 md:text-right pr-8">
              <span className="font-headline-md text-headline-md text-accent-gold/40 block mb-2">01</span>
              <h3 className="font-body-lg text-body-lg text-primary font-medium mb-2">Consultation</h3>
              <p className="font-body-md text-body-md text-secondary">
                We discuss your stylistic preferences, the intended occasion, and begin conceptualizing the silhouette
                that best complements your form.
              </p>
            </div>
            <div className="absolute left-4 top-2 md:static w-4 h-4 rounded-full bg-background border-2 border-primary z-10" />
            <div className="md:w-5/12 hidden md:block" />
          </div>
          <div className="relative pl-16 md:pl-0 md:flex md:justify-between md:items-center md:flex-row-reverse">
            <div className="md:w-5/12 md:text-left pl-8">
              <span className="font-headline-md text-headline-md text-accent-gold/40 block mb-2">02</span>
              <h3 className="font-body-lg text-body-lg text-primary font-medium mb-2">Fabric &amp; Design</h3>
              <p className="font-body-md text-body-md text-secondary">
                Selection from our curated library of premium cloths, followed by detailing choices: lapel width,
                button stance, and lining.
              </p>
            </div>
            <div className="absolute left-4 top-2 md:static w-4 h-4 rounded-full bg-background border-2 border-primary z-10" />
            <div className="md:w-5/12 hidden md:block" />
          </div>
          <div className="relative pl-16 md:pl-0 md:flex md:justify-between md:items-center">
            <div className="md:w-5/12 md:text-right pr-8">
              <span className="font-headline-md text-headline-md text-accent-gold/40 block mb-2">03</span>
              <h3 className="font-body-lg text-body-lg text-primary font-medium mb-2">Measurement &amp; Cutting</h3>
              <p className="font-body-md text-body-md text-secondary">
                Precise articulation of your physical dimensions, translated into a unique paper pattern before the
                initial strike of the shears.
              </p>
            </div>
            <div className="absolute left-4 top-2 md:static w-4 h-4 rounded-full bg-background border-2 border-accent-gold z-10" />
            <div className="md:w-5/12 hidden md:block" />
          </div>
        </div>
      </div>
    </section>
  );
}

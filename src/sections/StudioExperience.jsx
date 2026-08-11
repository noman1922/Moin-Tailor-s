import React from "react";
import { FABRIC_IMAGE, FITTING_IMAGE, STUDIO_IMAGE } from "../content";

export function StudioExperience() {
  return (
    <section id="studio" className="bg-surface-container-low px-margin-mobile md:px-margin-desktop py-20 md:py-28 scroll-mt-16 md:scroll-mt-20">
      <div className="mx-auto grid max-w-container-max gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="grid grid-cols-2 gap-4">
          <img className="h-[480px] w-full object-cover" src={STUDIO_IMAGE} alt="Moin Tailors outlet interior with tailoring displays." loading="lazy" />
          <div className="grid gap-4">
            <img className="h-[232px] w-full object-cover" src={FABRIC_IMAGE} alt="Folded suit fabrics ready for custom tailoring." loading="lazy" />
            <img className="h-[232px] w-full object-cover" src={FITTING_IMAGE} alt="Tailored blazer detail from Moin Tailors." loading="lazy" />
          </div>
        </div>

        <div>
          <span className="font-label-sm text-label-sm uppercase text-accent-gold">Visit The Studio</span>
          <h2 className="mt-3 font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">
            Fabric, fit, trial, finishing. Everything in one place.
          </h2>
          <p className="mt-5 font-body-lg text-body-lg text-secondary">
            A strong tailor website should make the customer confident before they visit. This section explains what
            happens inside the outlet: style consultation, fabric matching, measurement, pattern work, trial fitting,
            final finishing, and after-delivery support.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="border-l-2 border-accent-gold pl-4">
              <div className="font-headline-md text-headline-md text-primary">01</div>
              <p className="font-body-md text-body-md text-secondary">Choose cloth, lining, button, lapel, pocket, and fit preference.</p>
            </div>
            <div className="border-l-2 border-accent-gold pl-4">
              <div className="font-headline-md text-headline-md text-primary">02</div>
              <p className="font-body-md text-body-md text-secondary">Confirm timeline, trial schedule, delivery method, and alteration support.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from "react";
import { SERVICES, GARMENTS, PRICE_GUIDE } from "../content";

export function ServiceSuite() {
  return (
    <section id="services" className="bg-background px-margin-mobile md:px-margin-desktop py-20 md:py-28 scroll-mt-16 md:scroll-mt-20">
      <div className="mx-auto max-w-container-max">
        <div className="mb-12 max-w-3xl">
          <span className="font-label-sm text-label-sm uppercase text-accent-gold">Our Services</span>
          <h2 className="mt-3 font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">
            Tailoring that works around your schedule.
          </h2>
          <p className="mt-5 font-body-md text-body-md text-secondary">
            Inspired by modern bespoke service models, Moin Tailors combines outlet appointments, home measurements,
            fabric consultation, trials, and delivery coordination in one clear process.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <article key={service.title} className="border border-outline-variant/60 bg-surface-container-lowest p-6">
              <span className="material-symbols-outlined mb-8 text-[32px] text-accent-gold">{service.icon}</span>
              <h3 className="font-headline-md text-[26px] leading-8 text-primary">{service.title}</h3>
              <p className="mt-4 font-body-md text-body-md text-secondary">{service.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="bg-primary p-8 text-on-primary">
            <h3 className="font-headline-md text-headline-md">Garments We Make</h3>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {GARMENTS.map((item) => (
                <div key={item} className="border border-on-primary/20 px-4 py-3 font-label-sm text-label-sm uppercase">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="border border-outline-variant/70 bg-surface p-8">
            <h3 className="font-headline-md text-headline-md text-primary">Price & Order Guide</h3>
            <div className="mt-6 divide-y divide-outline-variant/60">
              {PRICE_GUIDE.map((row) => (
                <div key={row.item} className="grid gap-2 py-5 md:grid-cols-[180px_1fr]">
                  <div className="font-label-sm text-label-sm uppercase text-primary">{row.item}</div>
                  <p className="font-body-md text-body-md text-secondary">{row.note}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 font-body-md text-body-md text-secondary">
              Final quotation is confirmed after fabric choice, design details, measurement, and delivery requirement.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

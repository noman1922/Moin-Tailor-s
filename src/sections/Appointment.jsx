import React from "react";
import { OUTLETS } from "../content";

export function Appointment() {
  return (
    <section id="appointment" className="bg-background px-margin-mobile md:px-margin-desktop py-20 md:py-28 scroll-mt-16 md:scroll-mt-20">
      <div className="mx-auto grid max-w-container-max gap-8 lg:grid-cols-[1fr_1fr]">
        <div>
          <span className="font-label-sm text-label-sm uppercase text-accent-gold">Appointment</span>
          <h2 className="mt-3 font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">
            Book from home, office, or visit an outlet.
          </h2>
          <p className="mt-5 font-body-md text-body-md text-secondary">
            Send your name, phone number, garment type, date, and any reference photo. The team can call back to confirm
            measurement, fabric selection, trial timing, and pickup or delivery.
          </p>

          <div className="mt-8 grid gap-4">
            {OUTLETS.map((outlet) => (
              <article key={outlet.mapUrl} className="flex flex-col gap-4 border border-outline-variant/70 bg-surface-container-lowest p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-headline-md text-[26px] leading-8 text-primary">{outlet.name}</h3>
                  <p className="mt-1 font-body-md text-body-md text-secondary">{outlet.area}</p>
                </div>
                <a className="font-label-sm text-label-sm uppercase text-primary underline underline-offset-4" href={outlet.mapUrl} target="_blank" rel="noreferrer">
                  Get Directions
                </a>
              </article>
            ))}
          </div>
        </div>

        <form className="border border-outline-variant/70 bg-surface-container-low p-6 md:p-8">
          <div className="grid gap-4">
            <label className="grid gap-2 font-label-sm text-label-sm uppercase text-primary">
              Name
              <input className="border-outline-variant bg-surface px-4 py-3 font-body-md text-body-md normal-case" type="text" name="name" />
            </label>
            <label className="grid gap-2 font-label-sm text-label-sm uppercase text-primary">
              Phone
              <input className="border-outline-variant bg-surface px-4 py-3 font-body-md text-body-md normal-case" type="tel" name="phone" />
            </label>
            <label className="grid gap-2 font-label-sm text-label-sm uppercase text-primary">
              Service Type
              <select className="border-outline-variant bg-surface px-4 py-3 font-body-md text-body-md normal-case" name="service">
                <option>Visit outlet</option>
                <option>Home measurement</option>
                <option>Virtual consultation</option>
                <option>Alteration</option>
              </select>
            </label>
            <label className="grid gap-2 font-label-sm text-label-sm uppercase text-primary">
              Message
              <textarea className="min-h-32 border-outline-variant bg-surface px-4 py-3 font-body-md text-body-md normal-case" name="message" />
            </label>
            <a className="bg-primary px-6 py-4 text-center font-label-sm text-label-sm uppercase text-on-primary smooth-transition hover:bg-accent-gold" href="https://wa.me/" target="_blank" rel="noreferrer">
              Message on WhatsApp
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}

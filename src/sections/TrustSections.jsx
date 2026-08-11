import React from "react";
import { FAQS, JOURNAL, TESTIMONIALS } from "../content";

export function TrustSections() {
  return (
    <>
      <section id="reviews" className="bg-primary px-margin-mobile md:px-margin-desktop py-20 md:py-28 text-on-primary scroll-mt-16 md:scroll-mt-20">
        <div className="mx-auto max-w-container-max">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-label-sm text-label-sm uppercase text-tertiary-fixed-dim">Client Notes</span>
              <h2 className="mt-3 font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg">
                Built around fit confidence.
              </h2>
            </div>
            <p className="max-w-xl font-body-md text-body-md text-on-primary/70">
              Clear communication, measured trials, and finishing support help customers understand the value of custom tailoring.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <article key={item.name} className="border border-on-primary/15 p-6">
                <p className="font-body-lg text-body-lg text-on-primary/85">"{item.quote}"</p>
                <div className="mt-6 font-label-sm text-label-sm uppercase text-tertiary-fixed-dim">{item.name}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="bg-surface-container-low px-margin-mobile md:px-margin-desktop py-20 md:py-28 scroll-mt-16 md:scroll-mt-20">
        <div className="mx-auto grid max-w-container-max gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="font-label-sm text-label-sm uppercase text-accent-gold">FAQ</span>
            <h2 className="mt-3 font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">
              Before you place an order.
            </h2>
          </div>
          <div className="divide-y divide-outline-variant">
            {FAQS.map((item) => (
              <details key={item.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-body-lg text-body-lg text-primary">
                  {item.question}
                  <span className="material-symbols-outlined transition-transform group-open:rotate-45">add</span>
                </summary>
                <p className="mt-3 font-body-md text-body-md text-secondary">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="journal" className="bg-background px-margin-mobile md:px-margin-desktop py-20 md:py-28 scroll-mt-16 md:scroll-mt-20">
        <div className="mx-auto max-w-container-max">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-label-sm text-label-sm uppercase text-accent-gold">Journal</span>
              <h2 className="mt-3 font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">
                Tailoring guides.
              </h2>
            </div>
            <a className="font-label-sm text-label-sm uppercase text-primary underline underline-offset-4" href="#appointment">Ask a tailor</a>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {JOURNAL.map((item) => (
              <article key={item.title} className="border border-outline-variant/70 bg-surface-container-lowest p-6">
                <h3 className="font-headline-md text-[26px] leading-8 text-primary">{item.title}</h3>
                <p className="mt-4 font-body-md text-body-md text-secondary">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

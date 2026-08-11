import React, { useEffect, useState } from "react";
import { HERO_SLIDES } from "../content";

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = HERO_SLIDES[activeIndex];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % HERO_SLIDES.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, []);

  const goToPrevious = () => {
    setActiveIndex((current) => (current - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goToNext = () => {
    setActiveIndex((current) => (current + 1) % HERO_SLIDES.length);
  };

  return (
    <section id="home" className="relative w-full h-[calc(100vh-4rem)] md:h-[calc(100vh-5rem)] min-h-[620px] overflow-hidden bg-primary scroll-mt-16 md:scroll-mt-20">
      {HERO_SLIDES.map((slide, index) => (
        <img
          key={slide.image}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${index === activeIndex ? "opacity-75" : "opacity-0"}`}
          src={slide.image}
          alt={slide.alt}
          fetchpriority={index === 0 ? "high" : "auto"}
          loading={index === 0 ? "eager" : "lazy"}
          decoding="async"
          style={{ objectPosition: "center center" }}
        />
      ))}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/55 to-primary/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 flex h-full flex-col">
        <div className="bg-tertiary-fixed/80 px-margin-mobile py-3 text-center font-body-md text-[14px] leading-5 text-on-tertiary-fixed md:text-[15px]">
          Find us at both Moin Tailors outlets. Visit the appointment section for directions.
        </div>

        <div className="flex items-center justify-between px-margin-mobile md:px-margin-desktop pt-6">
          <div className="font-display-lg text-[48px] leading-none text-on-primary md:text-[96px]">MOIN</div>
          <div className="flex items-center gap-5 text-on-primary">
            <a href="#appointment" className="material-symbols-outlined text-[26px]" aria-label="Book appointment">
              event
            </a>
            <a href="#collections" className="material-symbols-outlined text-[28px]" aria-label="View collections">
              shopping_bag
            </a>
          </div>
        </div>

        <div className="mt-auto w-full px-margin-mobile md:px-margin-desktop pb-8 md:pb-14">
          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 mb-4 border border-outline-variant/30 text-on-primary font-label-sm text-label-sm uppercase tracking-widest backdrop-blur-sm">
              {activeSlide.eyebrow}
            </span>
            <h1 className="font-display-lg text-[42px] leading-[48px] md:text-[72px] md:leading-[80px] text-on-primary mb-4">
              {activeSlide.title}
            </h1>
            <p className="font-body-lg text-body-lg text-on-primary/85 mb-8 max-w-xl">
              {activeSlide.text}
            </p>
          </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#appointment"
            className="border border-on-primary bg-on-primary/10 text-on-primary font-label-sm text-label-sm uppercase tracking-widest px-8 py-4 smooth-transition hover:bg-on-primary hover:text-primary w-full sm:w-auto text-center"
          >
            BOOK AN APPOINTMENT
          </a>
          <a
            href="#collections"
            className="border border-on-primary text-on-primary font-label-sm text-label-sm uppercase tracking-widest px-8 py-4 smooth-transition hover:bg-on-primary/10 w-full sm:w-auto text-center"
          >
            VIEW OUR WORK
          </a>
        </div>

          <div className="mt-8 flex items-center justify-between gap-5 text-on-primary">
            <button type="button" className="material-symbols-outlined text-[28px]" onClick={goToPrevious} aria-label="Previous hero slide">
              chevron_left
            </button>
            <div className="flex items-center gap-3">
              {HERO_SLIDES.map((slide, index) => (
                <button
                  key={slide.title}
                  type="button"
                  className={`h-2.5 w-2.5 rounded-full border border-on-primary ${index === activeIndex ? "bg-on-primary" : "bg-transparent"}`}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show slide ${index + 1}`}
                />
              ))}
            </div>
            <button type="button" className="material-symbols-outlined text-[28px]" onClick={goToNext} aria-label="Next hero slide">
              chevron_right
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

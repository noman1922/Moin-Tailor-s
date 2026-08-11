import React from "react";
import LOGO_IMAGE from "../assets/logo.png";

export function Header({ onMenuClick }) {
  return (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center gap-4 px-margin-mobile md:px-margin-desktop h-16 md:h-20 bg-background/95 backdrop-blur border-b border-outline-variant/30">
      <button
        type="button"
        className="md:hidden text-primary hover:text-on-tertiary-container transition-colors duration-300"
        onClick={onMenuClick}
        aria-label="Open navigation drawer"
      >
        <span className="material-symbols-outlined">menu</span>
      </button>
      <a href="#home" className="flex flex-1 md:flex-none md:min-w-[220px] items-center justify-center md:justify-start gap-3 text-primary" aria-label="Go to home">
        <img
          alt="MOIN TAILORS Logo"
          className="h-8 w-8 md:h-11 md:w-11 object-contain"
          data-alt="The MOIN TAILORS logo, a refined typographic mark in black and muted gold on a warm ivory background."
          src={LOGO_IMAGE}
        />
        <span className="hidden md:inline font-headline-md text-[22px] leading-none uppercase">
          Moin Tailors
        </span>
      </a>
      <nav className="hidden md:flex items-center justify-center gap-8 font-label-sm text-label-sm uppercase text-secondary">
        <a className="hover:text-primary smooth-transition" href="#services">Services</a>
        <a className="hover:text-primary smooth-transition" href="#collections">Collections</a>
        <a className="hover:text-primary smooth-transition" href="#studio">Studio</a>
        <a className="hover:text-primary smooth-transition" href="#process">Process</a>
        <a className="hover:text-primary smooth-transition" href="#faq">FAQ</a>
      </nav>
      <a
        href="#appointment"
        className="font-label-sm text-label-sm uppercase text-primary border border-primary px-3 md:px-5 py-1.5 md:py-2 rounded hover:bg-accent-gold hover:text-on-primary transition-colors duration-300"
      >
        BOOK
      </a>
    </header>
  );
}

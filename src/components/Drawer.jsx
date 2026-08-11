import React from "react";

export function Drawer({ open, onClose }) {
  return (
    <>
      <button
        type="button"
        className={`fixed inset-0 z-[55] bg-black/35 transition-opacity duration-300 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={onClose}
        aria-label="Close navigation drawer backdrop"
        tabIndex={-1}
      />
      <div
        className={`fixed inset-y-0 left-0 z-[60] bg-background border-r border-outline-variant/50 shadow-2xl shadow-primary/10 h-full w-[82vw] max-w-sm flex flex-col py-margin-mobile gap-8 transform transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        id="drawer"
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
      >
        <div className="px-6 flex justify-between items-center">
          <h2 className="font-headline-md text-headline-md text-primary">MOIN TAILORS</h2>
          <button type="button" className="text-secondary" onClick={onClose} aria-label="Close navigation drawer">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        <nav className="flex flex-col gap-4">
          <a
            className="font-body-lg text-body-lg text-on-tertiary-container border-l-2 border-on-tertiary-container pl-4 hover:bg-surface-container-low transition-all"
            href="#home"
            onClick={onClose}
          >
            <span className="material-symbols-outlined align-middle mr-2">home</span>Home
          </a>
          <a
            className="font-body-lg text-body-lg text-secondary pl-4 hover:bg-surface-container-low transition-all"
            href="#services"
            onClick={onClose}
          >
            <span className="material-symbols-outlined align-middle mr-2">design_services</span>Services
          </a>
          <a
            className="font-body-lg text-body-lg text-secondary pl-4 hover:bg-surface-container-low transition-all"
            href="#collections"
            onClick={onClose}
          >
            <span className="material-symbols-outlined align-middle mr-2">straighten</span>Collections
          </a>
          <a
            className="font-body-lg text-body-lg text-secondary pl-4 hover:bg-surface-container-low transition-all"
            href="#process"
            onClick={onClose}
          >
            <span className="material-symbols-outlined align-middle mr-2">timeline</span>Craftsmanship
          </a>
          <a
            className="font-body-lg text-body-lg text-secondary pl-4 hover:bg-surface-container-low transition-all"
            href="#studio"
            onClick={onClose}
          >
            <span className="material-symbols-outlined align-middle mr-2">storefront</span>Studio
          </a>
          <a
            className="font-body-lg text-body-lg text-secondary pl-4 hover:bg-surface-container-low transition-all"
            href="#appointment"
            onClick={onClose}
          >
            <span className="material-symbols-outlined align-middle mr-2">event</span>Appointment
          </a>
          <a
            className="font-body-lg text-body-lg text-secondary pl-4 hover:bg-surface-container-low transition-all"
            href="#faq"
            onClick={onClose}
          >
            <span className="material-symbols-outlined align-middle mr-2">help</span>FAQ
          </a>
        </nav>
      </div>
    </>
  );
}

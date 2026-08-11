import React from "react";

export function Footer() {
  return (
    <footer id="contact" className="w-full flex flex-col items-center text-center px-margin-mobile bg-primary pt-12 pb-40 md:pb-32">
      <div className="font-headline-md text-headline-md text-on-primary mb-8">MOIN TAILORS</div>
      <div className="flex gap-6 mb-8">
        <a className="font-label-sm text-label-sm text-on-primary-container hover:text-tertiary-fixed-dim transition-colors uppercase tracking-wider" href="#">
          Privacy Policy
        </a>
        <a className="font-label-sm text-label-sm text-on-primary-container hover:text-tertiary-fixed-dim transition-colors uppercase tracking-wider" href="#">
          Terms of Service
        </a>
        <a className="font-label-sm text-label-sm text-on-primary-container hover:text-tertiary-fixed-dim transition-colors uppercase tracking-wider" href="#">
          Press
        </a>
      </div>
      <div className="font-body-md text-body-md text-on-primary/60">&copy; 2026 MOIN TAILORS. BESPOKE EXCELLENCE.</div>
    </footer>
  );
}

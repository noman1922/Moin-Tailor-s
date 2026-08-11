import React from "react";

export function MobileBottomNav() {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-2 bg-surface-container-highest border-t border-outline-variant/20 rounded-t-lg shadow-sm">
      <a className="flex flex-col items-center justify-center text-primary font-bold scale-105 transition-transform duration-150" href="#home">
        <span className="material-symbols-outlined mb-1 text-[24px]">home</span>
        <span className="font-label-sm text-label-sm uppercase tracking-tighter">Home</span>
      </a>
      <a className="flex flex-col items-center justify-center text-on-secondary-fixed-variant opacity-70 hover:opacity-100 transition-opacity" href="#collections">
        <span className="material-symbols-outlined mb-1 text-[24px]" style={{ fontVariationSettings: "'FILL' 0" }}>
          straighten
        </span>
        <span className="font-label-sm text-label-sm uppercase tracking-tighter">Collections</span>
      </a>
      <a className="flex flex-col items-center justify-center text-on-secondary-fixed-variant opacity-70 hover:opacity-100 transition-opacity" href="#services">
        <span className="material-symbols-outlined mb-1 text-[24px]" style={{ fontVariationSettings: "'FILL' 0" }}>
          design_services
        </span>
        <span className="font-label-sm text-label-sm uppercase tracking-tighter">Services</span>
      </a>
      <a className="flex flex-col items-center justify-center text-on-secondary-fixed-variant opacity-70 hover:opacity-100 transition-opacity" href="#process">
        <span className="material-symbols-outlined mb-1 text-[24px]" style={{ fontVariationSettings: "'FILL' 0" }}>
          architecture
        </span>
        <span className="font-label-sm text-label-sm uppercase tracking-tighter">Process</span>
      </a>
      <a className="flex flex-col items-center justify-center text-on-secondary-fixed-variant opacity-70 hover:opacity-100 transition-opacity" href="#appointment">
        <span className="material-symbols-outlined mb-1 text-[24px]" style={{ fontVariationSettings: "'FILL' 0" }}>
          mail
        </span>
        <span className="font-label-sm text-label-sm uppercase tracking-tighter">Contact</span>
      </a>
    </nav>
  );
}

export function Header({ onMenuClick }) {
  return (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-margin-mobile h-16 bg-background border-b border-outline-variant/30">
      <button
        type="button"
        className="text-primary hover:text-on-tertiary-container transition-colors duration-300"
        onClick={onMenuClick}
        aria-label="Open navigation drawer"
      >
        <span className="material-symbols-outlined">menu</span>
      </button>
      <a href="#home" className="font-headline-lg-mobile text-headline-lg-mobile uppercase tracking-widest text-primary text-center flex-1" aria-label="Go to home">
        <img
          alt="MOIN TAILORS Logo"
          className="h-8 mx-auto w-auto object-contain"
          data-alt="The MOIN TAILORS logo, a refined typographic mark in black and muted gold on a warm ivory background."
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBEwFcsuYsY7aZJVp5pXJpFh1oAjpdEDWJ9D9bEIGTRCpemg5SlKOMUVSZ1ijs_Ad10GfTcYhAUkG9TzcyMHP4Wmq2uQkr9lN8yvPOaUV2B_WgLj3P56jAXqZ9GWxmNq6KsKNzum2MMFSi0WlQhHCmzuOH8EpRMGitZleLicAsMnYk6Hnyo70Ie5g6vtobDP4aWhGJtWLcE0zAs_vLEA6AunY8VKg9waV9pnWc5TMGUm3slXAgYX0g_k3yAIhA0jO5c9A"
        />
      </a>
      <a
        href="#contact"
        className="font-label-sm text-label-sm uppercase tracking-wider text-primary border border-primary px-3 py-1 rounded hover:bg-accent-gold hover:text-on-primary transition-colors duration-300"
      >
        BOOK
      </a>
    </header>
  );
}

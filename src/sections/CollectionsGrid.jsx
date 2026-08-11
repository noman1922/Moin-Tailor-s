import { COLLECTIONS } from "../content";

export function CollectionsGrid() {
  return (
    <section id="collections" className="py-16 px-margin-mobile md:px-margin-desktop bg-surface-container-low scroll-mt-16">
      <div className="flex justify-between items-end mb-12">
        <h2 className="font-headline-md text-headline-md text-primary">The Collections</h2>
        <a className="font-label-sm text-label-sm uppercase tracking-widest text-secondary hover:text-primary smooth-transition flex items-center gap-2" href="#contact">
          Explore All <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </a>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bento-grid">
        {COLLECTIONS.map((item) => (
          <div key={item.title} className={item.className}>
            <img
              className={item.imageClassName}
              src={item.image}
              alt={item.alt}
              loading={item.loading}
              decoding="async"
              style={{ objectPosition: item.imagePosition }}
            />
            <div className={`absolute inset-0 ${item.overlay}`} />
            <div className={item.contentClassName}>
              <h3 className={item.titleClassName}>{item.title}</h3>
              {item.subtitle ? <p className={item.subtitleClassName}>{item.subtitle}</p> : null}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export const HERO_IMAGE = new URL("./assets/9f8eba41-8ffd-406d-8f1d-2d5deafd7d57.jpg", import.meta.url).href;
export const STUDIO_IMAGE = new URL("./assets/IMG_4708.jpg", import.meta.url).href;
export const FABRIC_IMAGE = new URL("./assets/18d18020-7262-4b64-b4b0-ccd31a6c35ed.jpg", import.meta.url).href;
export const FITTING_IMAGE = new URL("./assets/1a0e3a85-e263-4c75-b484-54e3d51c5d8c.jpg", import.meta.url).href;

export const HERO_SLIDES = [
  {
    image: HERO_IMAGE,
    eyebrow: "CUSTOM BLAZER SPECIALISTS",
    title: "Bespoke & Made-to-Measure Clothing",
    text: "Precision-cut blazers, suits, and formalwear made with carefully selected fabric and a measured personal fit.",
    alt: "Tailored jackets and suits displayed on hangers inside the Moin Tailors shop.",
  },
  {
    image: new URL("./assets/c981fcce-bef3-4c5e-8ee7-bb1c4dbc775f.jpg", import.meta.url).href,
    eyebrow: "WEDDING & EVENT TAILORING",
    title: "Dress for the moment with quiet confidence",
    text: "From reception blazers to formal suits, every detail is shaped around your occasion, posture, and comfort.",
    alt: "Three tailored blazers hanging inside a wooden wardrobe display.",
  },
  {
    image: new URL("./assets/bd8c6b3a-7a73-45f4-80b1-b531c813f7f8.jpg", import.meta.url).href,
    eyebrow: "FABRIC, FIT & FINISH",
    title: "Choose the cloth, refine the shape",
    text: "Explore fabric, lining, lapel, button, pocket, and finishing details with guidance from our tailoring team.",
    alt: "Tailored blazers displayed on illuminated shelving in the shop.",
  },
  {
    image: FITTING_IMAGE,
    eyebrow: "HOME OR OUTLET SERVICE",
    title: "Book your measurement, then we tailor",
    text: "Visit one of our outlets or arrange a measurement conversation for your next blazer, suit, shirt, or pant.",
    alt: "Detailed tailored garment image from Moin Tailors.",
  },
];

export const COLLECTIONS = [
  {
    title: "Classic Heritage",
    subtitle: "Single-Breasted Perfection",
    className: "col-span-2 row-span-2 relative group overflow-hidden bg-surface-variant min-h-[400px]",
    image: new URL("./assets/c981fcce-bef3-4c5e-8ee7-bb1c4dbc775f.jpg", import.meta.url).href,
    overlay: "bg-gradient-to-t from-primary/80 to-transparent",
    titleClassName: "font-headline-md text-headline-md text-on-primary mb-2",
    subtitleClassName: "font-label-sm text-label-sm text-on-primary/70 uppercase tracking-widest",
    contentClassName: "absolute bottom-6 left-6 right-6",
    imageClassName: "absolute inset-0 h-full w-full object-cover smooth-transition group-hover:scale-105",
    imagePosition: "center center",
    loading: "lazy",
    alt: "Three tailored blazers hanging inside a wooden wardrobe display.",
  },
  {
    title: "Double-Breasted",
    className: "col-span-1 row-span-1 relative group overflow-hidden bg-surface-variant aspect-square",
    image: new URL("./assets/bd8c6b3a-7a73-45f4-80b1-b531c813f7f8.jpg", import.meta.url).href,
    overlay: "bg-black/30 group-hover:bg-black/10",
    titleClassName: "font-body-lg text-body-lg text-on-primary font-medium",
    contentClassName: "absolute bottom-4 left-4",
    imageClassName: "absolute inset-0 h-full w-full object-cover smooth-transition group-hover:scale-105",
    imagePosition: "center center",
    loading: "lazy",
    alt: "Tailored blazers displayed on illuminated shelving in the shop.",
  },
  {
    title: "Wedding & Event",
    className: "col-span-1 row-span-1 relative group overflow-hidden bg-surface-variant aspect-square",
    image: new URL("./assets/fdb497c5-438a-4a26-b677-d15db56cdf25.jpg", import.meta.url).href,
    overlay: "bg-black/30 group-hover:bg-black/10",
    titleClassName: "font-body-lg text-body-lg text-on-primary font-medium",
    contentClassName: "absolute bottom-4 left-4",
    imageClassName: "absolute inset-0 h-full w-full object-cover smooth-transition group-hover:scale-105",
    imagePosition: "center center",
    loading: "lazy",
    alt: "Colorful folded fabrics and tailoring materials arranged in the shop.",
  },
  {
    title: "Corporate Command",
    className: "col-span-2 md:col-span-1 row-span-1 relative group overflow-hidden bg-surface-variant aspect-[2/1] md:aspect-square",
    image: new URL("./assets/468f1bd7-88ac-4bec-a328-1ce28242bd88.jpg", import.meta.url).href,
    overlay: "bg-black/30 group-hover:bg-black/10",
    titleClassName: "font-body-lg text-body-lg text-on-primary font-medium",
    contentClassName: "absolute bottom-4 left-4",
    imageClassName: "absolute inset-0 h-full w-full object-cover smooth-transition group-hover:scale-105",
    imagePosition: "center center",
    loading: "lazy",
    alt: "Tailored jackets and blazers hanging neatly inside a wooden wardrobe display.",
  },
  {
    title: "Fabric Library",
    className: "col-span-2 md:col-span-1 row-span-1 relative group overflow-hidden bg-surface-variant aspect-[2/1] md:aspect-square",
    image: new URL("./assets/18d18020-7262-4b64-b4b0-ccd31a6c35ed.jpg", import.meta.url).href,
    overlay: "bg-black/30 group-hover:bg-black/10",
    titleClassName: "font-body-lg text-body-lg text-on-primary font-medium",
    contentClassName: "absolute bottom-4 left-4",
    imageClassName: "absolute inset-0 h-full w-full object-cover smooth-transition group-hover:scale-105",
    imagePosition: "center center",
    loading: "lazy",
    alt: "Premium tailoring fabric and garment details from the Moin Tailors collection.",
  },
];

export const SERVICES = [
  {
    icon: "home",
    title: "Home Measurement",
    text: "A master tailor can visit your home or office with fabric options, take measurements, and plan the first trial.",
  },
  {
    icon: "storefront",
    title: "Visit Our Outlet",
    text: "Walk in for consultation, fabric selection, measurements, fittings, alterations, and final delivery support.",
  },
  {
    icon: "video_call",
    title: "Virtual Consultation",
    text: "Share references and body measurements over phone or video before confirming fabric, cut, and delivery timeline.",
  },
  {
    icon: "local_shipping",
    title: "Delivery Support",
    text: "Once fit and finishing are approved, your garments can be prepared for pickup or coordinated delivery.",
  },
];

export const GARMENTS = [
  "Blazer",
  "Suit",
  "Waistcoat",
  "Formal Shirt",
  "Dress Pant",
  "Sherwani",
  "Wedding Outfit",
  "Alteration",
];

export const PRICE_GUIDE = [
  { item: "Blazer", note: "Fabric, lining, buttons, and construction decide final price." },
  { item: "Two-piece suit", note: "Best for office, reception, events, and formal wear." },
  { item: "Shirt and pant", note: "Available for regular, slim, and custom comfort fits." },
  { item: "Own fabric orders", note: "Accepted after fabric inspection and design confirmation." },
];

export const OUTLETS = [
  {
    name: "Moin Tailors Outlet 1",
    area: "Main tailoring outlet",
    mapUrl: "https://maps.app.goo.gl/8aPDUrQf6HxxWNMU6",
  },
  {
    name: "Moin Tailors Outlet 2",
    area: "Second tailoring outlet",
    mapUrl: "https://maps.app.goo.gl/NWPA7zuPsCtxqT6w5",
  },
];

export const TESTIMONIALS = [
  {
    quote: "The blazer fit was clean from shoulder to sleeve, and the final trial made the shape feel personal.",
    name: "Wedding Client",
  },
  {
    quote: "Good fabric guidance and careful finishing. The team understood what I needed for office wear.",
    name: "Corporate Client",
  },
  {
    quote: "They helped match color, lining, and button style without making the process confusing.",
    name: "Event Client",
  },
];

export const FAQS = [
  {
    question: "Do you take measurements at home or office?",
    answer: "Yes. Home or office service can be arranged depending on schedule, location, and order requirements.",
  },
  {
    question: "Can I bring my own fabric?",
    answer: "Yes. Own fabric orders are accepted after checking the fabric type, quantity, and suitability for the requested garment.",
  },
  {
    question: "How many trials are needed?",
    answer: "Most custom garments need at least one trial. Complex wedding, suit, or blazer orders may need more for the best fit.",
  },
  {
    question: "Do you make wedding and event outfits?",
    answer: "Yes. Moin Tailors works on wedding blazers, suits, sherwani-inspired formal looks, and event outfits.",
  },
  {
    question: "Do you provide alterations?",
    answer: "Yes. Alteration support is available for fit correction, length adjustment, sleeve work, waist shaping, and finishing updates.",
  },
];

export const JOURNAL = [
  {
    title: "How to choose blazer fabric in Bangladesh weather",
    text: "Prioritize breathable blends, structure, and lining weight so the garment holds shape without feeling heavy.",
  },
  {
    title: "What to prepare before your measurement appointment",
    text: "Bring reference photos, your preferred fit, shoe height, and the occasion date so the tailor can plan accurately.",
  },
  {
    title: "Why trial fittings matter",
    text: "Trials let the tailor refine shoulder balance, waist suppression, sleeve pitch, trouser fall, and comfort.",
  },
];

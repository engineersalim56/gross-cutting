export type BaseDictionary = {
  meta: { title: string; description: string };
  nav: { services: string; areas: string; work: string; about: string; contact: string; quote: string };
  hero: { eyebrow: string; title: string; body: string; primary: string; secondary: string; points: string[] };
  services: {
    title: string;
    intro: string;
    items: { name: string; body: string; suitable: string; excludes: string }[];
  };
  recurring: { title: string; body: string; bullets: string[] };
  how: { title: string; steps: { title: string; body: string }[] };
  work: { title: string; body: string; alt: string };
  areas: { title: string; body: string; outside: string };
  faq: { title: string; items: { q: string; a: string }[] };
  quote: {
    title: string;
    body: string;
    name: string;
    contact: string;
    postcode: string;
    service: string;
    serviceOptions: string[];
    size: string;
    frequency: string;
    frequencyOptions: string[];
    message: string;
    consent: string;
    submit: string;
    sending: string;
    success: string;
    error: string;
    invalid: string;
    unavailable: string;
    whyContact: string;
    honeypot: string;
  };
  footer: { tagline: string; contact: string; hours: string; privacy: string; rights: string };
  whatsappCta: string;
  whatsappMessage: string;
  langSwitch: string;
};

export type PageCopy = {
  menu: string;
  breadcrumbHome: string;
  navExtra: { faq: string; home: string };
  cta: { title: string; body: string; button: string };
  servicesPage: {
    title: string;
    intro: string;
    included: { title: string; items: string[] };
    excluded: { title: string; items: string[] };
    recurring: { title: string; body: string };
    pricing: { title: string; body: string };
  };
  workPage: { title: string; intro: string };
  areasPage: { title: string; intro: string };
  faqPage: { title: string; intro: string };
  quotePage: { title: string; intro: string };
};

export type Dictionary = BaseDictionary & PageCopy;

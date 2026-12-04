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

type Choice = { label: string; options: string[] };

export type MoreCopy = {
  navMore: { plans: string };
  aboutPage: {
    title: string;
    intro: string;
    storyTitle: string;
    story: string[];
    valuesTitle: string;
    values: { title: string; body: string }[];
    processTitle: string;
    process: { title: string; body: string }[];
    forTitle: string;
    forItems: string[];
  };
  plansPage: {
    title: string;
    intro: string;
    tiersTitle: string;
    tiers: { name: string; tag: string; best: string; includes: string[] }[];
    includesLabel: string;
    guideTitle: string;
    guideIntro: string;
    guideRows: { lawn: string; freq: string }[];
    guideNote: string;
    builderTitle: string;
    builderIntro: string;
    builder: {
      property: Choice;
      size: Choice;
      condition: Choice;
      frequency: Choice;
      extras: Choice;
      area: string;
      areaPlaceholder: string;
      summaryTitle: string;
      summaryLead: string;
      rescueNote: string;
      customNote: string;
      priceNote: string;
      whatsapp: string;
      toForm: string;
      labels: { property: string; size: string; condition: string; frequency: string; extras: string; area: string; none: string };
    };
    notesTitle: string;
    notes: string[];
  };
  contactPage: {
    title: string;
    intro: string;
    methodsTitle: string;
    whatsapp: string;
    phone: string;
    email: string;
    areaTitle: string;
    areaBody: string;
    formTitle: string;
    formIntro: string;
    nextTitle: string;
    next: string[];
    notConfigured: string;
  };
};

export type Dictionary = BaseDictionary & PageCopy & MoreCopy;

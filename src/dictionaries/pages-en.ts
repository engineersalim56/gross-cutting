import type { PageCopy } from "./types";

export const pagesEn: PageCopy = {
  menu: "Menu",
  breadcrumbHome: "Home",
  navExtra: { faq: "FAQ", home: "Home" },
  cta: {
    title: "Ready for a tidy lawn?",
    body: "Send your location and a few photos. We will reply with a quotation for your property.",
    button: "Request a quote",
  },
  servicesPage: {
    title: "Services in Klang Valley",
    intro: "Choose the service that fits your property. We confirm the scope and price with you before any work starts.",
    included: {
      title: "What is usually included",
      items: ["Cutting to an agreed height", "Trimming along edges, paths and walls", "A quick tidy-up of the cut area", "Scope confirmed in writing before work starts"],
    },
    excluded: {
      title: "What is usually not included",
      items: ["Tree work beyond the scope agreed in your quote", "Herbicide spraying, unless agreed in writing", "Heavy waste removal or skip hire", "Specialist cleaning, unless agreed in writing"],
    },
    recurring: {
      title: "Recurring maintenance",
      body: "Choose a weekly, fortnightly or monthly schedule. We agree the visit day, frequency and price before the first visit, so there are no surprises.",
    },
    pricing: {
      title: "How pricing works",
      body: "We do not publish fixed prices because every site is different. Send your location and photos (or a short video on WhatsApp) and we will reply with a quotation for your property.",
    },
  },
  workPage: {
    title: "Projects",
    intro: "Real jobs by our team in the Klang Valley: estate roadsides, hedges, slopes and open grass. Photos of our own jobs are shown as taken.",
  },
  areasPage: {
    title: "Service areas",
    intro: "We currently serve these areas in the Klang Valley. If your property is outside this list, message us and we will tell you whether we can help.",
  },
  faqPage: {
    title: "Frequently asked questions",
    intro: "Answers to the questions we hear most often. For anything else, message us on WhatsApp or send a quote request.",
  },
  quotePage: {
    title: "Request a quotation",
    intro: "Send your location and a few details, and we will reply to confirm the scope and price. Fields marked with * are required.",
  },
};

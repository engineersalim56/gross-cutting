// Real before-and-after photos supplied by the business. Captions and alt text
// describe only what is visible. Add `area` once the location is confirmed.
// Files are named for search (descriptive, hyphenated) and are 1080 x 1080.
export type JobPhoto = { src: string; alt: { en: string; ms: string }; width?: number; height?: number };
export type Job = {
  id: string;
  title: { en: string; ms: string };
  body: { en: string; ms: string };
  before: JobPhoto;
  after: JobPhoto;
  area?: string;
};

export const JOB_PHOTO_SIZE = 1080;
const dir = "/images/jobs/";

export const jobs: Job[] = [
  {
    id: "backyard-clearing",
    title: { en: "Overgrown backyard grass cutting and clearing", ms: "Potong rumput dan bersihkan halaman belakang yang semak" },
    body: {
      en: "Before: dense weeds, vines and tall grass filled the yard. After: everything cut back, leaving the water meter and drain edge clear to reach.",
      ms: "Sebelum: semak, pokok menjalar dan rumput tinggi memenuhi halaman. Selepas: semuanya dipotong, meter air dan tepi longkang kini mudah dicapai.",
    },
    before: {
      src: `${dir}overgrown-backyard-before-grass-cutting-malaysia.webp`,
      alt: {
        en: "Overgrown backyard with dense weeds, vines and banana plants before grass cutting in Malaysia",
        ms: "Halaman belakang semak dengan rumput liar, pokok menjalar dan pokok pisang sebelum dipotong di Malaysia",
      },
    },
    after: {
      src: `${dir}backyard-after-grass-cutting-and-clearing-malaysia-tidy.webp`,
      alt: {
        en: "Same backyard after grass cutting, with the weeds cut back and the water meter and drain edge visible",
        ms: "Halaman belakang yang sama selepas potong rumput, semak dipotong dan meter air serta tepi longkang kelihatan",
      },
    },
  },
  {
    id: "side-yard-driveway",
    title: { en: "Side yard weed and grass clearing beside a driveway", ms: "Pembersihan rumput liar di sisi halaman dan laluan kereta" },
    body: {
      en: "Before: tall weeds and flowering plants along a concrete driveway. After: cut down to a short, even finish.",
      ms: "Sebelum: rumput liar tinggi dan tumbuhan berbunga di tepi laluan simen. Selepas: dipotong rendah dan sekata.",
    },
    before: {
      src: `${dir}overgrown-side-yard-before-grass-clearing-malaysia.webp`,
      alt: {
        en: "Side yard beside a concrete driveway covered in tall weeds and small white flowers before grass clearing",
        ms: "Sisi halaman di tepi laluan simen ditumbuhi rumput liar tinggi dan bunga kecil putih sebelum dibersihkan",
      },
    },
    after: {
      src: `${dir}side-yard-driveway-after-grass-clearing-malaysia-tidy.webp`,
      alt: {
        en: "Same side yard after grass clearing, with the weeds cut short beside the concrete driveway",
        ms: "Sisi halaman yang sama selepas dibersihkan, rumput liar dipotong rendah di tepi laluan simen",
      },
    },
  },
  {
    id: "roadside-lawn",
    title: { en: "Roadside lawn grass cutting at a house entrance", ms: "Potong rumput tepi jalan di pintu masuk rumah" },
    body: {
      en: "Before: long grass beside a house entrance and village road. After: cut short for a tidier approach to the property.",
      ms: "Sebelum: rumput panjang di tepi pintu masuk rumah dan jalan kampung. Selepas: dipotong rendah untuk laluan yang lebih kemas.",
    },
    before: {
      src: `${dir}overgrown-roadside-lawn-before-grass-cutting-malaysia.webp`,
      alt: {
        en: "Long grass beside a village road and house entrance before grass cutting",
        ms: "Rumput panjang di tepi jalan kampung dan pintu masuk rumah sebelum dipotong",
      },
    },
    after: {
      src: `${dir}roadside-lawn-after-grass-cutting-malaysia-tidy.webp`,
      alt: {
        en: "Same roadside lawn after grass cutting, with the grass cut short and the road edge visible",
        ms: "Halaman tepi jalan yang sama selepas potong rumput, rumput dipotong rendah dan tepi jalan kelihatan",
      },
    },
  },
];

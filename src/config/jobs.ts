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
  {
    id: "lawn-by-steps",
    title: { en: "Overgrown lawn grass cutting beside concrete steps", ms: "Potong rumput halaman yang semak di tepi tangga simen" },
    body: {
      en: "Before: tall grass covered the lawn beside concrete steps. After: the grass is cut back to the soil.",
      ms: "Sebelum: rumput tinggi memenuhi halaman di tepi tangga simen. Selepas: rumput dipotong hingga ke tanah.",
    },
    before: {
      src: `${dir}lawn-by-steps-before-grass-cutting-malaysia.webp`,
      width: 1200,
      height: 900,
      alt: {
        en: "Tall green grass on a lawn beside concrete steps before grass cutting, with a trimmer lying on the grass",
        ms: "Rumput hijau tinggi di halaman tepi tangga simen sebelum dipotong, dengan mesin pemotong terletak di atas rumput",
      },
    },
    after: {
      src: `${dir}lawn-by-steps-after-grass-cutting-malaysia.webp`,
      width: 1200,
      height: 900,
      alt: {
        en: "Lawn beside concrete steps after grass cutting, with the grass cut back to bare soil and the plants along the wall visible",
        ms: "Halaman di tepi tangga simen selepas potong rumput, rumput dipotong hingga ke tanah dan pokok di tepi dinding kelihatan",
      },
    },
  },
  {
    id: "house-side-yard",
    title: { en: "Overgrown side yard clearing beside a house", ms: "Pembersihan sisi halaman rumah yang semak" },
    body: {
      en: "Before: dense weeds, shrubs and vines filled the yard beside a yellow house. After: the yard is cleared and the cuttings are bagged.",
      ms: "Sebelum: rumput liar, semak dan pokok menjalar memenuhi halaman di tepi rumah kuning. Selepas: halaman dibersihkan dan sisa potongan dimasukkan ke dalam beg.",
    },
    before: {
      src: `${dir}overgrown-house-side-yard-before-clearing-malaysia.webp`,
      width: 1200,
      height: 900,
      alt: {
        en: "Side yard beside a yellow house packed with weeds, shrubs and vines before clearing",
        ms: "Sisi halaman di tepi rumah kuning penuh dengan rumput liar, semak dan pokok menjalar sebelum dibersihkan",
      },
    },
    after: {
      src: `${dir}house-side-yard-after-clearing-malaysia.webp`,
      width: 1200,
      height: 900,
      alt: {
        en: "Side yard beside a yellow house after clearing, with bare ground, tree stumps and black bags of cuttings",
        ms: "Sisi halaman di tepi rumah kuning selepas dibersihkan, dengan tanah terbuka, tunggul pokok dan beg hitam berisi sisa potongan",
      },
    },
  },
  {
    id: "vacant-lot",
    title: { en: "Overgrown vacant lot clearing beside a metal fence", ms: "Pembersihan tapak kosong yang semak di tepi pagar logam" },
    body: {
      en: "Before: thick weeds and shrubs grew along a metal fence. After: the lot is cleared and the cut material is spread on the ground.",
      ms: "Sebelum: rumput liar dan semak tebal tumbuh di tepi pagar logam. Selepas: tapak dibersihkan dan sisa potongan terhampar di atas tanah.",
    },
    before: {
      src: `${dir}overgrown-vacant-lot-before-clearing-malaysia.webp`,
      width: 1200,
      height: 900,
      alt: {
        en: "Thick weeds and shrubs growing along a corrugated metal fence before clearing",
        ms: "Rumput liar dan semak tebal tumbuh di tepi pagar logam beralun sebelum dibersihkan",
      },
    },
    after: {
      src: `${dir}vacant-lot-after-clearing-malaysia.webp`,
      width: 1200,
      height: 900,
      alt: {
        en: "Vacant lot beside a corrugated metal fence after clearing, with the ground open and cut material on the surface",
        ms: "Tapak kosong di tepi pagar logam beralun selepas dibersihkan, tanah terbuka dan sisa potongan di permukaan",
      },
    },
  },
  {
    id: "compound-clearing",
    title: { en: "Weed and grass clearing in a building compound", ms: "Pembersihan rumput liar dan rumput di kawasan bangunan" },
    body: {
      en: "Before: a worker cuts through weeds and long grass beside white pillars. After: the area is cleared back to the soil.",
      ms: "Sebelum: seorang pekerja memotong rumput liar dan rumput panjang di tepi tiang putih. Selepas: kawasan dibersihkan hingga ke tanah.",
    },
    before: {
      src: `${dir}compound-weeds-during-clearing-malaysia.webp`,
      width: 1200,
      height: 900,
      alt: {
        en: "Worker with a brush cutter clearing weeds and long grass beside white pillars and a fence",
        ms: "Pekerja dengan mesin pemotong rumput membersihkan rumput liar dan rumput panjang di tepi tiang putih dan pagar",
      },
    },
    after: {
      src: `${dir}compound-after-clearing-malaysia.webp`,
      width: 1200,
      height: 900,
      alt: {
        en: "Compound beside white pillars and a fence after clearing, with the weeds cut back to the soil",
        ms: "Kawasan di tepi tiang putih dan pagar selepas dibersihkan, rumput liar dipotong hingga ke tanah",
      },
    },
  },
  {
    id: "front-yard-lawn",
    title: { en: "Tall grass cutting in a front yard", ms: "Potong rumput tinggi di halaman depan" },
    body: {
      en: "Before: tall grass filled the front yard while a worker cut a path through it. After: the lawn is cut short and even.",
      ms: "Sebelum: rumput tinggi memenuhi halaman depan ketika seorang pekerja memotong satu laluan. Selepas: halaman dipotong rendah dan sekata.",
    },
    before: {
      src: `${dir}tall-grass-front-yard-before-grass-cutting-malaysia.webp`,
      width: 1200,
      height: 900,
      alt: {
        en: "Front yard with tall grass and a worker cutting a path with a brush cutter beside a white wall",
        ms: "Halaman depan dengan rumput tinggi dan seorang pekerja memotong laluan dengan mesin pemotong di tepi dinding putih",
      },
    },
    after: {
      src: `${dir}front-yard-lawn-after-grass-cutting-malaysia.webp`,
      width: 1200,
      height: 900,
      alt: {
        en: "Front yard lawn beside a white wall and black fence after grass cutting, cut short and even",
        ms: "Halaman depan di tepi dinding putih dan pagar hitam selepas potong rumput, dipotong rendah dan sekata",
      },
    },
  },
  {
    id: "lawn-beside-wall",
    title: { en: "Overgrown lawn grass cutting beside a wall", ms: "Potong rumput halaman yang semak di tepi dinding" },
    body: {
      en: "Before: tall grass grew thick beside a stone wall and tree. After: the lawn is cut short and the drain edge is visible.",
      ms: "Sebelum: rumput tinggi tumbuh lebat di tepi dinding batu dan pokok. Selepas: halaman dipotong rendah dan tepi longkang kelihatan.",
    },
    before: {
      src: `${dir}overgrown-lawn-beside-wall-before-grass-cutting-malaysia.webp`,
      width: 1200,
      height: 900,
      alt: {
        en: "Tall thick grass growing beside a stone wall and a tree trunk before grass cutting",
        ms: "Rumput tinggi dan lebat tumbuh di tepi dinding batu dan batang pokok sebelum dipotong",
      },
    },
    after: {
      src: `${dir}lawn-beside-drain-after-grass-cutting-malaysia.webp`,
      width: 1200,
      height: 900,
      alt: {
        en: "Lawn beside a drain and wall after grass cutting, cut short with the drain edge clear",
        ms: "Halaman di tepi longkang dan dinding selepas potong rumput, dipotong rendah dengan tepi longkang bersih",
      },
    },
  },
  {
    id: "weedy-patch",
    title: { en: "Weed clearing on a patch beside a wall", ms: "Pembersihan rumput liar di petak tepi dinding" },
    body: {
      en: "Before: a dense mat of small weeds covered the ground beside a wall. After: the patch is cleared back to the soil.",
      ms: "Sebelum: rumput liar kecil yang padat menutupi tanah di tepi dinding. Selepas: petak dibersihkan hingga ke tanah.",
    },
    before: {
      src: `${dir}weedy-patch-beside-wall-before-weed-clearing-malaysia.webp`,
      width: 1200,
      height: 900,
      alt: {
        en: "Ground beside a wall covered in a dense mat of small weeds before clearing",
        ms: "Tanah di tepi dinding ditutupi rumput liar kecil yang padat sebelum dibersihkan",
      },
    },
    after: {
      src: `${dir}patch-beside-wall-after-weed-clearing-malaysia.webp`,
      width: 1200,
      height: 900,
      alt: {
        en: "Patch beside a wall after weed clearing, with the ground cleared to the soil and a drain edge on the right",
        ms: "Petak di tepi dinding selepas pembersihan rumput liar, tanah dibersihkan hingga ke tanah dan tepi longkang di sebelah kanan",
      },
    },
  },
  {
    id: "grass-strip-fence",
    title: { en: "Tall grass strip cutting along a fence", ms: "Potong jalur rumput tinggi di tepi pagar" },
    body: {
      en: "Before: a long strip of tall grass ran along a wall while a worker cut it. After: the strip is cut short.",
      ms: "Sebelum: jalur rumput tinggi di tepi dinding sambil seorang pekerja memotongnya. Selepas: jalur dipotong rendah.",
    },
    before: {
      src: `${dir}tall-grass-along-fence-before-grass-cutting-malaysia.webp`,
      width: 1200,
      height: 900,
      alt: {
        en: "Strip of tall grass along a white wall with a worker cutting it with a brush cutter",
        ms: "Jalur rumput tinggi di tepi dinding putih dengan seorang pekerja memotongnya menggunakan mesin pemotong",
      },
    },
    after: {
      src: `${dir}grass-strip-along-fence-after-grass-cutting-malaysia.webp`,
      width: 1200,
      height: 900,
      alt: {
        en: "Grass strip along a wall and fence after cutting, cut short with the cuttings left on the ground",
        ms: "Jalur rumput di tepi dinding dan pagar selepas dipotong, dipotong rendah dengan sisa potongan di atas tanah",
      },
    },
  },
  {
    id: "lawn-by-pavement",
    title: { en: "Tall grass cutting beside a pavement", ms: "Potong rumput tinggi di tepi laluan pejalan kaki" },
    body: {
      en: "Before: tall grass grew in a block beside a concrete pavement. After: the lawn is cut short and the soil shows through.",
      ms: "Sebelum: rumput tinggi tumbuh dalam satu petak di tepi laluan simen. Selepas: halaman dipotong rendah dan tanah kelihatan.",
    },
    before: {
      src: `${dir}tall-grass-by-pavement-before-grass-cutting-malaysia.webp`,
      width: 1200,
      height: 900,
      alt: {
        en: "Block of tall green grass beside a concrete pavement before grass cutting",
        ms: "Petak rumput hijau tinggi di tepi laluan simen sebelum dipotong",
      },
    },
    after: {
      src: `${dir}lawn-by-fence-after-grass-cutting-malaysia.webp`,
      width: 1200,
      height: 900,
      alt: {
        en: "Lawn beside a fence and concrete path after grass cutting, cut short with patches of soil visible",
        ms: "Halaman di tepi pagar dan laluan simen selepas potong rumput, dipotong rendah dengan tompok tanah kelihatan",
      },
    },
  },
];

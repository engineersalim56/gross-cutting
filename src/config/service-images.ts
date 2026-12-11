// One real job photo per service card, in the same order as `services.items` in the
// dictionaries. Each photo is only shown where it is a reasonable example of the
// service; the card text, not the photo, defines what the service includes.
const work = (n: string) => `/images/work/work-${n}.jpg`;
const job = (name: string) => `/images/jobs/${name}.webp`;

const place = (name: string) => `/images/places/${name}-example.webp`;

/** Two slides per service for the page-header slideshow, in the same order as `services.items`.
 *  Every slide is chosen to show the kind of place or work the service is about. Real job photos
 *  are used where we have a fitting one; otherwise an "Example image" (illustrated, labelled on the
 *  page). There is no pond photo yet, so the pond service shows real waterside grass jobs. */
export const serviceSlides: string[][] = [
  [job("mowing-and-brush-cutting-beside-fence-malaysia"), place("home-front-lawn-mowing")], // Lawn mowing and edging
  [work("07"), job("tall-grass-along-fence-before-grass-cutting-malaysia")], // Overgrown grass clearing
  [job("side-yard-driveway-after-grass-clearing-malaysia-tidy"), place("warehouse-office-grounds")], // Recurring maintenance
  [job("side-yard-with-grass-piles-after-cutting-malaysia"), place("hospital-grounds-after")], // Outdoor area cleaning
  [job("roadside-lawn-after-grass-cutting-malaysia-tidy"), place("home-yard-after")], // Home garden and compound
  [work("01"), work("09")], // Plant, hedge and shrub trimming
  [job("leaf-blowing-after-grass-cutting-home-compound-malaysia"), place("kids-playground-park")], // Leaf blowing and cleaning
  [job("side-path-after-grass-cutting-malaysia"), place("school-grounds-aerial")], // Leaf gathering and collection
  [job("lawn-beside-drain-after-grass-cutting-malaysia"), work("10")], // Fish pond and fish farm area upkeep (waterside grass jobs)
  [work("04"), place("playground-and-field-aerial")], // Streets, paths and housing estate areas
  [place("roadside-drain-verge"), work("05")], // Drain, ditch and canal-side clearing
  [place("shop-front-tree-trimming"), place("roadside-drain-verge")], // Roadside, riverside and shop-front areas
  [place("tree-trimming-by-fence"), place("shop-front-tree-trimming")], // Tree cutting (example images: no real tree photo yet)
];

/** First slide of each service: used by the home and services-list cards. */
export const serviceImages = serviceSlides.map((s) => s[0]);

/** Example (illustrated) images shown as small thumbnails under a service, by service index.
 *  They are labelled "Example image" on the page and are not our own jobs. */
export const serviceExamples: Record<number, string[]> = {
  0: ["home-front-lawn-mowing-example", "playground-and-field-aerial-example"],
  2: ["school-grounds-aerial-example", "warehouse-office-grounds-example"],
  3: ["shop-front-tree-trimming-example", "hospital-grounds-after-example"],
  4: ["home-front-lawn-mowing-example", "home-yard-after-example"],
  5: ["tree-trimming-by-fence-example"],
  6: ["kids-playground-park-example", "hospital-grounds-after-example"],
  9: ["playground-and-field-aerial-example", "school-grounds-aerial-example"],
  10: ["roadside-drain-verge-example"],
  11: ["shop-front-tree-trimming-example", "roadside-drain-verge-example"],
  12: ["tree-trimming-by-fence-example", "shop-front-tree-trimming-example"],
};

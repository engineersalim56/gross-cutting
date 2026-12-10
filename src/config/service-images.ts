// One real job photo per service card, in the same order as `services.items` in the
// dictionaries. Each photo is only shown where it is a reasonable example of the
// service; the card text, not the photo, defines what the service includes.
const work = (n: string) => `/images/work/work-${n}.jpg`;
const job = (name: string) => `/images/jobs/${name}.webp`;

export const serviceImages = [
  job("mowing-and-brush-cutting-beside-fence-malaysia"), // Lawn mowing and edging
  work("07"), // Overgrown grass clearing
  job("front-yard-lawn-after-grass-cutting-malaysia"), // Recurring maintenance
  job("side-yard-with-grass-piles-after-cutting-malaysia"), // Outdoor area cleaning
  job("lawn-by-steps-after-grass-cutting-malaysia"), // Home garden and compound grass cutting
  work("01"), // Plant, hedge and shrub trimming
  job("leaf-blowing-after-grass-cutting-home-compound-malaysia"), // Leaf blowing and leaf cleaning
  job("side-path-after-grass-cutting-malaysia"), // Leaf gathering and collection
  job("lawn-beside-drain-after-grass-cutting-malaysia"), // Fish pond and fish farm area upkeep
  work("04"), // Streets, paths and housing estate areas
  work("06"), // Drain, ditch and canal-side clearing
  job("vacant-lot-after-clearing-malaysia"), // Roadside, riverside and shop-front areas
  "/images/places/tree-trimming-by-fence-example.webp", // Tree cutting: EXAMPLE image (no real tree-cutting photo yet); replace when supplied
];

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

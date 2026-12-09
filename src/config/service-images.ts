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
  work("09"), // Tree cutting and tree trimming (no tree-cutting photo yet; replace when supplied)
];

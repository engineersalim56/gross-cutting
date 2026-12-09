// Real job photos supplied by the business. Descriptions say only what is visible
// in each photo; add area or date here once confirmed.
export type Project = {
  /** Set for items added in the admin ("db-12"); hard-coded items use `image` as their key. */
  id?: string;
  /** Photo, or the cover of a video ("" when a video has no cover). */
  image: string;
  /** Present when this item is a video added in the admin. */
  video?: { src: string; poster?: string };
  title: { en: string; ms: string };
  body: { en: string; ms: string };
  /** Area in the Klang Valley, e.g. "Shah Alam". Optional, hidden until set. */
  area?: string;
  kind: "hedge" | "slope" | "roadside" | "field";
};

const img = (n: number) => `/images/work/work-${String(n).padStart(2, "0")}.jpg`;

export const projects: Project[] = [
  {
    image: "/images/jobs/mowing-and-brush-cutting-beside-fence-malaysia.webp", kind: "field",
    title: { en: "Mowing and brush cutting beside a fence", ms: "Memotong rumput dengan mesin tolak dan mesin sisir di tepi pagar" },
    body: { en: "Two workers cutting a lawn beside a metal fence, one with a push mower and one with a brush cutter.", ms: "Dua pekerja memotong rumput di tepi pagar logam, seorang dengan mesin tolak dan seorang dengan mesin pemotong sisir." },
  },
  {
    image: "/images/jobs/leaf-blowing-after-grass-cutting-home-compound-malaysia.webp", kind: "field",
    title: { en: "Leaf blowing after cutting a home compound", ms: "Tiup daun selepas memotong rumput kawasan rumah" },
    body: { en: "A worker with a backpack blower clearing cut grass off a lawn beside a house, with the mower and brush cutter set down nearby.", ms: "Seorang pekerja dengan mesin tiup galas membersihkan rumput yang dipotong di halaman tepi rumah, mesin pemotong diletakkan berdekatan." },
  },
  {
    image: "/images/jobs/side-path-after-grass-cutting-malaysia.webp", kind: "field",
    title: { en: "Side path after grass cutting", ms: "Laluan tepi selepas potong rumput" },
    body: { en: "A narrow side path beside a fence and kerb, with the grass cut short.", ms: "Laluan sempit di tepi pagar dan batu tepi, rumput dipotong rendah." },
  },
  {
    image: "/images/jobs/side-yard-with-grass-piles-after-cutting-malaysia.webp", kind: "field",
    title: { en: "Side yard with cut grass piled for removal", ms: "Sisi halaman dengan rumput dipotong ditimbun untuk dibuang" },
    body: { en: "A side yard beside a white wall after cutting, with piles of cut grass on the cleared ground.", ms: "Sisi halaman di tepi dinding putih selepas dipotong, dengan timbunan rumput di atas tanah yang telah dibersihkan." },
  },
  {
    image: img(10), kind: "slope",
    title: { en: "Slope and embankment cutting", ms: "Potong rumput cerun dan tebing" },
    body: { en: "Two workers cutting grass across a large green embankment with brush cutters.", ms: "Dua pekerja memotong rumput di tebing hijau yang luas menggunakan mesin pemotong." },
  },
  {
    image: img(8), kind: "slope",
    title: { en: "Grass cutting beside a hedge line", ms: "Potong rumput di tepi barisan pagar" },
    body: { en: "Brush cutters used on a grassy slope next to a trimmed hedge.", ms: "Mesin pemotong digunakan di cerun berumput bersebelahan pagar yang dipangkas." },
  },
  {
    image: img(9), kind: "hedge",
    title: { en: "Shaped hedge at an estate entrance", ms: "Pagar berbentuk di pintu masuk kawasan" },
    body: { en: "Neat shrub shaping and trimming around an entrance sign.", ms: "Pembentukan dan pemangkasan pokok renek yang kemas di sekeliling papan tanda pintu masuk." },
  },
  {
    image: img(1), kind: "hedge",
    title: { en: "Hedge trimming at a building entrance", ms: "Pemangkasan pagar di pintu masuk bangunan" },
    body: { en: "Hedge trimmed beside the driveway and entrance of a building.", ms: "Pagar dipangkas di tepi jalan masuk dan pintu masuk bangunan." },
  },
  {
    image: img(4), kind: "roadside",
    title: { en: "Roadside hedge and kerb edge", ms: "Pagar tepi jalan dan bucu kerb" },
    body: { en: "Hedge cut straight along a car park road, with safety cone in place.", ms: "Pagar dipotong lurus di tepi jalan tempat letak kereta, dengan kon keselamatan diletakkan." },
  },
  {
    image: img(5), kind: "roadside",
    title: { en: "Tree-lined street hedge", ms: "Pagar jalan berpokok" },
    body: { en: "Trimming a hedge along a shaded street beside a drain.", ms: "Memangkas pagar di sepanjang jalan teduh bersebelahan longkang." },
  },
  {
    image: img(6), kind: "roadside",
    title: { en: "Flowering hedge along the road", ms: "Pagar berbunga di tepi jalan" },
    body: { en: "Careful trimming of a flowering hedge next to the road edge.", ms: "Pemangkasan teliti pagar berbunga di tepi jalan." },
  },
  {
    image: img(7), kind: "field",
    title: { en: "Overgrown grass trimming", ms: "Memangkas rumput panjang" },
    body: { en: "Long grass trimmed on open land beside a site boundary.", ms: "Rumput panjang dipangkas di tanah lapang bersebelahan sempadan tapak." },
  },
];

export const kindLabels = {
  en: { hedge: "Hedges and shrubs", slope: "Slopes and embankments", roadside: "Roadsides and streets", field: "Open grass and fields" },
  ms: { hedge: "Pagar dan pokok renek", slope: "Cerun dan tebing", roadside: "Tepi jalan dan jalan raya", field: "Rumput terbuka dan padang" },
} as const;

// Types of property we cut and clean, shown as photo cards. This is a list of
// property types, not towns (towns are in `site.areas`).
// The pictures are EXAMPLE images (illustrations), not jobs we have done, and the
// site labels them as such. Scope and price for any property are agreed in the quote.
const img = (name: string) => `/images/places/${name}.webp`;

export type PlaceCard = {
  image: string;
  /** Service page slug this kind of place links to (internal linking). */
  service: string;
  title: { en: string; ms: string };
  body: { en: string; ms: string };
  alt: { en: string; ms: string };
};

export const placeCards: PlaceCard[] = [
  {
    image: img("home-front-lawn-mowing-example"),
    service: "home-garden-grass-cutting",
    title: { en: "Homes: front, side and back", ms: "Rumah: hadapan, sisi dan belakang" },
    body: {
      en: "Front lawns, side paths and back gardens cut, edged and tidied, so the whole house looks cared for.",
      ms: "Padang depan, laluan sisi dan taman belakang dipotong, dikemas tepi dan dibersihkan supaya seluruh rumah kelihatan terjaga.",
    },
    alt: { en: "Example: a worker mowing a front lawn while another trims the edge beside a house", ms: "Contoh: pekerja memotong padang rumput depan rumah manakala seorang lagi memangkas tepi" },
  },
  {
    image: img("shop-front-tree-trimming-example"),
    service: "roadside-riverside-shopfront-grass-cutting",
    title: { en: "Shops and shop fronts", ms: "Kedai dan hadapan kedai" },
    body: {
      en: "Front, side and back lanes of shop lots kept neat, with overhanging branches trimmed and cuttings cleared.",
      ms: "Hadapan, sisi dan lorong belakang kedai dikemas, dahan yang menjuntai dipangkas dan sisa dibersihkan.",
    },
    alt: { en: "Example: a crew trimming trees and clearing cuttings in front of a row of shops", ms: "Contoh: pasukan memangkas pokok dan membersihkan sisa di hadapan deretan kedai" },
  },
  {
    image: img("warehouse-office-grounds-example"),
    service: "lawn-mowing-edging",
    title: { en: "Offices, companies and warehouses", ms: "Pejabat, syarikat dan gudang" },
    body: {
      en: "Small and large grounds around offices, factories and warehouses, cut on a regular schedule.",
      ms: "Kawasan kecil dan besar di sekitar pejabat, kilang dan gudang, dipotong mengikut jadual tetap.",
    },
    alt: { en: "Example: a ride-on mower and a blower crew working on the lawns of an industrial building", ms: "Contoh: mesin potong tunggang dan pekerja meniup di padang bangunan industri" },
  },
  {
    image: img("school-grounds-aerial-example"),
    service: "recurring-grass-maintenance",
    title: { en: "Schools and kindergartens", ms: "Sekolah dan tadika" },
    body: {
      en: "School fields, paths and borders cut and cleared, planned around school hours and safety.",
      ms: "Padang, laluan dan tepi sekolah dipotong dan dibersihkan, dirancang mengikut waktu sekolah dan keselamatan.",
    },
    alt: { en: "Example: workers mowing, trimming and blowing the lawns and paths of a school", ms: "Contoh: pekerja memotong, memangkas dan meniup padang serta laluan sebuah sekolah" },
  },
  {
    image: img("hospital-grounds-after-example"),
    service: "recurring-grass-maintenance",
    title: { en: "Hospitals and clinics", ms: "Hospital dan klinik" },
    body: {
      en: "Entrances, paths and landscaped areas kept tidy and clear, with work agreed around patients and traffic.",
      ms: "Pintu masuk, laluan dan kawasan landskap dikemas dan dibersihkan, kerja dipersetujui mengikut keadaan pesakit dan lalu lintas.",
    },
    alt: { en: "Example: a worker with a blower and another with a mower at a hospital entrance", ms: "Contoh: seorang pekerja dengan mesin tiup dan seorang lagi dengan mesin potong di pintu masuk hospital" },
  },
  {
    image: img("kids-playground-park-example"),
    service: "lawn-mowing-edging",
    title: { en: "Kids' playgrounds and parks", ms: "Taman permainan kanak-kanak dan taman" },
    body: {
      en: "Grass around play areas cut short and swept of leaves and cuttings, so children play on clean ground.",
      ms: "Rumput di sekeliling kawasan permainan dipotong rendah dan daun serta sisa dibersihkan, supaya kanak-kanak bermain di kawasan bersih.",
    },
    alt: { en: "Example: a worker blowing leaves beside a children's playground while another mows", ms: "Contoh: pekerja meniup daun di tepi taman permainan kanak-kanak manakala seorang lagi memotong rumput" },
  },
  {
    image: img("sports-field-mowing-example"),
    service: "lawn-mowing-edging",
    title: { en: "Sports fields and game grounds", ms: "Padang sukan dan gelanggang permainan" },
    body: {
      en: "Playing fields of any type cut evenly and edged along the lines and fences.",
      ms: "Padang permainan pelbagai jenis dipotong sekata dan dikemas tepi di sepanjang garisan dan pagar.",
    },
    alt: { en: "Example: a ride-on mower and a brush cutter working on a marked sports field", ms: "Contoh: mesin potong tunggang dan mesin sisir bekerja di padang sukan bergaris" },
  },
  {
    image: img("tree-trimming-by-fence-example"),
    service: "tree-cutting-trimming",
    title: { en: "Tree cutting and trimming", ms: "Potong dan pangkas pokok" },
    body: {
      en: "Branches and shrubs cut back along fences, driveways and streets, with the cuttings cleared away. Tree size and access are confirmed in your quote.",
      ms: "Dahan dan pokok renek dipotong di sepanjang pagar, laluan masuk dan jalan, dengan sisa dibersihkan. Saiz pokok dan akses disahkan dalam sebut harga.",
    },
    alt: { en: "Example: a crew trimming a tree and hedge beside a fence and clearing the cuttings", ms: "Contoh: pasukan memangkas pokok dan pagar di tepi pagar dan membersihkan sisa" },
  },
  {
    image: img("roadside-drain-verge-example"),
    service: "drain-ditch-canal-clearing",
    title: { en: "Roadsides, drains and vacant land", ms: "Tepi jalan, longkang dan tanah kosong" },
    body: {
      en: "Overgrown verges, drain edges and vacant lots cut back and raked clear. Work near traffic is agreed after we see the site.",
      ms: "Bahu jalan, tepi longkang dan tanah kosong yang semak dipotong dan digaru bersih. Kerja berhampiran lalu lintas dipersetujui selepas kami melihat tapak.",
    },
    alt: { en: "Example: three workers cutting and raking an overgrown roadside verge beside a drain", ms: "Contoh: tiga pekerja memotong dan menggaru bahu jalan yang semak di tepi longkang" },
  },
];

export const placesCopy = {
  en: {
    title: "Places we cut and clean",
    intro: "Homes, shops, offices, schools, hospitals, playgrounds and sports fields: front, side and back. Tell us what you have and we quote for the real scope.",
    note: "Not listed? Message us and we will tell you whether we can help.",
    example: "Example image",
    exampleNote: "Pictures on this page are examples of each type of property, not jobs we have done.",
  },
  ms: {
    title: "Tempat yang kami potong dan bersihkan",
    intro: "Rumah, kedai, pejabat, sekolah, hospital, taman permainan dan padang sukan: hadapan, sisi dan belakang. Beritahu kami apa yang anda ada dan kami sebut harga mengikut skop sebenar.",
    note: "Tiada dalam senarai? Mesej kami dan kami akan beritahu sama ada kami boleh membantu.",
    example: "Imej contoh",
    exampleNote: "Gambar di halaman ini ialah contoh setiap jenis hartanah, bukan kerja yang telah kami lakukan.",
  },
} as const;

// Illustrated before-and-after examples (not our jobs; labelled as examples).
export type ExamplePair = {
  id: string;
  before: string;
  after: string;
  title: { en: string; ms: string };
  alt: { en: string; ms: string };
};

export const examplePairs: ExamplePair[] = [
  {
    id: "home",
    before: img("home-yard-before-example"),
    after: img("home-yard-after-example"),
    title: { en: "Overgrown home yard", ms: "Halaman rumah yang semak" },
    alt: { en: "Example of a home yard with overgrown grass and shrubs, then cut and tidy", ms: "Contoh halaman rumah dengan rumput dan semak tinggi, kemudian dipotong dan kemas" },
  },
  {
    id: "field",
    before: img("sports-field-before-example"),
    after: img("sports-field-after-example"),
    title: { en: "Neglected sports field", ms: "Padang sukan terbiar" },
    alt: { en: "Example of a neglected sports field with long weeds, then mown and lined", ms: "Contoh padang sukan terbiar dengan lalang panjang, kemudian dipotong dan bergaris" },
  },
  {
    id: "hospital",
    before: img("hospital-grounds-before-example"),
    after: img("hospital-grounds-after-example"),
    title: { en: "Hospital grounds", ms: "Kawasan hospital" },
    alt: { en: "Example of hospital grounds with weeds on the paths, then cleared and tidy", ms: "Contoh kawasan hospital dengan lalang di laluan, kemudian dibersihkan dan kemas" },
  },
];

export const exampleCopy = {
  en: { title: "What a clean-up looks like", intro: "Drag the handle to compare. These are example images showing the kind of result we aim for, not our own before-and-after jobs (those are on the Projects page).", before: "Before", after: "After", handle: "Drag to compare before and after" },
  ms: { title: "Rupa selepas dibersihkan", intro: "Seret pemegang untuk membandingkan. Ini imej contoh yang menunjukkan hasil yang kami sasarkan, bukan kerja sebelum dan selepas kami sendiri (kerja kami ada di halaman Projek).", before: "Sebelum", after: "Selepas", handle: "Seret untuk bandingkan sebelum dan selepas" },
} as const;

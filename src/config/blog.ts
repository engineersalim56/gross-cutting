// Blog posts (/[lang]/blog/[slug]). Each post has the same slug in both languages so the
// Malay and English versions link to each other (hreflang). Posts open with a short direct
// answer, so search engines and AI answer tools can quote it, then explain in sections.
// No prices are published: every job is quoted from photos and the real scope.

export type BlogSection = { h2: string; paras: string[]; bullets?: string[] };
export type BlogCopy = {
  title: string;
  seoTitle: string;
  seoDescription: string;
  /** Answer-first summary shown at the top and used as the meta fallback. */
  answer: string;
  sections: BlogSection[];
  faqs: { q: string; a: string }[];
};
export type BlogPost = {
  slug: string;
  /** ISO date, first published. */
  date: string;
  updated?: string;
  image: string;
  imageAlt: { en: string; ms: string };
  /** Service page slugs linked at the end of the post. */
  services: string[];
  en: BlogCopy;
  ms: BlogCopy;
};

const J = "/images/jobs/";

export const blogPosts: BlogPost[] = [
  {
    slug: "how-often-cut-grass-malaysia",
    date: "2027-01-01",
    image: `${J}front-yard-lawn-after-grass-cutting-malaysia.webp`,
    imageAlt: { en: "A front yard lawn in Malaysia after grass cutting", ms: "Halaman depan rumah di Malaysia selepas potong rumput" },
    services: ["recurring-grass-maintenance", "lawn-mowing-edging", "home-garden-grass-cutting"],
    en: {
      title: "How often should you cut grass in Malaysia?",
      seoTitle: "How Often to Cut Grass in Malaysia | Lawn Care Guide",
      seoDescription: "In Malaysia most home lawns need cutting every one to two weeks in the rainy months and every two to four weeks in drier spells. Here is how to choose.",
      answer: "In Malaysia, most home lawns need cutting every one to two weeks during the rainy months and every two to four weeks in drier spells. Grass grows all year in our heat and rain, so a fixed schedule keeps the lawn neat and stops it turning into overgrown grass that costs more to clear.",
      sections: [
        {
          h2: "Why grass grows so fast here",
          paras: [
            "Klang Valley has warm weather and heavy rain for much of the year. Cow grass and carpet grass, the two most common lawn types on Malaysian homes, keep growing in those conditions. After a few wet weeks, a lawn that looked tidy can reach ankle height.",
            "Long grass also hides rubbish, holds water and gives mosquitoes a place to breed, so keeping it short is about more than looks.",
          ],
        },
        {
          h2: "Which schedule suits which property",
          paras: ["Use the size of the lawn and how tidy you want it to choose a routine."],
          bullets: [
            "Weekly: front lawns that must always look neat, shop fronts and show houses.",
            "Every two weeks: most terrace and semi-detached homes in the rainy season.",
            "Monthly: large compounds, back lots and places where a slightly longer look is fine.",
            "One-time clearing: vacant lots or lawns that have been left for months.",
          ],
        },
        {
          h2: "Signs your lawn is overdue",
          paras: [
            "The grass bends over instead of standing up, edges spill onto paths and drains, or you can no longer see the ground between the blades. At that point a normal cut takes longer and the clippings need collecting.",
            "If rain delays a visit, we tell you and move it to the next dry day.",
          ],
        },
      ],
      faqs: [
        { q: "Is it bad to cut grass too often?", a: "Cutting very short every few days can stress the grass. Keeping a steady height once every one to two weeks is healthier for most Malaysian lawns." },
        { q: "Should I cut grass in the rain?", a: "No. Wet grass tears instead of cutting cleanly and can clog the machine. Cutting is best done once the ground has dried a little." },
        { q: "Can I change the schedule later?", a: "Yes. Many customers start every two weeks in the rainy season and move to monthly when growth slows." },
      ],
    },
    ms: {
      title: "Berapa kerap perlu potong rumput di Malaysia?",
      seoTitle: "Berapa Kerap Potong Rumput di Malaysia | Panduan Laman",
      seoDescription: "Di Malaysia kebanyakan laman rumah perlu dipotong setiap satu hingga dua minggu pada musim hujan dan dua hingga empat minggu pada musim kering.",
      answer: "Di Malaysia, kebanyakan laman rumah perlu dipotong setiap satu hingga dua minggu pada musim hujan dan setiap dua hingga empat minggu pada musim yang lebih kering. Rumput tumbuh sepanjang tahun dalam cuaca panas dan hujan, jadi jadual tetap memastikan laman kemas dan tidak menjadi semak yang lebih mahal untuk dibersihkan.",
      sections: [
        {
          h2: "Kenapa rumput cepat tumbuh di sini",
          paras: [
            "Klang Valley panas dan kerap hujan hampir sepanjang tahun. Rumput cow grass dan rumput karpet, dua jenis yang paling biasa di rumah Malaysia, terus tumbuh dalam keadaan ini. Selepas beberapa minggu hujan, laman yang tadinya kemas boleh mencecah paras buku lali.",
            "Rumput panjang juga menyembunyikan sampah, menakung air dan menjadi tempat nyamuk membiak, jadi memotongnya bukan hanya soal rupa.",
          ],
        },
        {
          h2: "Jadual yang sesuai untuk setiap jenis hartanah",
          paras: ["Pilih rutin ikut saiz laman dan tahap kekemasan yang anda mahu."],
          bullets: [
            "Setiap minggu: laman depan yang mesti sentiasa kemas, hadapan kedai dan rumah contoh.",
            "Setiap dua minggu: kebanyakan rumah teres dan berkembar pada musim hujan.",
            "Setiap bulan: kawasan rumah yang luas, lot belakang dan tempat yang boleh nampak sedikit panjang.",
            "Pembersihan sekali: tanah kosong atau laman yang dibiarkan berbulan-bulan.",
          ],
        },
        {
          h2: "Tanda laman anda sudah lewat dipotong",
          paras: [
            "Rumput mula melentur, tepi rumput melimpah ke laluan dan longkang, atau tanah tidak lagi kelihatan di celah rumput. Pada tahap ini potongan biasa mengambil masa lebih lama dan sisa rumput perlu dikutip.",
            "Jika hujan menangguhkan lawatan, kami maklumkan dan pindahkan ke hari kering berikutnya.",
          ],
        },
      ],
      faqs: [
        { q: "Adakah tidak elok potong rumput terlalu kerap?", a: "Memotong terlalu pendek setiap beberapa hari boleh menjejaskan rumput. Mengekalkan ketinggian yang sama setiap satu hingga dua minggu lebih sihat untuk kebanyakan laman di Malaysia." },
        { q: "Boleh potong rumput semasa hujan?", a: "Tidak. Rumput basah terkoyak, bukan terpotong dengan kemas, dan boleh menyumbat mesin. Lebih baik dipotong selepas tanah sedikit kering." },
        { q: "Boleh tukar jadual kemudian?", a: "Boleh. Ramai pelanggan mula dengan setiap dua minggu pada musim hujan dan tukar ke bulanan apabila rumput lambat tumbuh." },
      ],
    },
  },
  {
    slug: "grass-cutting-cost-factors",
    date: "2027-01-01",
    image: `${J}backyard-after-grass-cutting-and-clearing-malaysia-tidy.webp`,
    imageAlt: { en: "A backyard after grass cutting and clearing", ms: "Halaman belakang selepas potong rumput dan dibersihkan" },
    services: ["lawn-mowing-edging", "overgrown-grass-clearing", "recurring-grass-maintenance"],
    en: {
      title: "What decides the price of grass cutting in Klang Valley?",
      seoTitle: "Grass Cutting Price in Klang Valley: What Affects It",
      seoDescription: "The price of grass cutting depends on area size, grass height, access, rubbish removal and how often you book. See what to send for an accurate free quote.",
      answer: "The price of grass cutting in Klang Valley depends mainly on five things: the size of the area, how long the grass is, how easy the site is to reach, whether clippings and rubbish must be taken away, and whether you book once or on a schedule. Sending a few photos and your location is the fastest way to get an accurate quote.",
      sections: [
        {
          h2: "The five things that change the quote",
          paras: ["Two lawns of the same size can cost different amounts. These are the reasons."],
          bullets: [
            "Area size: a terrace front lawn is quick, a bungalow compound or vacant lot takes longer.",
            "Grass height: overgrown grass and lalang need a brush cutter and more time than a routine cut.",
            "Access: slopes, narrow side lanes, drains and locked gates slow the work down.",
            "Clearing away: bagging clippings or removing rubbish and cut branches adds time and transport.",
            "Frequency: regular visits keep the grass short, so each visit is quicker than a one-time clearing.",
          ],
        },
        {
          h2: "Why a fixed price list can mislead",
          paras: [
            "A price per house type looks simple, but the real job often differs from the photo in your head. We would rather look at your photos first and give one clear number for your site than surprise you on the day.",
            "Quotations are free, and nothing is booked until you approve the price.",
          ],
        },
        {
          h2: "What to send for an accurate quote",
          paras: ["Send these on WhatsApp or through the quote form:"],
          bullets: [
            "Your area or postcode, for example Petaling Jaya 47400.",
            "Two to four photos of the grass, taken from different corners.",
            "Anything that needs special care, like a pond, plants to keep or rubbish to remove.",
            "Whether you want a one-time cut or a regular schedule.",
          ],
        },
      ],
      faqs: [
        { q: "Is the quotation free?", a: "Yes. We quote from your photos and location at no charge, and you decide afterwards." },
        { q: "Is regular grass cutting cheaper per visit?", a: "Usually yes, because the grass never gets long, so each visit takes less time than clearing an overgrown lawn." },
        { q: "Do you charge extra for taking clippings away?", a: "It depends on the job. We confirm in the quote whether collection or removal is included, before you approve." },
      ],
    },
    ms: {
      title: "Apa yang menentukan harga potong rumput di Klang Valley?",
      seoTitle: "Harga Potong Rumput di Klang Valley: Faktor Utama",
      seoDescription: "Harga potong rumput bergantung pada saiz kawasan, ketinggian rumput, akses, kutipan sisa dan kekerapan. Lihat apa yang perlu dihantar untuk sebut harga percuma.",
      answer: "Harga potong rumput di Klang Valley bergantung terutamanya pada lima perkara: saiz kawasan, ketinggian rumput, kemudahan sampai ke tapak, sama ada sisa rumput dan sampah perlu dibuang, dan sama ada anda tempah sekali atau ikut jadual. Cara paling cepat untuk sebut harga yang tepat ialah hantar beberapa gambar dan lokasi anda.",
      sections: [
        {
          h2: "Lima perkara yang mengubah sebut harga",
          paras: ["Dua laman yang sama saiz boleh berbeza harga. Inilah sebabnya."],
          bullets: [
            "Saiz kawasan: laman depan rumah teres cepat siap, kawasan banglo atau tanah lot ambil masa lebih lama.",
            "Ketinggian rumput: rumput semak dan lalang perlu mesin rumput galas dan lebih masa daripada potongan biasa.",
            "Akses: cerun, lorong sisi yang sempit, longkang dan pagar berkunci melambatkan kerja.",
            "Pembersihan: mengutip sisa rumput atau membuang sampah dan dahan menambah masa dan pengangkutan.",
            "Kekerapan: lawatan berkala memastikan rumput pendek, jadi setiap lawatan lebih cepat daripada pembersihan sekali.",
          ],
        },
        {
          h2: "Kenapa senarai harga tetap boleh mengelirukan",
          paras: [
            "Harga ikut jenis rumah nampak mudah, tetapi kerja sebenar selalunya lain daripada yang dibayangkan. Kami lebih suka lihat gambar anda dahulu dan beri satu harga yang jelas untuk tapak anda, daripada mengejutkan anda pada hari kerja.",
            "Sebut harga adalah percuma, dan tiada tempahan dibuat sehingga anda bersetuju dengan harga.",
          ],
        },
        {
          h2: "Apa yang perlu dihantar untuk sebut harga yang tepat",
          paras: ["Hantar perkara ini melalui WhatsApp atau borang sebut harga:"],
          bullets: [
            "Kawasan atau poskod anda, contohnya Petaling Jaya 47400.",
            "Dua hingga empat gambar rumput dari sudut yang berbeza.",
            "Apa-apa yang perlu dijaga, seperti kolam, pokok yang mahu disimpan atau sampah yang perlu dibuang.",
            "Sama ada anda mahu potong sekali atau jadual berkala.",
          ],
        },
      ],
      faqs: [
        { q: "Adakah sebut harga percuma?", a: "Ya. Kami beri sebut harga berdasarkan gambar dan lokasi anda tanpa caj, dan anda buat keputusan selepas itu." },
        { q: "Adakah potong rumput berkala lebih murah setiap lawatan?", a: "Biasanya ya, kerana rumput tidak sempat panjang, jadi setiap lawatan lebih singkat daripada membersihkan laman yang semak." },
        { q: "Adakah caj tambahan untuk buang sisa rumput?", a: "Bergantung pada kerja. Kami sahkan dalam sebut harga sama ada kutipan atau pembuangan termasuk, sebelum anda bersetuju." },
      ],
    },
  },
  {
    slug: "clearing-overgrown-grass-vacant-lot",
    date: "2027-01-01",
    image: `${J}vacant-lot-after-clearing-malaysia.webp`,
    imageAlt: { en: "A vacant lot in Malaysia after overgrown grass was cleared", ms: "Tanah kosong di Malaysia selepas rumput semak dibersihkan" },
    services: ["overgrown-grass-clearing", "outdoor-area-cleaning", "drain-ditch-canal-clearing"],
    en: {
      title: "How to clear overgrown grass on a vacant lot or back yard",
      seoTitle: "Overgrown Grass Clearing on a Vacant Lot | Klang Valley",
      seoDescription: "Clearing overgrown grass and lalang takes a brush cutter, a safety check for hidden rubbish and a plan for the cuttings. Here is how it is done in Klang Valley.",
      answer: "To clear overgrown grass or lalang on a vacant lot or back yard, the area is first checked for hidden rubbish, stones and drains, then cut down with a brush cutter in stages, and the cuttings are raked up and removed or left to dry, as agreed. After clearing, a regular cut every two to four weeks stops it growing back wild.",
      sections: [
        {
          h2: "Step by step",
          paras: ["This is how a typical clearing goes."],
          bullets: [
            "Walk the site to find rubbish, glass, stones, drain covers and anything to keep.",
            "Cut the tall grass in stages with a brush cutter, from the edges inwards.",
            "Cut again lower for an even finish once the first layer is down.",
            "Rake up the cuttings and bag them or pile them, as agreed in the quote.",
            "Clear grass from drain edges and fences so water can flow.",
          ],
        },
        {
          h2: "Safety on overgrown land",
          paras: [
            "Tall grass can hide snakes, wasp nests, broken glass and open drains. That is one reason clearing is quoted after seeing photos, and why we check the site before the machines start.",
            "If the lot is next to a road or a neighbour's house, stones thrown by the cutter are a risk, so those edges are cut more slowly.",
          ],
        },
        {
          h2: "Keeping it clear afterwards",
          paras: [
            "Once the land is cleared, the cheapest way to keep it that way is a regular cut. Most owners choose every two to four weeks, depending on the season and how tidy the lot needs to look.",
          ],
        },
      ],
      faqs: [
        { q: "How long does clearing an overgrown lot take?", a: "It depends on the size and how tall the grass is. We give a time estimate with the quote once we see photos." },
        { q: "Do you take the cut grass away?", a: "We can bag and remove it or leave it piled to dry. Which one is agreed in the quote." },
        { q: "Can you clear land with lalang?", a: "Yes. Lalang and tall wild grass are cut with a brush cutter, and the site is checked first for hidden rubbish." },
      ],
    },
    ms: {
      title: "Cara bersihkan rumput semak di tanah kosong atau halaman belakang",
      seoTitle: "Tebas Rumput Semak di Tanah Kosong | Klang Valley",
      seoDescription: "Membersihkan rumput semak dan lalang perlukan mesin rumput galas, semakan keselamatan dan cara urus sisa. Begini caranya di Klang Valley.",
      answer: "Untuk membersihkan rumput semak atau lalang di tanah kosong atau halaman belakang, kawasan diperiksa dahulu untuk sampah tersembunyi, batu dan longkang, kemudian ditebas dengan mesin rumput galas secara berperingkat, dan sisa rumput dikumpul lalu dibuang atau dibiarkan kering, ikut persetujuan. Selepas itu, potongan berkala setiap dua hingga empat minggu menghalang rumput kembali semak.",
      sections: [
        {
          h2: "Langkah demi langkah",
          paras: ["Beginilah kerja pembersihan biasa dijalankan."],
          bullets: [
            "Periksa tapak untuk sampah, kaca, batu, penutup longkang dan apa-apa yang mahu disimpan.",
            "Tebas rumput tinggi secara berperingkat dengan mesin rumput galas, dari tepi ke tengah.",
            "Potong sekali lagi dengan lebih rendah supaya rata selepas lapisan pertama tumbang.",
            "Kumpul sisa rumput dan bungkus atau longgokkan, ikut persetujuan dalam sebut harga.",
            "Bersihkan rumput di tepi longkang dan pagar supaya air boleh mengalir.",
          ],
        },
        {
          h2: "Keselamatan di tanah yang semak",
          paras: [
            "Rumput tinggi boleh menyembunyikan ular, sarang tebuan, kaca pecah dan longkang terbuka. Itulah salah satu sebab sebut harga dibuat selepas melihat gambar, dan kami memeriksa tapak sebelum mesin dihidupkan.",
            "Jika tanah bersebelahan jalan atau rumah jiran, batu yang tercampak dari mesin boleh berbahaya, jadi bahagian tepi dipotong dengan lebih perlahan.",
          ],
        },
        {
          h2: "Kekal bersih selepas itu",
          paras: [
            "Selepas tanah dibersihkan, cara paling jimat untuk mengekalkannya ialah potongan berkala. Kebanyakan pemilik memilih setiap dua hingga empat minggu, bergantung pada musim dan tahap kekemasan yang diperlukan.",
          ],
        },
      ],
      faqs: [
        { q: "Berapa lama masa untuk bersihkan tanah yang semak?", a: "Bergantung pada saiz dan ketinggian rumput. Kami beri anggaran masa bersama sebut harga selepas melihat gambar." },
        { q: "Adakah rumput yang dipotong dibuang?", a: "Kami boleh bungkus dan buang, atau longgokkan untuk kering. Pilihan ini dipersetujui dalam sebut harga." },
        { q: "Boleh bersihkan tanah yang ada lalang?", a: "Boleh. Lalang dan rumput liar yang tinggi ditebas dengan mesin rumput galas, dan tapak diperiksa dahulu untuk sampah tersembunyi." },
      ],
    },
  },
];

export const blogSlugs = blogPosts.map((p) => p.slug);

export function getBlogPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}

export const blogCopy = {
  en: {
    title: "Grass cutting and garden care blog",
    intro: "Plain answers about grass cutting, lawn care and outdoor cleaning in Klang Valley, from the team that does the work.",
    crumb: "Blog",
    readMore: "Read the guide",
    published: "Published",
    updated: "Updated",
    author: "Malaysia Grass Cutting & Cleaning team",
    shortAnswer: "Short answer",
    faqTitle: "Questions people also ask",
    servicesTitle: "Services related to this guide",
    areasTitle: "We cut grass in",
    more: "More guides",
  },
  ms: {
    title: "Blog potong rumput dan penjagaan laman",
    intro: "Jawapan mudah tentang potong rumput, penjagaan laman dan pembersihan kawasan luar di Klang Valley, daripada pasukan yang buat kerjanya.",
    crumb: "Blog",
    readMore: "Baca panduan",
    published: "Diterbitkan",
    updated: "Dikemas kini",
    author: "Pasukan Malaysia Grass Cutting & Cleaning",
    shortAnswer: "Jawapan ringkas",
    faqTitle: "Soalan lain yang sering ditanya",
    servicesTitle: "Perkhidmatan berkaitan panduan ini",
    areasTitle: "Kami potong rumput di",
    more: "Panduan lain",
  },
} as const;

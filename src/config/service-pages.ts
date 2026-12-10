// Copy for the 13 dedicated service pages (/[lang]/services/[slug]).
//
// Rules for this file:
// - Every statement comes from what the business has confirmed on the Services page: what the
//   service is, who it suits, what is not included. No prices, no fixed times, no guarantees,
//   no equipment lists, no customer numbers.
// - Anything that depends on the job ("grass collection", "heavy waste", "work near traffic")
//   says it is confirmed in the quote, exactly as the Services page does.
// - `index` points at the matching entry in `services.items` of the dictionaries, which still
//   supplies the service name, "suitable for" and "exclusions" in each language.
// - Malay copy is written for review by a native speaker before wide promotion.

import type { Locale } from "@/config/site";

export type ServiceFaq = { q: string; a: string };

export type ServiceCopy = {
  seoTitle: string;
  seoDescription: string;
  /** Direct answer: what the service is and who it suits. Shown in the page header. */
  lead: string;
  includes: string[];
  quoteFactors: string[];
  faqs: ServiceFaq[];
};

export type ServicePage = {
  slug: string;
  /** Index into `services.items` in the dictionaries. */
  index: number;
  /** Slugs of the most closely related services, shown at the bottom of the page. */
  related: string[];
  en: ServiceCopy;
  ms: ServiceCopy;
};

export const servicePages: ServicePage[] = [
  {
    slug: "lawn-mowing-edging",
    index: 0,
    related: ["home-garden-grass-cutting", "recurring-grass-maintenance", "leaf-blowing-cleaning"],
    en: {
      seoTitle: "Lawn Mowing & Edging in Klang Valley | Malaysia Grass Cutting",
      seoDescription: "Regular lawn mowing with edges trimmed along paths and walls for homes and compounds in Petaling Jaya, Shah Alam, Puchong and Subang Jaya. Send photos for a quote.",
      lead: "Lawn mowing and edging is the regular cutting of a residential lawn or compound, with the edges trimmed neatly along paths and walls. It suits homeowners and landlords who want a tidy lawn without arranging every cut themselves.",
      includes: [
        "Cutting the lawn or compound grass",
        "Trimming edges neatly along paths and walls",
        "Tidying the cut area so the property looks finished",
        "A one-time visit or a repeating schedule, agreed in your quote",
      ],
      quoteFactors: [
        "The size of the lawn or compound",
        "How long the grass is when we see the photos",
        "Whether you want grass collection or bagging (confirmed in your quote)",
        "One-time visits or a weekly, fortnightly or monthly routine",
      ],
      faqs: [
        { q: "How often should a lawn be mowed?", a: "Most customers choose once a week, once every two weeks or once a month. Grass grows faster in the rainy season, so we suggest a schedule once we have seen your photos." },
        { q: "Is grass collection included in lawn mowing?", a: "It depends on the job. We confirm in your quotation whether collection or bagging is included, before you approve anything." },
        { q: "Can I book one mow instead of a regular plan?", a: "Yes. One-time jobs and recurring visits are both available. If the grass is already very long, overgrown grass clearing may be the better first step." },
      ],
    },
    ms: {
      seoTitle: "Potong Rumput & Kemas Tepi di Klang Valley | Malaysia Grass Cutting",
      seoDescription: "Potong rumput berkala dengan tepi dikemas di sepanjang laluan dan dinding untuk rumah di Petaling Jaya, Shah Alam, Puchong dan Subang Jaya. Hantar gambar untuk sebut harga.",
      lead: "Potong rumput dan kemas tepi ialah kerja memotong rumput laman atau kawasan rumah secara berkala, dengan tepi dikemas di sepanjang laluan dan dinding. Sesuai untuk pemilik rumah dan tuan tanah yang mahukan laman kemas tanpa perlu mengatur setiap lawatan.",
      includes: [
        "Memotong rumput laman atau kawasan rumah",
        "Mengemas tepi di sepanjang laluan dan dinding",
        "Mengemaskan kawasan selepas dipotong supaya hartanah kelihatan siap",
        "Lawatan sekali sahaja atau jadual berulang, dipersetujui dalam sebut harga",
      ],
      quoteFactors: [
        "Saiz laman atau kawasan rumah",
        "Ketinggian rumput berdasarkan gambar yang dihantar",
        "Sama ada anda mahu rumput dikutip atau dimasukkan ke dalam beg (disahkan dalam sebut harga)",
        "Lawatan sekali atau rutin mingguan, dua minggu sekali atau bulanan",
      ],
      faqs: [
        { q: "Berapa kerap laman perlu dipotong?", a: "Kebanyakan pelanggan memilih sekali seminggu, sekali setiap dua minggu atau sekali sebulan. Rumput tumbuh lebih cepat pada musim hujan, jadi kami cadangkan jadual selepas melihat gambar anda." },
        { q: "Adakah rumput dikutip dalam perkhidmatan potong rumput?", a: "Bergantung pada kerja. Kami sahkan dalam sebut harga sama ada pengutipan atau memasukkan rumput ke dalam beg termasuk, sebelum anda bersetuju." },
        { q: "Boleh saya tempah satu kali potong sahaja?", a: "Boleh. Kerja sekali sahaja dan lawatan berulang kedua-duanya ada. Jika rumput sudah sangat panjang, pembersihan rumput tinggi mungkin langkah pertama yang lebih sesuai." },
      ],
    },
  },
  {
    slug: "overgrown-grass-clearing",
    index: 1,
    related: ["recurring-grass-maintenance", "roadside-riverside-shopfront-grass-cutting", "drain-ditch-canal-clearing"],
    en: {
      seoTitle: "Overgrown Grass & Lalang Clearing | Klang Valley",
      seoDescription: "Clearing of long, neglected grass and lalang on vacant lots, side areas and under-maintained land in the Klang Valley. Send photos of the land to get a quote.",
      lead: "Overgrown grass clearing is the cutting back of long, neglected grass and lalang on vacant lots, side areas and under-maintained land. It is a separate service from regular mowing because the work depends on what is actually on the site.",
      includes: [
        "Cutting long grass and lalang on vacant lots and side areas",
        "Opening up neglected land so it is easy to see and reach again",
        "Tidying the area after cutting",
        "Moving to regular maintenance afterwards, if you want it",
      ],
      quoteFactors: [
        "The size of the plot",
        "How tall and dense the growth is",
        "Access to the site",
        "Any waste on the land (heavy waste removal is quoted separately)",
      ],
      faqs: [
        { q: "How is overgrown grass clearing different from regular cutting?", a: "Regular cutting keeps grass that is already maintained. Clearing deals with long, neglected growth, so we quote it based on your photos or what we see on site." },
        { q: "Can you clear lalang?", a: "Yes. Clearing long grass and lalang on vacant lots and neglected land is what this service is for. The exact scope is confirmed in your quote." },
        { q: "Is rubbish or tree removal included?", a: "Tree removal and heavy waste removal are not included unless stated in your quote. Tell us what is on the land when you send your photos." },
      ],
    },
    ms: {
      seoTitle: "Pembersihan Rumput Tinggi & Lalang | Klang Valley",
      seoDescription: "Pembersihan rumput dan lalang yang panjang dan terbiar di tanah kosong, kawasan tepi dan tanah kurang diselenggara di Klang Valley. Hantar gambar tanah untuk sebut harga.",
      lead: "Pembersihan rumput tinggi ialah kerja memotong rumput dan lalang yang panjang dan terbiar di tanah kosong, kawasan tepi dan tanah yang kurang diselenggara. Ia perkhidmatan berasingan daripada potong rumput biasa kerana kerja bergantung pada keadaan sebenar tapak.",
      includes: [
        "Memotong rumput dan lalang panjang di tanah kosong dan kawasan tepi",
        "Membuka tanah terbiar supaya mudah dilihat dan dituju semula",
        "Mengemaskan kawasan selepas dipotong",
        "Beralih kepada penyelenggaraan berkala selepas itu, jika anda mahu",
      ],
      quoteFactors: [
        "Saiz tanah",
        "Ketinggian dan kepadatan tumbesaran",
        "Akses ke tapak",
        "Sebarang sampah di atas tanah (pembuangan sampah berat disebut harga berasingan)",
      ],
      faqs: [
        { q: "Apakah beza pembersihan rumput tinggi dengan potong rumput biasa?", a: "Potong rumput biasa menjaga rumput yang sudah diselenggara. Pembersihan pula untuk tumbesaran panjang yang terbiar, jadi kami sebut harga berdasarkan gambar anda atau keadaan di tapak." },
        { q: "Boleh bersihkan lalang?", a: "Boleh. Membersihkan rumput panjang dan lalang di tanah kosong dan tanah terbiar ialah tujuan perkhidmatan ini. Skop sebenar disahkan dalam sebut harga." },
        { q: "Adakah pembuangan sampah atau pokok termasuk?", a: "Pemotongan pokok dan pembuangan sampah berat tidak termasuk kecuali dinyatakan dalam sebut harga. Beritahu kami apa yang ada di atas tanah semasa menghantar gambar." },
      ],
    },
  },
  {
    slug: "recurring-grass-maintenance",
    index: 2,
    related: ["lawn-mowing-edging", "street-housing-estate-grass-cutting", "roadside-riverside-shopfront-grass-cutting"],
    en: {
      seoTitle: "Recurring Grass Cutting: Weekly, Fortnightly, Monthly",
      seoDescription: "Scheduled weekly, fortnightly or monthly grass cutting for homes, offices, shop lots and estates in the Klang Valley. Frequency and price agreed before the first visit.",
      lead: "Recurring maintenance is a scheduled weekly, fortnightly or monthly visit so the grass never gets out of hand. Frequency and price are agreed before the first visit, which suits property managers, housing estates, offices, shop lots and homeowners who want a predictable routine.",
      includes: [
        "A fixed visit schedule: weekly, fortnightly or monthly",
        "Frequency and pricing agreed before the first visit",
        "Visits rescheduled when rain or wet grass makes good cutting impossible; we message you before changing a date",
        "A scope for each visit that is set out in your quote",
      ],
      quoteFactors: [
        "The size of the property or the areas to be maintained",
        "How often you want visits",
        "The current condition of the grass (very overgrown land may need a clearing visit first)",
        "Extras such as edging or leaf clean-up",
      ],
      faqs: [
        { q: "Which schedule should I choose?", a: "Most customers choose weekly, every two weeks or monthly. The right one depends on how fast your grass grows and how tidy you want it to stay. We can suggest one after seeing your photos, and our plans page can help you build a request." },
        { q: "What happens if it rains on a visit day?", a: "We reschedule visits when conditions are unsafe or the grass is too wet to cut properly. We will message you before changing a date." },
        { q: "Who is recurring maintenance for?", a: "It suits property managers, housing estates, offices, shop lots, parks, roadsides and homeowners who want a predictable routine instead of arranging each visit." },
      ],
    },
    ms: {
      seoTitle: "Potong Rumput Berkala: Mingguan, Dua Minggu, Bulanan",
      seoDescription: "Potong rumput berjadual setiap minggu, dua minggu atau bulan untuk rumah, pejabat, kedai dan taman perumahan di Klang Valley. Kekerapan dan harga dipersetujui sebelum lawatan pertama.",
      lead: "Penyelenggaraan berkala ialah lawatan berjadual setiap minggu, dua minggu atau bulan supaya rumput tidak menjadi semak. Kekerapan dan harga dipersetujui sebelum lawatan pertama; sesuai untuk pengurus hartanah, taman perumahan, pejabat, kedai dan pemilik rumah yang mahukan rutin yang boleh dijangka.",
      includes: [
        "Jadual lawatan tetap: mingguan, dua minggu sekali atau bulanan",
        "Kekerapan dan harga dipersetujui sebelum lawatan pertama",
        "Lawatan dijadual semula apabila hujan atau rumput basah menyukarkan kerja; kami akan mesej anda sebelum menukar tarikh",
        "Skop setiap lawatan yang dinyatakan dalam sebut harga",
      ],
      quoteFactors: [
        "Saiz hartanah atau kawasan yang diselenggara",
        "Kekerapan lawatan yang anda mahu",
        "Keadaan rumput sekarang (tanah yang sangat tinggi rumputnya mungkin perlukan lawatan pembersihan dahulu)",
        "Tambahan seperti kemas tepi atau pembersihan daun",
      ],
      faqs: [
        { q: "Jadual mana yang patut saya pilih?", a: "Kebanyakan pelanggan memilih mingguan, dua minggu sekali atau bulanan. Pilihan yang sesuai bergantung pada kelajuan rumput tumbuh dan tahap kekemasan yang anda mahu. Kami boleh mencadangkan satu selepas melihat gambar anda, dan halaman pelan kami boleh membantu anda membina permintaan." },
        { q: "Apa berlaku jika hujan pada hari lawatan?", a: "Kami menjadualkan semula lawatan apabila keadaan tidak selamat atau rumput terlalu basah untuk dipotong dengan baik. Kami akan mesej anda sebelum menukar tarikh." },
        { q: "Siapa yang sesuai dengan penyelenggaraan berkala?", a: "Sesuai untuk pengurus hartanah, taman perumahan, pejabat, kedai, taman, tepi jalan dan pemilik rumah yang mahukan rutin yang boleh dijangka tanpa perlu mengatur setiap lawatan." },
      ],
    },
  },
  {
    slug: "outdoor-area-cleaning",
    index: 3,
    related: ["leaf-blowing-cleaning", "leaf-gathering-collection", "roadside-riverside-shopfront-grass-cutting"],
    en: {
      seoTitle: "Outdoor Area Cleaning for Compounds & Shop Fronts",
      seoDescription: "Tidying and clearing of outdoor areas after grass cutting, so compounds, shop lots and commercial frontages in the Klang Valley look finished. Send photos for a quote.",
      lead: "Outdoor area cleaning is the tidying and clearing of an outdoor area after cutting, so the property looks finished. It is meant for compounds, shop lots and commercial frontages.",
      includes: [
        "Clearing cut grass and loose material from the area",
        "Tidying compounds and commercial frontages",
        "Combining the clean-up with grass cutting so one visit leaves the area finished",
      ],
      quoteFactors: [
        "The size of the outdoor area",
        "How much loose material there is to clear",
        "Whether the clean-up is combined with grass cutting",
      ],
      faqs: [
        { q: "Is outdoor area cleaning only done after grass cutting?", a: "It is mainly done with cutting so the property looks finished. Tell us what the area needs when you send photos and we will confirm the scope in your quote." },
        { q: "Do you offer specialist cleaning?", a: "Specialist cleaning is not included unless it is stated in your quote. If you need something specific, ask us before you request a quote." },
        { q: "Can shop owners book this service?", a: "Yes. Compounds, shop lots and commercial frontages are the areas this service is designed for." },
      ],
    },
    ms: {
      seoTitle: "Pembersihan Kawasan Luar untuk Kawasan Rumah & Kedai",
      seoDescription: "Mengemas dan membersihkan kawasan luar selepas potong rumput supaya kawasan rumah, kedai dan hadapan premis di Klang Valley kelihatan siap. Hantar gambar untuk sebut harga.",
      lead: "Pembersihan kawasan luar ialah kerja mengemas dan membersihkan kawasan luar selepas pemotongan supaya hartanah kelihatan siap. Ia untuk kawasan rumah, kedai dan hadapan premis perniagaan.",
      includes: [
        "Membersihkan rumput yang dipotong dan bahan longgar dari kawasan",
        "Mengemaskan kawasan rumah dan hadapan premis perniagaan",
        "Menggabungkan pembersihan dengan potong rumput supaya satu lawatan menyiapkan kawasan",
      ],
      quoteFactors: [
        "Saiz kawasan luar",
        "Jumlah bahan longgar yang perlu dibersihkan",
        "Sama ada pembersihan digabungkan dengan potong rumput",
      ],
      faqs: [
        { q: "Adakah pembersihan kawasan luar hanya dibuat selepas potong rumput?", a: "Ia kebanyakannya dibuat bersama pemotongan supaya hartanah kelihatan siap. Beritahu kami keperluan kawasan anda semasa menghantar gambar dan kami sahkan skop dalam sebut harga." },
        { q: "Adakah anda menawarkan pembersihan khusus?", a: "Pembersihan khusus tidak termasuk kecuali dinyatakan dalam sebut harga. Jika anda perlukan sesuatu yang khusus, tanya kami sebelum meminta sebut harga." },
        { q: "Boleh pemilik kedai menempah perkhidmatan ini?", a: "Boleh. Kawasan rumah, kedai dan hadapan premis perniagaan ialah kawasan yang perkhidmatan ini dirangka untuknya." },
      ],
    },
  },
  {
    slug: "home-garden-grass-cutting",
    index: 4,
    related: ["lawn-mowing-edging", "hedge-shrub-trimming", "leaf-gathering-collection"],
    en: {
      seoTitle: "Home Garden & Compound Grass Cutting | Klang Valley",
      seoDescription: "Grass cutting inside your home garden or compound: the lawn, around plants and along fences and paths. For homeowners and tenants in the Klang Valley. Get a quote.",
      lead: "Home garden and compound grass cutting covers the grass inside your own garden or compound: the lawn, around plants, and along fences and paths. It is for homeowners and tenants who want the garden kept neat.",
      includes: [
        "Cutting the lawn in your garden or compound",
        "Cutting the grass around plants",
        "Cutting along fences and paths",
        "Tidying the area when the work is done",
      ],
      quoteFactors: [
        "The size of the garden or compound",
        "How many plants, fences and paths the grass runs around",
        "How long the grass is in your photos",
        "Whether you want grass collection or bagging (confirmed in your quote)",
      ],
      faqs: [
        { q: "Can tenants book home garden grass cutting?", a: "Yes. Homeowners and tenants with a home garden or compound can both request a quote." },
        { q: "Will you cut around my plants and along the fence?", a: "Yes. Cutting around plants and along fences and paths is part of this service. Show us any areas you want handled carefully in your photos or message." },
        { q: "Is bagging of the grass included?", a: "Grass collection and bagging are confirmed in your quote, so you know before you approve whether they are included." },
      ],
    },
    ms: {
      seoTitle: "Potong Rumput Halaman & Kawasan Rumah | Klang Valley",
      seoDescription: "Potong rumput di dalam halaman atau kawasan rumah anda: laman, sekeliling tumbuhan dan di sepanjang pagar dan laluan. Untuk pemilik rumah dan penyewa di Klang Valley.",
      lead: "Potong rumput halaman dan kawasan rumah merangkumi rumput di dalam taman atau kawasan rumah anda sendiri: laman, sekeliling tumbuhan, dan di sepanjang pagar dan laluan. Sesuai untuk pemilik rumah dan penyewa yang mahu taman sentiasa kemas.",
      includes: [
        "Memotong rumput laman di taman atau kawasan rumah",
        "Memotong rumput di sekeliling tumbuhan",
        "Memotong rumput di sepanjang pagar dan laluan",
        "Mengemaskan kawasan apabila kerja selesai",
      ],
      quoteFactors: [
        "Saiz taman atau kawasan rumah",
        "Bilangan tumbuhan, pagar dan laluan yang dikelilingi rumput",
        "Ketinggian rumput dalam gambar anda",
        "Sama ada anda mahu rumput dikutip atau dimasukkan ke dalam beg (disahkan dalam sebut harga)",
      ],
      faqs: [
        { q: "Boleh penyewa menempah potong rumput halaman?", a: "Boleh. Pemilik rumah dan penyewa yang mempunyai taman atau kawasan rumah kedua-duanya boleh meminta sebut harga." },
        { q: "Adakah anda memotong sekeliling tumbuhan dan sepanjang pagar?", a: "Ya. Memotong sekeliling tumbuhan dan di sepanjang pagar dan laluan ialah sebahagian daripada perkhidmatan ini. Tunjukkan kawasan yang perlu dikendalikan dengan berhati-hati dalam gambar atau mesej anda." },
        { q: "Adakah rumput dimasukkan ke dalam beg?", a: "Pengutipan dan memasukkan rumput ke dalam beg disahkan dalam sebut harga, jadi anda tahu sebelum bersetuju sama ada ia termasuk." },
      ],
    },
  },
  {
    slug: "hedge-shrub-trimming",
    index: 5,
    related: ["tree-cutting-trimming", "home-garden-grass-cutting", "leaf-gathering-collection"],
    en: {
      seoTitle: "Hedge, Shrub & Plant Trimming | Klang Valley Gardens",
      seoDescription: "Trimming of garden plants, hedges and shrubs so gardens stay neat and paths stay clear. For homes, housing estates and commercial frontages in the Klang Valley.",
      lead: "Plant, hedge and shrub trimming keeps garden plants, hedges and shrubs neat and the paths around them clear. It suits home gardens, housing estates and commercial frontages. Cutting back trees is a separate service.",
      includes: [
        "Trimming garden plants, hedges and shrubs",
        "Keeping paths and walkways clear of growth",
        "Tidying the area after trimming",
      ],
      quoteFactors: [
        "How many hedges, shrubs and plants need trimming",
        "The length and height of hedges",
        "Whether it is done together with grass cutting",
      ],
      faqs: [
        { q: "Is tree cutting part of hedge and shrub trimming?", a: "No. Tree cutting is a separate service and is quoted on its own. See our tree cutting and trimming page." },
        { q: "Can you trim hedges at a shop front or housing estate?", a: "Yes. Home gardens, housing estates and commercial frontages are all places this service is meant for." },
        { q: "Can I ask for trimming and grass cutting together?", a: "You can describe both in the quote form or on WhatsApp. We confirm the full scope in your quotation before you approve." },
      ],
    },
    ms: {
      seoTitle: "Pangkas Pagar, Pokok Renek & Tumbuhan | Klang Valley",
      seoDescription: "Memangkas tumbuhan taman, pagar dan pokok renek supaya taman kemas dan laluan bersih. Untuk rumah, taman perumahan dan hadapan premis perniagaan di Klang Valley.",
      lead: "Pangkas pokok, pagar dan pokok renek menjadikan tumbuhan taman, pagar dan pokok renek sentiasa kemas dan laluan di sekelilingnya bersih. Sesuai untuk taman rumah, taman perumahan dan hadapan premis perniagaan. Pemotongan pokok ialah perkhidmatan berasingan.",
      includes: [
        "Memangkas tumbuhan taman, pagar dan pokok renek",
        "Memastikan laluan dan lorong bebas daripada tumbesaran",
        "Mengemaskan kawasan selepas pemangkasan",
      ],
      quoteFactors: [
        "Bilangan pagar, pokok renek dan tumbuhan yang perlu dipangkas",
        "Panjang dan ketinggian pagar",
        "Sama ada dibuat bersama potong rumput",
      ],
      faqs: [
        { q: "Adakah pemotongan pokok termasuk dalam pangkas pagar dan pokok renek?", a: "Tidak. Pemotongan pokok ialah perkhidmatan berasingan dan disebut harga secara berasingan. Lihat halaman potong dan pangkas pokok kami." },
        { q: "Boleh pangkas pagar di hadapan kedai atau taman perumahan?", a: "Boleh. Taman rumah, taman perumahan dan hadapan premis perniagaan semuanya tempat yang dituju oleh perkhidmatan ini." },
        { q: "Boleh saya minta pemangkasan dan potong rumput sekali gus?", a: "Anda boleh menerangkan kedua-duanya dalam borang sebut harga atau di WhatsApp. Kami sahkan skop penuh dalam sebut harga sebelum anda bersetuju." },
      ],
    },
  },
  {
    slug: "leaf-blowing-cleaning",
    index: 6,
    related: ["leaf-gathering-collection", "outdoor-area-cleaning", "lawn-mowing-edging"],
    en: {
      seoTitle: "Leaf Blowing & Leaf Cleaning | Klang Valley",
      seoDescription: "Air blower machines clear fallen leaves and loose cuttings from lawns, paths, driveways and drain edges at homes, shop lots and estates in the Klang Valley.",
      lead: "Leaf blowing and leaf cleaning uses air blower machines to clear fallen leaves and loose cuttings from lawns, paths, driveways and drain edges. It suits homes, shop lots, estates and any area with falling leaves.",
      includes: [
        "Clearing fallen leaves from lawns and paths",
        "Clearing driveways and drain edges",
        "Blowing off loose cuttings after grass cutting",
      ],
      quoteFactors: [
        "The size of the area to be cleared",
        "How many leaves and cuttings have built up",
        "Whether it is done with grass cutting or on its own",
      ],
      faqs: [
        { q: "What is the difference between leaf blowing and leaf gathering?", a: "Leaf blowing uses air blower machines to clear loose leaves and cuttings from surfaces. Leaf gathering rakes and collects them into bags or piles ready for collection. You can ask for either, or both." },
        { q: "Do you clear large branches?", a: "Heavy waste and large branches are not included unless stated in your quote. Tell us what has fallen when you send photos." },
        { q: "Can leaf blowing be added to a grass cutting visit?", a: "Yes. Many customers want the leaves cleared after the grass is cut. Ask for it in your quote request and we confirm the scope." },
      ],
    },
    ms: {
      seoTitle: "Tiup & Bersihkan Daun | Klang Valley",
      seoDescription: "Mesin peniup udara membersihkan daun gugur dan sisa potongan dari laman, laluan, pelantar kereta dan tepi longkang di rumah, kedai dan taman perumahan di Klang Valley.",
      lead: "Tiup dan bersihkan daun menggunakan mesin peniup udara untuk membersihkan daun gugur dan sisa potongan dari laman, laluan, pelantar kereta dan tepi longkang. Sesuai untuk rumah, kedai, taman perumahan dan mana-mana kawasan yang daunnya banyak gugur.",
      includes: [
        "Membersihkan daun gugur dari laman dan laluan",
        "Membersihkan pelantar kereta dan tepi longkang",
        "Meniup sisa potongan selepas potong rumput",
      ],
      quoteFactors: [
        "Saiz kawasan yang perlu dibersihkan",
        "Jumlah daun dan sisa potongan yang terkumpul",
        "Sama ada dibuat bersama potong rumput atau secara berasingan",
      ],
      faqs: [
        { q: "Apakah beza tiup daun dengan kumpul daun?", a: "Tiup daun menggunakan mesin peniup udara untuk membersihkan daun dan sisa potongan yang longgar dari permukaan. Kumpul daun pula menyapu dan mengumpulkannya ke dalam beg atau longgokan sedia untuk dikutip. Anda boleh minta salah satu, atau kedua-duanya." },
        { q: "Adakah anda mengalihkan dahan besar?", a: "Sampah berat dan dahan besar tidak termasuk kecuali dinyatakan dalam sebut harga. Beritahu kami apa yang telah gugur semasa menghantar gambar." },
        { q: "Boleh tiup daun ditambah pada lawatan potong rumput?", a: "Boleh. Ramai pelanggan mahu daun dibersihkan selepas rumput dipotong. Minta dalam permintaan sebut harga anda dan kami sahkan skopnya." },
      ],
    },
  },
  {
    slug: "leaf-gathering-collection",
    index: 7,
    related: ["leaf-blowing-cleaning", "home-garden-grass-cutting", "outdoor-area-cleaning"],
    en: {
      seoTitle: "Leaf Gathering & Collection | Klang Valley Gardens",
      seoDescription: "Raking and gathering leaves and grass clippings into bags or piles, ready for collection, after cutting or storms. For gardens and estate common areas in the Klang Valley.",
      lead: "Leaf gathering and collection is the raking and gathering of leaves and grass clippings into bags or piles, ready for collection. It is used in gardens, compounds and estate common areas after cutting or storms.",
      includes: [
        "Raking leaves and grass clippings together",
        "Putting them into bags or piles, ready for collection",
        "Leaving the area clear after cutting or a storm",
      ],
      quoteFactors: [
        "The size of the area",
        "How much material there is to gather",
        "Disposal of large volumes (confirmed in your quote)",
      ],
      faqs: [
        { q: "Is disposal of the collected leaves included?", a: "We rake and gather leaves and clippings into bags or piles ready for collection. Disposal of large volumes is confirmed in your quote." },
        { q: "Can you gather leaves after a storm?", a: "Yes. Gardens, compounds and estate common areas after cutting or storms are the typical uses. Tell us what you can see in your photos." },
        { q: "Is leaf gathering the same as leaf blowing?", a: "Not exactly. Leaf blowing moves loose leaves and cuttings off surfaces with air blowers, while gathering collects them into bags or piles. We can do either or both." },
      ],
    },
    ms: {
      seoTitle: "Kumpul & Kutip Daun | Taman di Klang Valley",
      seoDescription: "Menyapu dan mengumpul daun serta rumput potong ke dalam beg atau longgokan, sedia untuk dikutip, selepas pemotongan atau ribut. Untuk taman dan kawasan bersama di Klang Valley.",
      lead: "Kumpul dan kutip daun ialah kerja menyapu dan mengumpul daun serta rumput potong ke dalam beg atau longgokan, sedia untuk dikutip. Ia digunakan di taman, kawasan rumah dan kawasan bersama taman perumahan selepas pemotongan atau ribut.",
      includes: [
        "Menyapu daun dan rumput potong bersama",
        "Memasukkannya ke dalam beg atau longgokan, sedia untuk dikutip",
        "Meninggalkan kawasan bersih selepas pemotongan atau ribut",
      ],
      quoteFactors: [
        "Saiz kawasan",
        "Jumlah bahan yang perlu dikumpul",
        "Pelupusan jumlah besar (disahkan dalam sebut harga)",
      ],
      faqs: [
        { q: "Adakah pelupusan daun yang dikumpul termasuk?", a: "Kami menyapu dan mengumpul daun serta rumput potong ke dalam beg atau longgokan sedia untuk dikutip. Pelupusan jumlah besar disahkan dalam sebut harga." },
        { q: "Boleh kumpul daun selepas ribut?", a: "Boleh. Taman, kawasan rumah dan kawasan bersama taman perumahan selepas pemotongan atau ribut ialah penggunaan biasa. Beritahu kami apa yang anda nampak dalam gambar." },
        { q: "Adakah kumpul daun sama dengan tiup daun?", a: "Tidak sepenuhnya. Tiup daun menggerakkan daun dan sisa potongan dari permukaan dengan peniup udara, manakala mengumpul memasukkannya ke dalam beg atau longgokan. Kami boleh buat salah satu atau kedua-duanya." },
      ],
    },
  },
  {
    slug: "fish-pond-area-upkeep",
    index: 8,
    related: ["drain-ditch-canal-clearing", "overgrown-grass-clearing", "recurring-grass-maintenance"],
    en: {
      seoTitle: "Fish Pond & Fish Farm Area Upkeep | Klang Valley",
      seoDescription: "Grass cutting and cleaning around fish ponds and fish farms: banks, bunds and walkways. For pond and farm owners in the Klang Valley. Work stays out of the water.",
      lead: "Fish pond and fish farm area upkeep is grass cutting and cleaning around ponds and farms: the banks, bunds and walkways. It is for owners and managers of fish ponds and fish farms. We work around the area, not inside the water.",
      includes: [
        "Cutting grass on pond banks and bunds",
        "Cleaning walkways around the ponds",
        "Keeping the surroundings tidy and easy to walk",
      ],
      quoteFactors: [
        "The number and size of ponds",
        "The length of banks, bunds and walkways",
        "How overgrown the surroundings are",
        "How often you want visits",
      ],
      faqs: [
        { q: "Do you clean inside the pond or handle the fish?", a: "No. Work inside the water, such as pond cleaning or handling fish, is not included. We cut and clean the banks, bunds and walkways around it." },
        { q: "Can I book regular visits for my fish farm?", a: "Yes. Recurring weekly, fortnightly or monthly visits are available, and we agree the frequency and price before the first visit." },
        { q: "What should I send for a quote?", a: "Send your location and photos of the banks, bunds and walkways. We confirm the scope with you before giving the quotation." },
      ],
    },
    ms: {
      seoTitle: "Penjagaan Kawasan Kolam & Ladang Ikan | Klang Valley",
      seoDescription: "Potong rumput dan pembersihan di sekeliling kolam dan ladang ikan: tebing, batas dan laluan. Untuk pemilik kolam dan ladang di Klang Valley. Kerja tidak dibuat di dalam air.",
      lead: "Penjagaan kawasan kolam dan ladang ikan ialah kerja memotong rumput dan membersihkan sekeliling kolam dan ladang: tebing, batas dan laluan. Untuk pemilik dan pengurus kolam serta ladang ikan. Kami bekerja di sekeliling kawasan, bukan di dalam air.",
      includes: [
        "Memotong rumput di tebing dan batas kolam",
        "Membersihkan laluan di sekeliling kolam",
        "Memastikan persekitaran kemas dan mudah dilalui",
      ],
      quoteFactors: [
        "Bilangan dan saiz kolam",
        "Panjang tebing, batas dan laluan",
        "Tahap rumput tinggi di persekitaran",
        "Kekerapan lawatan yang anda mahu",
      ],
      faqs: [
        { q: "Adakah anda membersihkan di dalam kolam atau mengendalikan ikan?", a: "Tidak. Kerja di dalam air, seperti membersihkan kolam atau mengendalikan ikan, tidak termasuk. Kami memotong dan membersihkan tebing, batas dan laluan di sekelilingnya." },
        { q: "Boleh saya tempah lawatan berkala untuk ladang ikan?", a: "Boleh. Lawatan berkala mingguan, dua minggu sekali atau bulanan tersedia, dan kami bersetuju tentang kekerapan serta harga sebelum lawatan pertama." },
        { q: "Apa yang patut saya hantar untuk sebut harga?", a: "Hantar lokasi dan gambar tebing, batas dan laluan. Kami sahkan skop dengan anda sebelum memberi sebut harga." },
      ],
    },
  },
  {
    slug: "street-housing-estate-grass-cutting",
    index: 9,
    related: ["recurring-grass-maintenance", "roadside-riverside-shopfront-grass-cutting", "drain-ditch-canal-clearing"],
    en: {
      seoTitle: "Street & Housing Estate Grass Cutting | Klang Valley",
      seoDescription: "Grass cutting and cleaning along streets, footpaths and common areas in housing estates in the Klang Valley, for residents' associations and property managers.",
      lead: "Streets, paths and housing estate area maintenance is grass cutting and cleaning along streets, footpaths and common areas in housing societies and colonies. It is for residents' associations, management offices and property managers.",
      includes: [
        "Cutting grass along streets and footpaths",
        "Cleaning common areas in the estate",
        "Visits that repeat on an agreed schedule, if the estate wants them",
      ],
      quoteFactors: [
        "The areas and length of street or path to be covered",
        "How often visits are needed",
        "Whether the areas are already maintained or overgrown",
      ],
      faqs: [
        { q: "Who can request a quote for an estate?", a: "Residents' associations, management offices and property managers are the usual customers. Scope, area and visit frequency are agreed in your quote." },
        { q: "Can an estate have regular visits?", a: "Yes. Recurring visits are available and the frequency and pricing are agreed before the first visit." },
        { q: "What should we send to get a quote?", a: "Send the estate location and photos of the streets, paths and common areas, and tell us which parts you want covered." },
      ],
    },
    ms: {
      seoTitle: "Potong Rumput Jalan & Taman Perumahan | Klang Valley",
      seoDescription: "Potong rumput dan pembersihan di sepanjang jalan, laluan pejalan kaki dan kawasan bersama di taman perumahan di Klang Valley, untuk persatuan penduduk dan pengurus hartanah.",
      lead: "Penyelenggaraan jalan, laluan dan kawasan taman perumahan ialah kerja memotong rumput dan membersihkan di sepanjang jalan, laluan pejalan kaki dan kawasan bersama di taman perumahan dan koloni. Untuk persatuan penduduk, pejabat pengurusan dan pengurus hartanah.",
      includes: [
        "Memotong rumput di sepanjang jalan dan laluan pejalan kaki",
        "Membersihkan kawasan bersama di taman perumahan",
        "Lawatan berulang mengikut jadual yang dipersetujui, jika taman perumahan mahukannya",
      ],
      quoteFactors: [
        "Kawasan dan panjang jalan atau laluan yang perlu dilindungi",
        "Kekerapan lawatan yang diperlukan",
        "Sama ada kawasan sudah diselenggara atau rumputnya tinggi",
      ],
      faqs: [
        { q: "Siapa boleh meminta sebut harga untuk taman perumahan?", a: "Persatuan penduduk, pejabat pengurusan dan pengurus hartanah ialah pelanggan biasa. Skop, kawasan dan kekerapan lawatan dipersetujui dalam sebut harga." },
        { q: "Boleh taman perumahan mendapat lawatan berkala?", a: "Boleh. Lawatan berkala tersedia dan kekerapan serta harga dipersetujui sebelum lawatan pertama." },
        { q: "Apa yang patut dihantar untuk mendapatkan sebut harga?", a: "Hantar lokasi taman perumahan dan gambar jalan, laluan serta kawasan bersama, dan beritahu kami bahagian mana yang anda mahu dilindungi." },
      ],
    },
  },
  {
    slug: "drain-ditch-canal-clearing",
    index: 10,
    related: ["roadside-riverside-shopfront-grass-cutting", "overgrown-grass-clearing", "fish-pond-area-upkeep"],
    en: {
      seoTitle: "Drain, Ditch & Canal-side Clearing | Klang Valley",
      seoDescription: "Clearing grass and weeds along drains, ditches and canal edges so water can flow and the area stays tidy. For homes, estates, shops and landowners in the Klang Valley.",
      lead: "Drain, ditch and canal-side clearing removes grass and weeds along drains, ditches and canal edges so water can flow and the area stays tidy. It suits homes, estates, shops and landowners with drains or small waterways on their land.",
      includes: [
        "Clearing grass and weeds along drain and ditch edges",
        "Clearing the edges of small canals on your land",
        "Tidying the area afterwards",
      ],
      quoteFactors: [
        "The length of drain, ditch or canal edge",
        "How overgrown the edges are",
        "Access to the edges",
        "Any silt or waste that needs removing (quoted separately)",
      ],
      faqs: [
        { q: "Do you remove silt from drains?", a: "Removing heavy silt or large waste is quoted separately. This service is about the grass and weeds along the edges." },
        { q: "Is this suitable for a drain at my home or shop?", a: "Yes. Homes, estates, shops and landowners with drains or small waterways on their land are the intended customers." },
        { q: "Is there anything special about working beside water?", a: "Work close to water is confirmed after we see the site, so please include photos of the area and how we would reach it." },
      ],
    },
    ms: {
      seoTitle: "Bersihkan Longkang, Parit & Tepi Saliran | Klang Valley",
      seoDescription: "Membersihkan rumput dan rumpai di sepanjang longkang, parit dan tepi saliran supaya air mengalir dan kawasan kemas. Untuk rumah, taman perumahan, kedai dan pemilik tanah di Klang Valley.",
      lead: "Pembersihan longkang, parit dan tepi saliran membuang rumput dan rumpai di sepanjang longkang, parit dan tepi saliran supaya air boleh mengalir dan kawasan kekal kemas. Sesuai untuk rumah, taman perumahan, kedai dan pemilik tanah yang mempunyai longkang atau laluan air kecil.",
      includes: [
        "Membersihkan rumput dan rumpai di tepi longkang dan parit",
        "Membersihkan tepi saliran kecil di atas tanah anda",
        "Mengemaskan kawasan selepas kerja",
      ],
      quoteFactors: [
        "Panjang tepi longkang, parit atau saliran",
        "Tahap rumput tinggi di tepi",
        "Akses ke tepi",
        "Sebarang lumpur atau sampah yang perlu dibuang (disebut harga berasingan)",
      ],
      faqs: [
        { q: "Adakah anda membuang lumpur dari longkang?", a: "Membuang lumpur tebal atau sampah besar disebut harga berasingan. Perkhidmatan ini tentang rumput dan rumpai di tepi." },
        { q: "Adakah ini sesuai untuk longkang di rumah atau kedai saya?", a: "Sesuai. Rumah, taman perumahan, kedai dan pemilik tanah yang mempunyai longkang atau laluan air kecil ialah pelanggan yang dituju." },
        { q: "Adakah ada perkara khas apabila bekerja berhampiran air?", a: "Kerja berdekatan air disahkan selepas kami melihat tapak, jadi sertakan gambar kawasan dan cara untuk sampai ke sana." },
      ],
    },
  },
  {
    slug: "roadside-riverside-shopfront-grass-cutting",
    index: 11,
    related: ["drain-ditch-canal-clearing", "street-housing-estate-grass-cutting", "outdoor-area-cleaning"],
    en: {
      seoTitle: "Roadside, Riverside & Shop-front Grass Cutting",
      seoDescription: "Grass cutting and tidying along roadsides and river banks, and in front of shops and commercial premises in the Klang Valley. Work near traffic or water is confirmed on site.",
      lead: "Roadside, riverside and shop-front maintenance is grass cutting and tidying along roadsides and river banks, and in front of shops and commercial premises. It suits shop owners, businesses, landowners and property managers.",
      includes: [
        "Cutting grass along roadsides and river banks",
        "Tidying the area in front of shops and commercial premises",
        "Visits agreed once we know what the site needs",
      ],
      quoteFactors: [
        "The length and width of the area",
        "How close the work is to traffic or water",
        "How overgrown the area is",
        "One-time or recurring visits",
      ],
      faqs: [
        { q: "Can you work next to a road or river?", a: "Work near traffic or water is confirmed after we see the site. Send photos and your location so we can assess it before we quote." },
        { q: "Can a shop owner book regular tidying of the front?", a: "Yes. Shop owners, businesses, landowners and property managers can ask for a one-time job or recurring visits." },
        { q: "Is this the same as outdoor area cleaning?", a: "They overlap. This page is for cutting and tidying along roadsides, river banks and shop fronts; outdoor area cleaning is the follow-up tidy-up of compounds and frontages. Tell us what you need and we confirm the scope." },
      ],
    },
    ms: {
      seoTitle: "Potong Rumput Tepi Jalan, Tepi Sungai & Hadapan Kedai",
      seoDescription: "Potong rumput dan mengemas di tepi jalan dan tebing sungai, serta di hadapan kedai dan premis perniagaan di Klang Valley. Kerja berhampiran lalu lintas atau air disahkan di tapak.",
      lead: "Penyelenggaraan tepi jalan, tepi sungai dan hadapan kedai ialah kerja memotong rumput dan mengemas di tepi jalan dan tebing sungai, serta di hadapan kedai dan premis perniagaan. Sesuai untuk pemilik kedai, perniagaan, pemilik tanah dan pengurus hartanah.",
      includes: [
        "Memotong rumput di tepi jalan dan tebing sungai",
        "Mengemaskan kawasan di hadapan kedai dan premis perniagaan",
        "Lawatan dipersetujui setelah kami tahu apa yang diperlukan oleh tapak",
      ],
      quoteFactors: [
        "Panjang dan lebar kawasan",
        "Sejauh mana kerja berhampiran lalu lintas atau air",
        "Tahap rumput tinggi di kawasan",
        "Lawatan sekali atau berulang",
      ],
      faqs: [
        { q: "Boleh bekerja di sebelah jalan atau sungai?", a: "Kerja berhampiran lalu lintas atau air disahkan selepas kami melihat tapak. Hantar gambar dan lokasi anda supaya kami boleh menilai sebelum memberi sebut harga." },
        { q: "Boleh pemilik kedai menempah pengemasan hadapan kedai secara berkala?", a: "Boleh. Pemilik kedai, perniagaan, pemilik tanah dan pengurus hartanah boleh meminta kerja sekali atau lawatan berulang." },
        { q: "Adakah ini sama dengan pembersihan kawasan luar?", a: "Ada pertindihan. Halaman ini untuk memotong dan mengemas di tepi jalan, tebing sungai dan hadapan kedai; pembersihan kawasan luar pula ialah kemasan susulan untuk kawasan rumah dan hadapan premis. Beritahu kami keperluan anda dan kami sahkan skop." },
      ],
    },
  },
  {
    slug: "tree-cutting-trimming",
    index: 12,
    related: ["hedge-shrub-trimming", "leaf-gathering-collection", "outdoor-area-cleaning"],
    en: {
      seoTitle: "Tree Cutting & Tree Trimming | Klang Valley",
      seoDescription: "Cutting back and trimming trees and branches in gardens, compounds, school grounds and commercial premises in the Klang Valley. Send photos so we can confirm size, access and safety.",
      lead: "Tree cutting and tree trimming is the cutting back and trimming of trees and branches in gardens, compounds, school grounds and commercial premises. Tree size, access and safety are confirmed after we see photos or the site; scope and price are agreed in your quote.",
      includes: [
        "Cutting back and trimming trees and branches",
        "Work in gardens, compounds, school grounds and commercial premises",
        "Scope and price agreed in your quote before any work starts",
      ],
      quoteFactors: [
        "The size and number of trees",
        "Access to the tree and the space around it",
        "Safety considerations we confirm from your photos or on site",
        "Clearing of cut branches (confirmed in your quote)",
      ],
      faqs: [
        { q: "Is tree cutting included with hedge and shrub trimming?", a: "No. Tree cutting is a separate service and is quoted on its own, because tree size, access and safety need to be confirmed first." },
        { q: "What photos should I send?", a: "Send photos of the tree from a few angles and the space around it, plus your location. We confirm tree size, access and safety from the photos or the site before quoting." },
        { q: "Who is tree cutting for?", a: "Homes, shops, schools, offices and landowners with trees that need cutting back. Scope and price are agreed in your quote." },
      ],
    },
    ms: {
      seoTitle: "Potong & Pangkas Pokok | Klang Valley",
      seoDescription: "Memotong dan memangkas pokok serta dahan di taman, kawasan rumah, kawasan sekolah dan premis perniagaan di Klang Valley. Hantar gambar supaya kami sahkan saiz, akses dan keselamatan.",
      lead: "Potong dan pangkas pokok ialah kerja memotong dan memangkas pokok serta dahan di taman, kawasan rumah, kawasan sekolah dan premis perniagaan. Saiz pokok, akses dan keselamatan disahkan selepas kami melihat gambar atau tapak; skop dan harga dipersetujui dalam sebut harga.",
      includes: [
        "Memotong dan memangkas pokok serta dahan",
        "Kerja di taman, kawasan rumah, kawasan sekolah dan premis perniagaan",
        "Skop dan harga dipersetujui dalam sebut harga sebelum kerja bermula",
      ],
      quoteFactors: [
        "Saiz dan bilangan pokok",
        "Akses ke pokok dan ruang di sekelilingnya",
        "Pertimbangan keselamatan yang kami sahkan daripada gambar atau di tapak",
        "Pembersihan dahan yang dipotong (disahkan dalam sebut harga)",
      ],
      faqs: [
        { q: "Adakah potong pokok termasuk dalam pangkas pagar dan pokok renek?", a: "Tidak. Potong pokok ialah perkhidmatan berasingan dan disebut harga secara berasingan, kerana saiz pokok, akses dan keselamatan perlu disahkan dahulu." },
        { q: "Apa gambar yang patut saya hantar?", a: "Hantar gambar pokok dari beberapa sudut dan ruang di sekelilingnya, serta lokasi anda. Kami sahkan saiz pokok, akses dan keselamatan daripada gambar atau tapak sebelum memberi sebut harga." },
        { q: "Siapa yang sesuai dengan potong pokok?", a: "Rumah, kedai, sekolah, pejabat dan pemilik tanah yang mempunyai pokok yang perlu dipotong. Skop dan harga dipersetujui dalam sebut harga." },
      ],
    },
  },
];

export const serviceSlugs = servicePages.map((s) => s.slug);

export function getServicePage(slug: string): ServicePage | undefined {
  return servicePages.find((s) => s.slug === slug);
}

export function servicePath(lang: Locale, slug: string) {
  return `/${lang}/services/${slug}`;
}

/** Slug for the service at `index` in the dictionaries' `services.items` (undefined if none). */
export function slugForIndex(index: number): string | undefined {
  return servicePages.find((s) => s.index === index)?.slug;
}

import type { Locale } from "@/config/site";
import { stock } from "@/config/stock";
import { ImageCard } from "./ImageCard";

export function EquipmentSection({ lang }: { lang: Locale }) {
  const ms = lang === "ms";
  const cards = ms
    ? [
        { image: stock.trimmer, title: "Mesin pemotong dan trimmer", body: "Untuk tepi, cerun, pagar dan sudut sempit yang tidak dapat dicapai mesin rumput." },
        { image: stock.pushMower, title: "Mesin rumput tolak dan tunggang", body: "Untuk laman dan kawasan lapang, dipadankan dengan saiz hartanah anda." },
        { image: stock.aerialField, title: "Kawasan rumput yang luas", body: "Padang, taman dan tepi jalan dirancang ikut saiz dan akses, dan disahkan dalam sebut harga." },
      ]
    : [
        { image: stock.trimmer, title: "Brush cutters and string trimmers", body: "For edges, slopes, fences and tight corners that a mower cannot reach." },
        { image: stock.pushMower, title: "Push and ride-on mowers", body: "For lawns and open areas, matched to the size of your property." },
        { image: stock.aerialField, title: "Large grass areas", body: "Fields, parks and roadsides are planned by size and access, and confirmed in your quote." },
      ];
  return (
    <section className="bg-sage">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-bold text-forest">{ms ? "Peralatan untuk setiap kerja" : "The right tool for each job"}</h2>
        <p className="mt-3 max-w-2xl text-body">
          {ms
            ? "Jenis peralatan biasa untuk kerja potong rumput. Gambar di sini adalah ilustrasi, bukan kerja kami."
            : "Typical equipment for grass cutting work. Photos on this strip are illustrative, not our own jobs."}
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {cards.map((c) => (
            <ImageCard
              key={c.title}
              href={`/${lang}/services`}
              image={c.image}
              alt={c.title}
              label={ms ? "Gambar ilustrasi" : "Illustrative photo"}
              title={c.title}
              body={c.body}
              cta={ms ? "Lihat perkhidmatan" : "See services"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

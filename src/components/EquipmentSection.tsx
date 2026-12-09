import type { Locale } from "@/config/site";
import { team } from "@/config/team";
import { ImageCard } from "./ImageCard";

export function EquipmentSection({ lang }: { lang: Locale }) {
  const ms = lang === "ms";
  const cards = ms
    ? [
        { image: team.hedgeClose, title: "Pemangkas pagar dan trimmer", body: "Untuk pagar, tepi, cerun dan sudut sempit yang tidak dapat dicapai mesin rumput." },
        { image: team.mower, title: "Mesin rumput tolak untuk laman rumah", body: "Untuk laman dan kawasan lapang, dipadankan dengan saiz hartanah anda." },
        { image: team.hedge, title: "Pasukan yang bekerja dengan selamat", body: "Pakaian visibiliti tinggi, sarung tangan dan pelindung mata untuk setiap kerja, dirancang ikut saiz dan akses, dan disahkan dalam sebut harga." },
      ]
    : [
        { image: team.hedgeClose, title: "Hedge and string trimmers", body: "For hedges, edges, slopes and tight corners that a mower cannot reach." },
        { image: team.mower, title: "Push mowers for home lawns", body: "For lawns and open areas, matched to the size of your property." },
        { image: team.hedge, title: "Crews that work safely", body: "Hi-vis clothing, gloves and eye protection for every job, with the work planned by size and access and confirmed in your quote." },
      ];
  return (
    <section className="px-5 py-5 md:px-20">
      <div className="mx-auto max-w-[120rem] rounded-3xl bg-sage p-6 md:p-10">
        <h2 className="text-3xl font-bold text-forest">{ms ? "Peralatan untuk setiap kerja" : "The right tool for each job"}</h2>
        <p className="mt-3 max-w-2xl text-body">
          {ms
            ? "Peralatan moden dan pasukan berpakaian keselamatan lengkap untuk kerja potong rumput."
            : "Modern equipment and crews in proper protective clothing."}
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {cards.map((c) => (
            <ImageCard
              key={c.title}
              href={`/${lang}/services`}
              image={c.image}
              alt={c.title}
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

import type { Locale } from "@/config/site";
import { stock } from "@/config/stock";
import { ImageCard } from "./ImageCard";

export function EquipmentSection({ lang }: { lang: Locale }) {
  const ms = lang === "ms";
  const cards = ms
    ? [
        { image: stock.trimmerWorker, title: "Mesin pemotong dan trimmer", body: "Untuk tepi, cerun, pagar dan sudut sempit yang tidak dapat dicapai mesin rumput." },
        { image: stock.crewPushMower, title: "Mesin rumput tolak dan tunggang", body: "Untuk laman dan kawasan lapang, dipadankan dengan saiz hartanah anda." },
        { image: stock.crewHiVis, title: "Pasukan yang bekerja dengan selamat", body: "Pakaian visibiliti tinggi, sarung tangan dan pelindung mata untuk setiap kerja, dirancang ikut saiz dan akses, dan disahkan dalam sebut harga." },
      ]
    : [
        { image: stock.trimmerWorker, title: "Brush cutters and string trimmers", body: "For edges, slopes, fences and tight corners that a mower cannot reach." },
        { image: stock.crewPushMower, title: "Push and ride-on mowers", body: "For lawns and open areas, matched to the size of your property." },
        { image: stock.crewHiVis, title: "Crews that work safely", body: "Hi-vis clothing, gloves and eye protection for every job, with the work planned by size and access and confirmed in your quote." },
      ];
  return (
    <section className="bg-sage">
      <div className="mx-auto max-w-6xl px-4 py-16">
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

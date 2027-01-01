import { site } from "@/config/site";
import { servicePages } from "@/config/service-pages";
import { getDictionary } from "@/dictionaries";
import { blogPosts } from "@/config/blog";

// Plain-text summary for people and tools that read it. It is not a ranking factor and is
// not required by any search engine. Keep every statement in step with the visible pages.
export function GET() {
  const u = site.url;
  const posts = (l: "en" | "ms") => blogPosts.map((p) => `- [${p[l].title}](${u}/${l}/blog/${p.slug})`).join("\n");
  const list = (l: "en" | "ms") => servicePages.map((p) => `- [${getDictionary(l).services.items[p.index].name}](${u}/${l}/services/${p.slug})`).join("\n");
  const body = `# ${site.name}

> Grass cutting, overgrown grass clearing and outdoor cleaning for homes, vacant lots and small businesses in the Klang Valley, Selangor, Malaysia. Prices are quoted after we see the property; we do not publish fixed prices.

## Services
- Lawn mowing and edging: regular cutting of residential lawns and compounds, edges trimmed along paths and walls.
- Overgrown grass clearing: long grass and lalang on vacant lots, side areas and under-maintained land.
- Recurring maintenance: scheduled weekly, fortnightly or monthly visits, agreed with the customer before the first visit.
- Outdoor area cleaning: tidying and clearing outdoor areas after cutting.
- Home garden and compound grass cutting, plant, hedge and shrub trimming, leaf blowing, leaf gathering.
- Fish pond and fish farm surroundings, streets and paths in housing estates, drain and ditch edges, roadside, riverside and shop-front areas (work around the area; no work inside water).

## Service area
Petaling Jaya, Shah Alam, Puchong and Subang Jaya (Klang Valley, Selangor). Customers outside these areas can message us to ask whether we can help.

## How to get a quote
Send your location and a few photos by WhatsApp or the quote form. We confirm the scope, send a quotation, and agree a date before any work starts.

## Pages (English)
- [Home](${u}/en)
- [Services](${u}/en/services)
${list("en")}
- [Plans: one-time and recurring](${u}/en/plans)
- [Projects and before/after photos](${u}/en/projects)
- [Service areas](${u}/en/service-areas)
- [FAQ](${u}/en/faq)
- [Blog](${u}/en/blog)
${posts("en")}
- [Request a quote](${u}/en/quote)
- [Contact](${u}/en/contact)

## Halaman (Bahasa Malaysia)
- [Laman utama](${u}/ms)
- [Perkhidmatan](${u}/ms/services)
${list("ms")}
- [Pelan: sekali atau berulang](${u}/ms/plans)
- [Projek](${u}/ms/projects)
- [Kawasan perkhidmatan](${u}/ms/service-areas)
- [Soalan lazim](${u}/ms/faq)
- [Blog](${u}/ms/blog)
${posts("ms")}
- [Minta sebut harga](${u}/ms/quote)
- [Hubungi kami](${u}/ms/contact)

## Machine-readable
- [XML sitemap](${u}/sitemap.xml)
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}

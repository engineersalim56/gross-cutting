import type { Locale } from "@/config/site";

// Default WhatsApp message per page. The visitor can edit it before sending.
// [area/postcode] is a visible fill-in so the first reply already has a location.
const en: Record<string, string> = {
  "": "Hi, I would like a quotation for grass cutting. My location is [area/postcode]. I can share photos of the lawn and details about the work required.",
  services: "Hi, I was looking at your services. I would like a quotation for [service] at [area/postcode]. I can send photos.",
  plans: "Hi, I would like to ask about regular grass cutting visits (weekly, fortnightly or monthly) at [area/postcode].",
  projects: "Hi, I saw your projects. I have a similar area that needs cutting at [area/postcode]. Can you quote? I can send photos.",
  "service-areas": "Hi, can you serve my area? My location is [area/postcode].",
  about: "Hi, I would like to know how your quotation works. My location is [area/postcode].",
  faq: "Hi, I have a question about your grass cutting service: [your question]",
  quote: "Hi, I would like a quotation for grass cutting at [area/postcode]. I can share photos of the area.",
  contact: "Hi, I would like to contact you about grass cutting at [area/postcode].",
  privacy: "Hi, I have a question about how you handle my personal details.",
};

const ms: Record<string, string> = {
  "": "Hai, saya mahu sebut harga untuk potong rumput. Lokasi saya di [kawasan/poskod]. Saya boleh hantar gambar dan butiran kerja yang diperlukan.",
  services: "Hai, saya melihat perkhidmatan anda. Saya mahu sebut harga untuk [perkhidmatan] di [kawasan/poskod]. Saya boleh hantar gambar.",
  plans: "Hai, saya mahu bertanya tentang lawatan potong rumput berkala (mingguan, dua minggu sekali atau bulanan) di [kawasan/poskod].",
  projects: "Hai, saya nampak projek anda. Kawasan saya yang hampir sama perlu dipotong di [kawasan/poskod]. Boleh beri sebut harga? Saya boleh hantar gambar.",
  "service-areas": "Hai, adakah anda boleh melayani kawasan saya? Lokasi saya di [kawasan/poskod].",
  about: "Hai, saya mahu tahu bagaimana sebut harga anda berfungsi. Lokasi saya di [kawasan/poskod].",
  faq: "Hai, saya ada soalan tentang perkhidmatan potong rumput anda: [soalan anda]",
  quote: "Hai, saya mahu sebut harga untuk potong rumput di [kawasan/poskod]. Saya boleh hantar gambar kawasan.",
  contact: "Hai, saya mahu menghubungi anda tentang potong rumput di [kawasan/poskod].",
  privacy: "Hai, saya ada soalan tentang cara anda mengendalikan maklumat peribadi saya.",
};

export function whatsappMessageFor(lang: Locale, pathname: string) {
  const messages = lang === "ms" ? ms : en;
  const key = pathname.split("/").filter(Boolean)[1] ?? "";
  return messages[key] ?? messages[""];
}

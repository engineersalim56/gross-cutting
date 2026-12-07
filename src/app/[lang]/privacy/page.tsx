import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site, isLocale } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const ms = lang === "ms";
  return pageMetadata(
    lang,
    "/privacy",
    ms ? "Notis privasi" : "Privacy notice",
    ms ? "Cara kami menggunakan maklumat yang anda hantar melalui borang sebut harga." : "How we use the details you send through our quote form.",
  );
}

export default async function PrivacyPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ms = lang === "ms";
  return (
    <>
      <PageHeader lang={lang} title={ms ? "Notis privasi" : "Privacy notice"} intro={ms ? "Maklumat yang anda hantar dan cara ia digunakan." : "The details you send us and how we use them."} crumb={ms ? "Notis privasi" : "Privacy notice"} path="/privacy" />
      <article className="mx-auto max-w-[120rem] space-y-4 px-5 md:px-20 py-5 text-body">
        <p>
          {ms
            ? `${site.name} mengumpul nama, nombor telefon atau WhatsApp, poskod, jenis perkhidmatan dan butiran lain yang anda hantar melalui borang sebut harga.`
            : `${site.name} collects your name, phone or WhatsApp number, postcode, the service you need and any other details you send through the quote form.`}
        </p>
        <p>
          {ms
            ? "Maklumat ini digunakan semata-mata untuk membalas permintaan sebut harga anda. Kami tidak menghantar pemasaran pukal dan tidak menjual data anda."
            : "We use these details only to reply to your quotation request. We do not send bulk marketing and we do not sell your data."}
        </p>
        <p>
          {ms
            ? "Anda boleh meminta kami memadam maklumat anda pada bila-bila masa dengan menghubungi kami melalui WhatsApp atau telefon."
            : "You can ask us to delete your details at any time by contacting us on WhatsApp or by phone."}
        </p>
      </article>
    </>
  );
}

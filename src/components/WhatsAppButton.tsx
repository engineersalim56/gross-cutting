import { whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function WhatsAppButton({
  label,
  message,
  light = false,
}: {
  label: string;
  message: string;
  light?: boolean;
}) {
  const href = whatsappLink(message);
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn ${light ? "btn-outline-light" : "btn-outline"}`}
    >
      <WhatsAppIcon className="size-5" />
      {label}
    </a>
  );
}

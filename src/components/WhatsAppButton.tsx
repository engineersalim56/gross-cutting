import { whatsappLink } from "@/config/site";

export function WhatsAppButton({
  label,
  message,
  className = "",
}: {
  label: string;
  message: string;
  className?: string;
}) {
  const href = whatsappLink(message);
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-12 items-center justify-center rounded-md border-2 border-forest px-5 py-3 font-semibold text-forest hover:bg-sage ${className}`}
    >
      {label}
    </a>
  );
}

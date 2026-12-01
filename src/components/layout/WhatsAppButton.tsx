import { WhatsAppIcon } from "@/components/icons/Social";
import { whatsappHref } from "@/lib/site";

/** Floating "chat on WhatsApp" button, bottom right on every page. Sits under the open mobile menu. */
export function WhatsAppButton() {
  if (!whatsappHref) return null;

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-4 right-4 z-30 flex items-center gap-2 rounded-pill border-2 border-ink bg-[#25d366] p-3 font-semibold text-ink shadow-[3px_3px_0_var(--color-ink)] transition-transform hover:-translate-y-0.5 sm:bottom-6 sm:right-6 sm:px-5"
    >
      <WhatsAppIcon strokeWidth={1.75} className="h-6 w-6 shrink-0" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}

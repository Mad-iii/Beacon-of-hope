import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/whatsapp";

export default function WhatsAppButton() {
  return (
    <a
      href={waLink("Hello, I'd like to know more about your center.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-[#25D366] px-4 py-3.5 text-sm font-semibold text-ink border border-ink transition-transform hover:-translate-y-0.5"
    >
      <MessageCircle size={20} strokeWidth={2} aria-hidden />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
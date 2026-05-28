import { WHATSAPP_URL } from "@/lib/site";
import { MessageCircle } from "lucide-react";

export const WhatsAppFloat = () => (
  <a
    href={WHATSAPP_URL}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Falar no WhatsApp"
    className="fixed bottom-5 right-5 z-50 group"
  >
    <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-25" />
    <span className="relative flex items-center gap-2 px-5 py-3.5 rounded-full bg-emerald-500 text-white shadow-elegant hover:bg-emerald-600 transition-colors">
      <MessageCircle size={20} className="fill-white shrink-0" />
      <span className="font-semibold text-sm">Fale conosco</span>
    </span>
  </a>
);

import { useEffect, useState } from "react";
import { X, MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/site";

const SESSION_KEY = "promo_popup_closed";

export const PromoPopup = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY)) return;
    const timer = setTimeout(() => setVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  const close = () => {
    sessionStorage.setItem(SESSION_KEY, "1");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="promo-title"
    >
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={close}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="relative w-full max-w-sm bg-primary rounded-t-2xl sm:rounded-2xl shadow-elegant overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
        {/* Gold top accent */}
        <div className="h-1 bg-gradient-gold" />

        <div className="p-6 sm:p-8">
          <button
            onClick={close}
            aria-label="Fechar"
            className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center rounded-full text-primary-foreground/50 hover:text-primary-foreground hover:bg-white/10 transition-colors"
          >
            <X size={18} />
          </button>

          <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            Oferta exclusiva
          </p>

          <h2
            id="promo-title"
            className="font-serif text-2xl sm:text-3xl text-primary-foreground leading-tight mb-3"
          >
            Avaliação gratuita na Huff Life
          </h2>

          <p className="text-primary-foreground/70 text-sm leading-relaxed mb-7">
            Agende sua avaliação e descubra o procedimento ideal para você.
          </p>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            className="flex items-center justify-center gap-2.5 w-full px-6 py-4 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm transition-colors"
          >
            <MessageCircle size={18} />
            Quero agendar pelo WhatsApp
          </a>

          <button
            onClick={close}
            className="mt-4 w-full text-center text-xs text-primary-foreground/40 hover:text-primary-foreground/70 transition-colors"
          >
            Agora não
          </button>
        </div>
      </div>
    </div>
  );
};

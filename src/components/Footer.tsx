import { MessageCircle } from "lucide-react";
import { PHONE_DISPLAY, WHATSAPP_URL } from "@/lib/site";

export const Footer = () => (
  <footer className="bg-primary text-primary-foreground pt-20 pb-8">
    <div className="container">
      <div className="grid md:grid-cols-3 gap-12 mb-14 pb-14 border-b border-white/10">
        <div>
          <div className="flex items-baseline gap-2 mb-4">
            <span className="font-serif text-3xl">Huff</span>
            <span className="font-serif text-3xl text-gradient-gold">Life</span>
          </div>
          <p className="text-primary-foreground/65 max-w-xs">
            Rede nacional de estética premium. Harmonização, procedimentos faciais e corporais com tecnologia de ponta em 18 unidades pelo Brasil.
          </p>
        </div>

        <div>
          <h4 className="font-serif text-xl mb-4 text-gold">Navegação</h4>
          <ul className="space-y-2 text-primary-foreground/70">
            <li><a href="#resultados" className="hover:text-gold transition-colors">Resultados</a></li>
            <li><a href="#procedimentos" className="hover:text-gold transition-colors">Procedimentos</a></li>
            <li><a href="#diferenciais" className="hover:text-gold transition-colors">Diferenciais</a></li>
            <li><a href="#depoimentos" className="hover:text-gold transition-colors">Depoimentos</a></li>
            <li><a href="#unidades" className="hover:text-gold transition-colors">Unidades</a></li>
            <li><a href="#faq" className="hover:text-gold transition-colors">FAQ</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-xl mb-4 text-gold">Contato</h4>
          <p className="text-primary-foreground/70 mb-2">18 unidades · 5 estados · Brasil</p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-foreground/70 hover:text-gold block mb-4 transition-colors"
          >
            {PHONE_DISPLAY}
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold transition-colors"
          >
            <MessageCircle size={16} />
            Falar no WhatsApp
          </a>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-primary-foreground/50">
        <p>© {new Date().getFullYear()} Huff Life. Todos os direitos reservados.</p>
        <p>Resultados podem variar de pessoa para pessoa.</p>
      </div>
    </div>
  </footer>
);
